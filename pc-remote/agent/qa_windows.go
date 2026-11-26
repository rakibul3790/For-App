//go:build windows

package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"errors"
	"image"
	"image/png"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"syscall"
	"time"
	"unicode/utf16"
	"unsafe"

	"github.com/go-ole/go-ole"
	"golang.org/x/sys/windows"
	"golang.org/x/sys/windows/registry"
)

var (
	gdi32                        = windows.NewLazySystemDLL("gdi32.dll")
	pSHCreateItemFromParsingName = shell32.NewProc("SHCreateItemFromParsingName")
	pSHChangeNotify              = shell32.NewProc("SHChangeNotify")
	pGetObjectW                  = gdi32.NewProc("GetObjectW")
	pGetDIBits                   = gdi32.NewProc("GetDIBits")
	pDeleteObject                = gdi32.NewProc("DeleteObject")
	pGetDC                       = user32.NewProc("GetDC")
	pReleaseDC                   = user32.NewProc("ReleaseDC")
	pGetWindowThreadProcessId    = user32.NewProc("GetWindowThreadProcessId")
	pGetWindowTextW              = user32.NewProc("GetWindowTextW")
	pFindWindowW                 = user32.NewProc("FindWindowW")
	pFindWindowExW               = user32.NewProc("FindWindowExW")
	pSendMessageW                = user32.NewProc("SendMessageW")
	pQueryFullProcessImageNameW  = kernel32.NewProc("QueryFullProcessImageNameW")
	pGetApplicationUserModelId   = kernel32.NewProc("GetApplicationUserModelId")
	iidShellItemImageFactory     = ole.NewGUID("{bcc18b79-ba16-442f-80c4-8a59c30c463b}")
)

/* ── browsers and their profiles ── */

type browserInfo struct{ id, name, exe, data string }

func browsers() []browserInfo {
	la := os.Getenv("LOCALAPPDATA")
	all := []browserInfo{
		{"chrome", "Chrome", "chrome.exe", filepath.Join(la, `Google\Chrome\User Data`)},
		{"edge", "Edge", "msedge.exe", filepath.Join(la, `Microsoft\Edge\User Data`)},
		{"brave", "Brave", "brave.exe", filepath.Join(la, `BraveSoftware\Brave-Browser\User Data`)},
	}
	var out []browserInfo
	for _, b := range all {
		if browserExe(b.exe) != "" {
			out = append(out, b)
		}
	}
	return out
}

// browserExe finds an installed browser from Windows' "App Paths" list.
func browserExe(exe string) string {
	for _, root := range []registry.Key{registry.CURRENT_USER, registry.LOCAL_MACHINE} {
		k, err := registry.OpenKey(root, `SOFTWARE\Microsoft\Windows\CurrentVersion\App Paths\`+exe, registry.QUERY_VALUE)
		if err != nil {
			continue
		}
		v, _, err := k.GetStringValue("")
		k.Close()
		if err == nil && v != "" {
			v = strings.Trim(v, `"`)
			if _, err := os.Stat(v); err == nil {
				return v
			}
		}
	}
	return ""
}

type localState struct {
	Profile struct {
		LastUsed  string `json:"last_used"`
		InfoCache map[string]struct {
			Name     string `json:"name"`
			GaiaName string `json:"gaia_name"`
			UserName string `json:"user_name"`
		} `json:"info_cache"`
	} `json:"profile"`
}

func readLocalState(dir string) *localState {
	b, err := os.ReadFile(filepath.Join(dir, "Local State"))
	if err != nil {
		return nil
	}
	var ls localState
	if json.Unmarshal(b, &ls) != nil {
		return nil
	}
	return &ls
}

func browserProfiles() []M {
	out := []M{}
	for _, b := range browsers() {
		ls := readLocalState(b.data)
		if ls == nil || len(ls.Profile.InfoCache) == 0 {
			out = append(out, M{"browser": b.id, "browserName": b.name, "dir": "", "name": b.name})
			continue
		}
		for dir, p := range ls.Profile.InfoCache {
			name := p.Name
			if name == "" {
				name = dir
			}
			item := M{"browser": b.id, "browserName": b.name, "dir": dir, "name": name, "account": p.UserName, "last": dir == ls.Profile.LastUsed}
			if pic, err := os.ReadFile(filepath.Join(b.data, dir, "Google Profile Picture.png")); err == nil && len(pic) < 300<<10 {
				item["pic"] = "data:image/png;base64," + base64.StdEncoding.EncodeToString(pic)
			}
			out = append(out, item)
		}
	}
	return out
}

/* ── installed apps (everything in the Start menu, Store apps included) ── */

var appsCache struct {
	sync.Mutex
	at   time.Time
	list []M
}

func installedApps() ([]M, error) {
	appsCache.Lock()
	defer appsCache.Unlock()
	if time.Since(appsCache.at) < 2*time.Minute && appsCache.list != nil {
		return appsCache.list, nil
	}
	cmd := exec.Command("powershell.exe", "-NoProfile", "-NonInteractive", "-Command",
		"[Console]::OutputEncoding=[Text.Encoding]::UTF8; Get-StartApps | Select-Object Name,AppID | ConvertTo-Json -Compress")
	hidden(cmd)
	b, err := cmd.Output()
	if err != nil {
		return nil, errors.New("could not list the apps")
	}
	b = bytes.TrimSpace(b)
	if len(b) > 0 && b[0] == '{' {
		b = append(append([]byte{'['}, b...), ']')
	}
	var raw []struct{ Name, AppID string }
	if json.Unmarshal(b, &raw) != nil {
		return nil, errors.New("could not read the app list")
	}
	seen := map[string]bool{}
	list := []M{}
	for _, a := range raw {
		n := strings.TrimSpace(a.Name)
		low := strings.ToLower(n)
		if n == "" || a.AppID == "" || seen[a.AppID] || strings.Contains(low, "uninstall") || strings.HasPrefix(strings.ToLower(a.AppID), "http") {
			continue
		}
		seen[a.AppID] = true
		list = append(list, M{"name": n, "app": a.AppID})
	}
	appsCache.list, appsCache.at = list, time.Now()
	return list, nil
}

// knownFolders turns the "{GUID}\path" form some Start entries use into a real path.
var knownFolders = map[string]func() string{
	"{6D809377-6AF0-444B-8957-A3773F02200E}": func() string { return os.Getenv("ProgramW6432") },
	"{7C5A40EF-A0FB-4BFC-874A-C0F2E0B9FA8E}": func() string { return os.Getenv("ProgramFiles(x86)") },
	"{905E63B6-C1BF-494E-B29C-65B732D3D21A}": func() string { return os.Getenv("ProgramFiles") },
	"{F38BF404-1D43-42F2-9305-67DE0B28FC23}": func() string { return os.Getenv("SystemRoot") },
	"{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}": func() string { return filepath.Join(os.Getenv("SystemRoot"), "System32") },
	"{D65231B0-B2F1-4857-A4CE-A8E7C6EA7D27}": func() string { return filepath.Join(os.Getenv("SystemRoot"), "SysWOW64") },
	"{F1B32785-6FBA-4FCF-9D55-7B8E7F157091}": func() string { return os.Getenv("LOCALAPPDATA") },
	"{3EB685DB-65F9-4CF6-A03A-E3EF65729F3D}": func() string { return os.Getenv("APPDATA") },
}

func appIDPath(id string) string {
	if i := strings.Index(id, "}"); strings.HasPrefix(id, "{") && i > 0 {
		if f, ok := knownFolders[strings.ToUpper(id[:i+1])]; ok {
			return filepath.Join(f(), id[i+1:])
		}
	}
	return id
}

/* ── logos ── */

var iconCache sync.Map

// appIcon returns an app's own logo as a PNG data: URL. app is a Start-menu
// AppID, or "path:" followed by a program's path.
func appIcon(app string) string {
	if v, ok := iconCache.Load(app); ok {
		return v.(string)
	}
	name := "shell:AppsFolder\\" + app
	if strings.HasPrefix(app, "path:") {
		name = strings.TrimPrefix(app, "path:")
	}
	var out string
	done := make(chan struct{})
	go func() { // COM wants a thread of its own
		defer close(done)
		runtime.LockOSThread()
		defer runtime.UnlockOSThread()
		ole.CoInitializeEx(0, ole.COINIT_APARTMENTTHREADED)
		defer ole.CoUninitialize()
		if b := shellImage(name, 96); len(b) > 0 {
			out = "data:image/png;base64," + base64.StdEncoding.EncodeToString(b)
		}
	}()
	select {
	case <-done:
	case <-time.After(5 * time.Second):
	}
	if out != "" {
		iconCache.Store(app, out)
	}
	return out
}

type shellItemImageFactory struct{ vtbl *[4]uintptr }

func shellImage(parsingName string, size int) []byte {
	return shellImageFlags(parsingName, size, 0x4|0x1) // icon only, bigger is fine
}

func shellImageFlags(parsingName string, size int, flags uintptr) []byte {
	p, _ := windows.UTF16PtrFromString(parsingName)
	var f *shellItemImageFactory
	if r, _, _ := pSHCreateItemFromParsingName.Call(uintptr(unsafe.Pointer(p)), 0, uintptr(unsafe.Pointer(iidShellItemImageFactory)), uintptr(unsafe.Pointer(&f))); r != 0 || f == nil {
		return nil
	}
	defer syscall.SyscallN(f.vtbl[2], uintptr(unsafe.Pointer(f))) // Release
	var hbm uintptr
	sz := uintptr(uint32(size)) | uintptr(uint32(size))<<32 // SIZE passed by value
	if r, _, _ := syscall.SyscallN(f.vtbl[3], uintptr(unsafe.Pointer(f)), sz, flags, uintptr(unsafe.Pointer(&hbm))); r != 0 || hbm == 0 {
		return nil
	}
	defer pDeleteObject.Call(hbm)
	img := hbitmapImage(hbm)
	if img == nil {
		return nil
	}
	var buf bytes.Buffer
	png.Encode(&buf, img)
	return buf.Bytes()
}

func hbitmapImage(hbm uintptr) image.Image {
	var bm struct {
		typ, w, h, widthBytes int32
		planes, bits          uint16
		_                     [4]byte
		bitsPtr               uintptr
	}
	if r, _, _ := pGetObjectW.Call(hbm, unsafe.Sizeof(bm), uintptr(unsafe.Pointer(&bm))); r == 0 || bm.w <= 0 || bm.h <= 0 {
		return nil
	}
	w, h := int(bm.w), int(bm.h)
	hdr := make([]byte, 40)
	*(*uint32)(unsafe.Pointer(&hdr[0])) = 40
	*(*int32)(unsafe.Pointer(&hdr[4])) = int32(w)
	*(*int32)(unsafe.Pointer(&hdr[8])) = -int32(h) // top-down
	*(*uint16)(unsafe.Pointer(&hdr[12])) = 1
	*(*uint16)(unsafe.Pointer(&hdr[14])) = 32
	pix := make([]byte, w*h*4)
	dc, _, _ := pGetDC.Call(0)
	defer pReleaseDC.Call(0, dc)
	if r, _, _ := pGetDIBits.Call(dc, hbm, 0, uintptr(h), uintptr(unsafe.Pointer(&pix[0])), uintptr(unsafe.Pointer(&hdr[0])), 0); r == 0 {
		return nil
	}
	img := image.NewNRGBA(image.Rect(0, 0, w, h))
	for i := 0; i < w*h; i++ {
		b, g, r, a := pix[i*4], pix[i*4+1], pix[i*4+2], pix[i*4+3]
		if a > 0 && a < 255 { // the shell hands out premultiplied colours
			r, g, b = byte(min(255, int(r)*255/int(a))), byte(min(255, int(g)*255/int(a))), byte(min(255, int(b)*255/int(a)))
		}
		img.Pix[i*4], img.Pix[i*4+1], img.Pix[i*4+2], img.Pix[i*4+3] = r, g, b, a
	}
	return img
}

/* ── running an action ── */

func runQuickAction(m M) error {
	switch str(m, "kind") {
	case "app":
		app := str(m, "app")
		if app == "" {
			return errors.New("no app")
		}
		var cmd *exec.Cmd
		if strings.HasPrefix(app, "path:") {
			p := strings.TrimPrefix(app, "path:")
			cmd = exec.Command(p)
			cmd.Dir = filepath.Dir(p)
		} else {
			cmd = exec.Command(filepath.Join(os.Getenv("SystemRoot"), "explorer.exe"), "shell:AppsFolder\\"+app)
		}
		return cmd.Start()
	case "path":
		p := filepath.Clean(str(m, "path"))
		if _, err := os.Stat(p); err != nil {
			return errors.New("that folder or file is no longer there")
		}
		return exec.Command(filepath.Join(os.Getenv("SystemRoot"), "explorer.exe"), p).Start()
	case "url":
		u := str(m, "url")
		if !strings.HasPrefix(u, "http://") && !strings.HasPrefix(u, "https://") {
			u = "https://" + u
		}
		for _, b := range browsers() {
			if b.id == str(m, "browser") {
				args := []string{}
				if d := str(m, "profile"); d != "" {
					args = append(args, "--profile-directory="+d)
				}
				return exec.Command(browserExe(b.exe), append(args, u)...).Start()
			}
		}
		openBrowser(u)
		return nil
	}
	return errors.New("unknown action")
}

/* ── what is in front on the PC ── */

func windowText(hw uintptr) string {
	buf := make([]uint16, 512)
	n, _, _ := pGetWindowTextW.Call(hw, uintptr(unsafe.Pointer(&buf[0])), 512)
	return string(utf16.Decode(buf[:n]))
}

func processPath(pid uint32) (string, windows.Handle) {
	h, err := windows.OpenProcess(windows.PROCESS_QUERY_LIMITED_INFORMATION, false, pid)
	if err != nil {
		return "", 0
	}
	buf := make([]uint16, 1024)
	n := uint32(len(buf))
	if r, _, _ := pQueryFullProcessImageNameW.Call(uintptr(h), 0, uintptr(unsafe.Pointer(&buf[0])), uintptr(unsafe.Pointer(&n))); r == 0 {
		windows.CloseHandle(h)
		return "", 0
	}
	return windows.UTF16ToString(buf[:n]), h
}

var browserByExe = map[string]string{"chrome.exe": "chrome", "msedge.exe": "edge", "brave.exe": "brave", "firefox.exe": "firefox", "opera.exe": "opera", "vivaldi.exe": "vivaldi"}

// detectForeground looks at the window in front: a browser gives its page
// (address and profile), anything else gives the app.
func detectForeground() (M, error) {
	hw, _, _ := pGetForegroundWindow.Call()
	switch foregroundClass() {
	case "", "Progman", "WorkerW", "Shell_TrayWnd", "Windows.UI.Core.CoreWindow":
		return nil, errors.New("nothing open in front")
	}
	var pid uint32
	pGetWindowThreadProcessId.Call(hw, uintptr(unsafe.Pointer(&pid)))
	exe, h := processPath(pid)
	if exe == "" {
		return nil, errors.New("could not tell which app is in front")
	}
	defer windows.CloseHandle(h)
	title := windowText(hw)
	base := strings.ToLower(filepath.Base(exe))

	if br, ok := browserByExe[base]; ok {
		u := copyAddressBar()
		if u == "" {
			return nil, errors.New("could not read the page address")
		}
		res := M{"kind": "url", "url": u, "browser": br, "title": title, "name": pageName(title, u)}
		for _, b := range browsers() {
			if b.id != br {
				continue
			}
			if ls := readLocalState(b.data); ls != nil {
				res["profile"] = ls.Profile.LastUsed
				for dir, p := range ls.Profile.InfoCache {
					if p.Name != "" && strings.Contains(title, " - "+p.Name+" - ") {
						res["profile"] = dir
						res["profileSure"] = true
					}
				}
			}
		}
		return res, nil
	}

	// a Store / packaged app knows its own Start-menu identity
	buf := make([]uint16, 256)
	n := uint32(len(buf))
	if r, _, _ := pGetApplicationUserModelId.Call(uintptr(h), uintptr(unsafe.Pointer(&n)), uintptr(unsafe.Pointer(&buf[0]))); r == 0 {
		id := windows.UTF16ToString(buf[:n])
		name := title
		if apps, err := installedApps(); err == nil {
			for _, a := range apps {
				if strings.EqualFold(a["app"].(string), id) {
					name = a["name"].(string)
				}
			}
		}
		return M{"kind": "app", "app": id, "name": name}, nil
	}
	if apps, err := installedApps(); err == nil {
		for _, a := range apps {
			if strings.EqualFold(appIDPath(a["app"].(string)), exe) {
				return M{"kind": "app", "app": a["app"], "name": a["name"]}, nil
			}
		}
	}
	name := strings.TrimSuffix(filepath.Base(exe), filepath.Ext(exe))
	return M{"kind": "app", "app": "path:" + exe, "name": name}, nil
}

func pageName(title, u string) string {
	for _, suffix := range []string{" - Google Chrome", " - Microsoft Edge", " - Brave", " — Mozilla Firefox", " - Mozilla Firefox", " - Opera", " - Vivaldi"} {
		if i := strings.LastIndex(title, suffix); i > 0 {
			title = title[:i]
		}
	}
	if i := strings.LastIndex(title, " - "); i > 0 && len(title)-i < 30 { // "Page - Profile"
		title = title[:i]
	}
	if strings.TrimSpace(title) == "" {
		return u
	}
	return strings.TrimSpace(title)
}

// copyAddressBar copies the page address (Ctrl+L, Ctrl+C, Esc) and puts the clipboard back.
func copyAddressBar() string {
	before := clipSeq()
	inputMu.Lock()
	tapKey("l", []string{"ctrl"})
	time.Sleep(120 * time.Millisecond)
	tapKey("c", []string{"ctrl"})
	time.Sleep(60 * time.Millisecond)
	inputMu.Unlock()
	var u string
	for i := 0; i < 15; i++ {
		time.Sleep(80 * time.Millisecond)
		if clipSeq() != before {
			time.Sleep(60 * time.Millisecond)
			if c := clipRead(); c.kind == "text" {
				u = strings.TrimSpace(c.text)
			}
			break
		}
	}
	inputMu.Lock()
	tapKey("escape", nil)
	inputMu.Unlock()
	if items := func() []clipItem { hist.Lock(); defer hist.Unlock(); return append([]clipItem(nil), hist.items...) }(); len(items) > 1 {
		if items[0].Text == u {
			histDelete(items[0].ID) // the address is not something the owner copied
			histUse(items[1].ID)
		}
	}
	if u == "" || strings.ContainsAny(u, " \n") {
		return ""
	}
	if !strings.Contains(u, "://") {
		u = "https://" + u
	}
	return u
}

/* ── refresh ── */

// refreshFront refreshes whatever is in front: the desktop when nothing is, otherwise F5.
func refreshFront() {
	switch foregroundClass() {
	case "", "Progman", "WorkerW", "Shell_TrayWnd":
		progman, _ := windows.UTF16PtrFromString("Progman")
		defView, _ := windows.UTF16PtrFromString("SHELLDLL_DefView")
		hw, _, _ := pFindWindowW.Call(uintptr(unsafe.Pointer(progman)), 0)
		dv, _, _ := pFindWindowExW.Call(hw, 0, uintptr(unsafe.Pointer(defView)), 0)
		if dv == 0 { // with a wallpaper slideshow the icons live under a WorkerW window
			worker, _ := windows.UTF16PtrFromString("WorkerW")
			for w := uintptr(0); ; {
				w, _, _ = pFindWindowExW.Call(0, w, uintptr(unsafe.Pointer(worker)), 0)
				if w == 0 {
					break
				}
				if dv, _, _ = pFindWindowExW.Call(w, 0, uintptr(unsafe.Pointer(defView)), 0); dv != 0 {
					break
				}
			}
		}
		if dv != 0 {
			pSendMessageW.Call(dv, 0x0111 /* WM_COMMAND */, 0x7103 /* Refresh */, 0)
		}
		pSHChangeNotify.Call(0x08000000 /* SHCNE_ASSOCCHANGED */, 0, 0, 0)
	default:
		tapKey("f5", nil)
	}
}
