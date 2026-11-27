//go:build windows

package main

import (
	"bytes"
	"context"
	"encoding/csv"
	"errors"
	"fmt"
	"github.com/go-ole/go-ole"
	"image"
	"image/png"
	"io"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sort"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"syscall"
	"time"
	"unicode/utf16"
	"unsafe"

	"github.com/kbinani/screenshot"
	"golang.org/x/sys/windows"
	"golang.org/x/sys/windows/registry"
)

var (
	user32   = windows.NewLazySystemDLL("user32.dll")
	kernel32 = windows.NewLazySystemDLL("kernel32.dll")
	shcore   = windows.NewLazySystemDLL("shcore.dll")

	pSendInput        = user32.NewProc("SendInput")
	pSetCursorPos     = user32.NewProc("SetCursorPos")
	pGetCursorPos     = user32.NewProc("GetCursorPos")
	pVkKeyScanW       = user32.NewProc("VkKeyScanW")
	pLockWorkStation  = user32.NewProc("LockWorkStation")
	pPostMessageW     = user32.NewProc("PostMessageW")
	pOpenClipboard    = user32.NewProc("OpenClipboard")
	pCloseClipboard   = user32.NewProc("CloseClipboard")
	pEmptyClipboard   = user32.NewProc("EmptyClipboard")
	pGetClipboardData = user32.NewProc("GetClipboardData")
	pSetClipboardData = user32.NewProc("SetClipboardData")
	pSetDpiCtx        = user32.NewProc("SetProcessDpiAwarenessContext")
	pSetDpiAware      = shcore.NewProc("SetProcessDpiAwareness")

	pGlobalAlloc          = kernel32.NewProc("GlobalAlloc")
	pGlobalLock           = kernel32.NewProc("GlobalLock")
	pGlobalUnlock         = kernel32.NewProc("GlobalUnlock")
	pGlobalMemoryStatusEx = kernel32.NewProc("GlobalMemoryStatusEx")
	pGetSystemTimes       = kernel32.NewProc("GetSystemTimes")
	pGetTickCount64       = kernel32.NewProc("GetTickCount64")
	pGetSystemPowerStatus = kernel32.NewProc("GetSystemPowerStatus")
	pGetLogicalDrives     = kernel32.NewProc("GetLogicalDrives")
)

const tunnelDownloadURL = "https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe"
const tunnelBinaryName = "pcr-cloudflared.exe"

func deviceKind() string { return "pc" }
func deviceCaps() []string {
	caps := []string{"screen", "pointer", "keys", "power", "media", "files", "clipboard", "procs", "run", "tablet",
		"shot", "snip", "cliphist", "climg", "select", "audio", "record", "qa", "refresh",
		"fsops", "thumbs", "pathqa", "share", "h264", "laser", "present", "trust", "hist", "snap", "tabinfo", "canvas", "sched", "allmon", "area", "fps60", "mic"}
	if penAvailable() {
		caps = append(caps, "ink")
	}
	return caps
}
func gesture(m M)               {} // touch gestures are only meaningful on a phone
func gestureLive(m M)           {}
func recentMedia() ([]M, error) { return nil, errors.New("not on a PC") }
func tapLabel(m M) string       { return "" }

func platformInit() {
	// Without this, Windows gives scaled ("virtual") coordinates on high-DPI screens
	// and clicks would land in the wrong place.
	if pSetDpiCtx.Find() == nil {
		if r, _, _ := pSetDpiCtx.Call(^uintptr(3)); r != 0 { // PER_MONITOR_AWARE_V2
			goto cpu
		}
	}
	if pSetDpiAware.Find() == nil {
		pSetDpiAware.Call(2)
	}
cpu:
	go cpuSampler()
}

func dataDir() string {
	base := os.Getenv("LOCALAPPDATA")
	if base == "" {
		base, _ = os.UserConfigDir()
	}
	d := filepath.Join(base, "PCRemote")
	os.MkdirAll(d, 0o755)
	return d
}

func hidden(cmd *exec.Cmd) *exec.Cmd {
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true, CreationFlags: 0x08000000} // CREATE_NO_WINDOW
	return cmd
}

/* ------------------------------------------------------------------ screen */

func displays() []displayInfo {
	n := screenshot.NumActiveDisplays()
	out := make([]displayInfo, 0, n)
	for i := 0; i < n; i++ {
		b := screenshot.GetDisplayBounds(i)
		out = append(out, displayInfo{Index: i, X: b.Min.X, Y: b.Min.Y, W: b.Dx(), H: b.Dy()})
	}
	return out
}

func capture(display int) (*image.RGBA, error) {
	if display < 0 || display >= screenshot.NumActiveDisplays() {
		display = 0
	}
	return screenshot.CaptureDisplay(display)
}

/* ------------------------------------------------------------------- input */

type mouseInput struct {
	typ       uint32
	_         uint32
	dx, dy    int32
	mouseData uint32
	flags     uint32
	time      uint32
	_         uint32
	extra     uintptr
}

type kbdInput struct {
	typ   uint32
	_     uint32
	vk    uint16
	scan  uint16
	flags uint32
	time  uint32
	_     uint32
	extra uintptr
	_     [8]byte
}

func sendMouse(flags, data uint32) {
	in := mouseInput{typ: 0, flags: flags, mouseData: data}
	pSendInput.Call(1, uintptr(unsafe.Pointer(&in)), unsafe.Sizeof(in))
}

func sendKey(vk, scan uint16, flags uint32) {
	in := kbdInput{typ: 1, vk: vk, scan: scan, flags: flags}
	pSendInput.Call(1, uintptr(unsafe.Pointer(&in)), unsafe.Sizeof(in))
}

func cursorPos() (int, int) {
	var pt struct{ X, Y int32 }
	pGetCursorPos.Call(uintptr(unsafe.Pointer(&pt)))
	return int(pt.X), int(pt.Y)
}

func mouseMove(x, y int) { pSetCursorPos.Call(uintptr(int32(x)), uintptr(int32(y))) }

func mouseButton(b string, down bool) {
	var f uint32
	switch b {
	case "r":
		f = 0x0008
	case "m":
		f = 0x0020
	default:
		f = 0x0002
	}
	if !down {
		f <<= 1
	}
	sendMouse(f, 0)
}

func mouseWheel(dy, dx int) {
	if dy != 0 {
		sendMouse(0x0800, uint32(int32(dy)))
	}
	if dx != 0 {
		sendMouse(0x1000, uint32(int32(dx)))
	}
}

var vkNames = map[string]uint16{
	"enter": 0x0D, "backspace": 0x08, "tab": 0x09, "escape": 0x1B, "space": 0x20,
	"left": 0x25, "up": 0x26, "right": 0x27, "down": 0x28,
	"delete": 0x2E, "insert": 0x2D, "home": 0x24, "end": 0x23, "pageup": 0x21, "pagedown": 0x22,
	"printscreen": 0x2C, "capslock": 0x14, "win": 0x5B, "ctrl": 0x11, "alt": 0x12, "shift": 0x10, "menu": 0x5D,
	"volmute": 0xAD, "voldown": 0xAE, "volup": 0xAF,
	"medianext": 0xB0, "mediaprev": 0xB1, "mediastop": 0xB2, "mediaplay": 0xB3,
	"f1": 0x70, "f2": 0x71, "f3": 0x72, "f4": 0x73, "f5": 0x74, "f6": 0x75,
	"f7": 0x76, "f8": 0x77, "f9": 0x78, "f10": 0x79, "f11": 0x7A, "f12": 0x7B,
}

var vkExtended = map[uint16]bool{0x25: true, 0x26: true, 0x27: true, 0x28: true, 0x2E: true, 0x2D: true,
	0x24: true, 0x23: true, 0x21: true, 0x22: true, 0x5B: true, 0x5D: true, 0x2C: true}

func vkFor(key string) (uint16, bool) {
	k := strings.ToLower(key)
	if vk, ok := vkNames[k]; ok {
		return vk, true
	}
	r := []rune(key)
	if len(r) == 1 {
		res, _, _ := pVkKeyScanW.Call(uintptr(r[0]))
		if int16(res) != -1 {
			return uint16(res & 0xFF), true
		}
	}
	return 0, false
}

// keyHold presses or releases a key and leaves it that way.
func keyHold(key string, down bool) bool {
	vk, ok := vkFor(key)
	if !ok {
		return false
	}
	keyUpDown(vk, down)
	return true
}

/* ───────────────────────────────────────────── pen (Windows Ink) */

var (
	pCreateSyntheticPointerDevice = user32.NewProc("CreateSyntheticPointerDevice")
	pInjectSyntheticPointerInput  = user32.NewProc("InjectSyntheticPointerInput")
	penDevice                     uintptr
	penDeviceOnce                 sync.Once
)

type winPoint struct{ X, Y int32 }

type pointerInfo struct {
	pointerType           uint32
	pointerID             uint32
	frameID               uint32
	pointerFlags          uint32
	sourceDevice          uintptr
	hwndTarget            uintptr
	ptPixelLocation       winPoint
	ptHimetricLocation    winPoint
	ptPixelLocationRaw    winPoint
	ptHimetricLocationRaw winPoint
	dwTime                uint32
	historyCount          uint32
	inputData             int32
	dwKeyStates           uint32
	performanceCount      uint64
	buttonChangeType      int32
}

type pointerPenInfo struct {
	info     pointerInfo
	penFlags uint32
	penMask  uint32
	pressure uint32
	rotation uint32
	tiltX    int32
	tiltY    int32
}

// POINTER_TYPE_INFO: a type tag followed by a union as large as the touch variant.
type pointerTypeInfo struct {
	typ uint32
	_   uint32
	pen pointerPenInfo
	_   [24]byte
}

// penAvailable reports whether this Windows can inject real pen input (Windows 10 1809 and later).
func penAvailable() bool {
	penDeviceOnce.Do(func() {
		if pCreateSyntheticPointerDevice.Find() != nil || pInjectSyntheticPointerInput.Find() != nil {
			return
		}
		penDevice, _, _ = pCreateSyntheticPointerDevice.Call(3 /* PT_PEN */, 1, 1 /* POINTER_FEEDBACK_DEFAULT */)
	})
	return penDevice != 0
}

func penInject(kind int, p penPoint, eraser, barrel bool) bool {
	if !penAvailable() {
		return false
	}
	const (
		inRange   = 0x0002
		inContact = 0x0004
		first     = 0x0010
		fDown     = 0x00010000
		fUpdate   = 0x00020000
		fUp       = 0x00040000
	)
	var flags uint32
	switch kind {
	case penHover:
		flags = inRange | fUpdate
	case penDown:
		flags = inRange | inContact | first | fDown
	case penMove:
		flags = inRange | inContact | first | fUpdate
	case penUp:
		flags = inRange | fUp
	case penOut:
		flags = fUpdate
	}
	var in pointerTypeInfo
	in.typ = 3
	in.pen.info.pointerType = 3
	in.pen.info.pointerFlags = flags
	in.pen.info.ptPixelLocation = winPoint{int32(p.x), int32(p.y)}
	in.pen.info.ptPixelLocationRaw = in.pen.info.ptPixelLocation
	in.pen.penMask = 0x0001 // pressure
	if kind == penDown || kind == penMove {
		pr := uint32(p.pressure * 1024)
		if pr < 1 {
			pr = 1
		}
		in.pen.pressure = pr
	}
	if eraser {
		in.pen.penFlags |= 0x0004 | 0x0002 // eraser tip, inverted
	}
	if barrel {
		in.pen.penFlags |= 0x0001
	}
	r, _, _ := pInjectSyntheticPointerInput.Call(penDevice, uintptr(unsafe.Pointer(&in)), 1)
	return r != 0
}

func keyUpDown(vk uint16, down bool) {
	var f uint32
	if vkExtended[vk] {
		f |= 0x0001
	}
	if !down {
		f |= 0x0002
	}
	sendKey(vk, 0, f)
}

func tapKey(key string, mods []string) {
	vk, ok := vkFor(key)
	if !ok {
		if len(mods) == 0 {
			typeText(key)
		}
		return
	}
	var held []uint16
	for _, m := range mods {
		if mv, ok := vkNames[strings.ToLower(m)]; ok {
			keyUpDown(mv, true)
			held = append(held, mv)
		}
	}
	keyUpDown(vk, true)
	keyUpDown(vk, false)
	for i := len(held) - 1; i >= 0; i-- {
		keyUpDown(held[i], false)
	}
}

// typeText sends characters as Unicode input, so it works for any language
// regardless of the PC's keyboard layout.
func typeText(s string) {
	for _, r := range s {
		switch r {
		case '\n':
			keyUpDown(0x0D, true)
			keyUpDown(0x0D, false)
			continue
		case '\r':
			continue
		case '\t':
			keyUpDown(0x09, true)
			keyUpDown(0x09, false)
			continue
		}
		for _, u := range utf16.Encode([]rune{r}) {
			sendKey(0, u, 0x0004)
			sendKey(0, u, 0x0004|0x0002)
		}
	}
}

/* ------------------------------------------------------------------- power */

func power(action string) error {
	sys := filepath.Join(os.Getenv("SystemRoot"), "System32")
	switch action {
	case "lock":
		pLockWorkStation.Call()
	case "sleep":
		return hidden(exec.Command(filepath.Join(sys, "rundll32.exe"), "powrprof.dll,SetSuspendState", "0,1,0")).Start()
	case "restart":
		return hidden(exec.Command(filepath.Join(sys, "shutdown.exe"), "/r", "/t", "0")).Start()
	case "shutdown":
		return hidden(exec.Command(filepath.Join(sys, "shutdown.exe"), "/s", "/t", "0")).Start()
	case "logoff":
		return hidden(exec.Command(filepath.Join(sys, "shutdown.exe"), "/l")).Start()
	case "screenoff":
		pPostMessageW.Call(0xFFFF, 0x0112, 0xF170, 2) // HWND_BROADCAST, WM_SYSCOMMAND, SC_MONITORPOWER, off
	default:
		return errors.New("unknown power action")
	}
	return nil
}

/* --------------------------------------------------------------- clipboard */

func openClipboard() error {
	for i := 0; i < 10; i++ {
		if r, _, _ := pOpenClipboard.Call(0); r != 0 {
			return nil
		}
		time.Sleep(30 * time.Millisecond)
	}
	return errors.New("clipboard is busy")
}

func clipGet() (string, error) {
	if err := openClipboard(); err != nil {
		return "", err
	}
	defer pCloseClipboard.Call()
	h, _, _ := pGetClipboardData.Call(13) // CF_UNICODETEXT
	if h == 0 {
		return "", nil
	}
	p, _, _ := pGlobalLock.Call(h)
	if p == 0 {
		return "", nil
	}
	defer pGlobalUnlock.Call(h)
	return windows.UTF16PtrToString((*uint16)(unsafe.Pointer(p))), nil
}

func clipSet(text string) error {
	u, err := windows.UTF16FromString(strings.ReplaceAll(text, "\x00", ""))
	if err != nil {
		return err
	}
	h, _, _ := pGlobalAlloc.Call(0x0002, uintptr(len(u)*2))
	if h == 0 {
		return errors.New("out of memory")
	}
	p, _, _ := pGlobalLock.Call(h)
	if p == 0 {
		return errors.New("clipboard memory error")
	}
	copy(unsafe.Slice((*uint16)(unsafe.Pointer(p)), len(u)), u)
	pGlobalUnlock.Call(h)
	if err := openClipboard(); err != nil {
		return err
	}
	defer pCloseClipboard.Call()
	pEmptyClipboard.Call()
	if r, _, _ := pSetClipboardData.Call(13, h); r == 0 {
		return errors.New("could not set clipboard")
	}
	return nil
}

/* --------------------------------------------------------------- processes */

func listProcs() ([]procInfo, error) {
	out, err := hidden(exec.Command("tasklist", "/fo", "csv", "/nh")).Output()
	if err != nil {
		return nil, err
	}
	rows, _ := csv.NewReader(bytes.NewReader(out)).ReadAll()
	agg := map[string]*procInfo{}
	for _, r := range rows {
		if len(r) < 5 {
			continue
		}
		pid, _ := strconv.Atoi(r[1])
		digits := strings.Map(func(c rune) rune {
			if c >= '0' && c <= '9' {
				return c
			}
			return -1
		}, r[4])
		mem, _ := strconv.ParseInt(digits, 10, 64)
		p := agg[r[0]]
		if p == nil {
			p = &procInfo{Name: r[0], PID: pid}
			agg[r[0]] = p
		}
		p.MemKB += mem
		p.Count++
	}
	list := make([]procInfo, 0, len(agg))
	for _, p := range agg {
		list = append(list, *p)
	}
	sort.Slice(list, func(i, j int) bool { return list[i].MemKB > list[j].MemKB })
	return list, nil
}

func killProc(pid int, name string) error {
	var cmd *exec.Cmd
	if name != "" && !strings.ContainsAny(name, `/\"&|<>`) {
		cmd = exec.Command("taskkill", "/IM", name, "/F")
	} else if pid > 0 {
		cmd = exec.Command("taskkill", "/PID", strconv.Itoa(pid), "/F")
	} else {
		return errors.New("no process given")
	}
	if out, err := hidden(cmd).CombinedOutput(); err != nil {
		return errors.New(strings.TrimSpace(string(out)))
	}
	return nil
}

func runCommand(command, cwd string) (string, int, error) {
	if strings.TrimSpace(command) == "" {
		return "", 0, errors.New("empty command")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, "cmd.exe")
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true, CreationFlags: 0x08000000,
		CmdLine: `cmd.exe /d /s /c "chcp 65001>nul & ` + command + `"`}
	if cwd != "" {
		cmd.Dir = cwd
	} else {
		cmd.Dir = os.Getenv("USERPROFILE")
	}
	out, err := cmd.CombinedOutput()
	if len(out) > 200<<10 {
		out = append(out[:200<<10], []byte("\n… (output truncated)")...)
	}
	text := strings.ToValidUTF8(string(out), "?")
	if ctx.Err() != nil {
		return text + "\n(stopped after 30 seconds)", -1, nil
	}
	code := 0
	if err != nil {
		var ee *exec.ExitError
		if errors.As(err, &ee) {
			code = ee.ExitCode()
		} else {
			return text, -1, err
		}
	}
	return text, code, nil
}

/* ----------------------------------------------------------------- sysinfo */

var cpuPercent atomic.Int32

func cpuSampler() {
	cpuPercent.Store(-1)
	read := func() (idle, total uint64) {
		var i, k, u windows.Filetime
		pGetSystemTimes.Call(uintptr(unsafe.Pointer(&i)), uintptr(unsafe.Pointer(&k)), uintptr(unsafe.Pointer(&u)))
		f := func(t windows.Filetime) uint64 { return uint64(t.HighDateTime)<<32 | uint64(t.LowDateTime) }
		return f(i), f(k) + f(u)
	}
	pi, pt := read()
	for {
		time.Sleep(2 * time.Second)
		i, t := read()
		if t > pt {
			cpuPercent.Store(int32(100 - (i-pi)*100/(t-pt)))
		}
		pi, pt = i, t
	}
}

func getSysInfo() sysInfo {
	host, _ := os.Hostname()
	si := sysInfo{Host: host, User: os.Getenv("USERNAME"), OS: "Windows", CPU: int(cpuPercent.Load()), Battery: -1, Displays: displays()}
	if k, err := registry.OpenKey(registry.LOCAL_MACHINE, `SOFTWARE\Microsoft\Windows NT\CurrentVersion`, registry.QUERY_VALUE); err == nil {
		name, _, _ := k.GetStringValue("ProductName")
		build, _, _ := k.GetStringValue("CurrentBuildNumber")
		ver, _, _ := k.GetStringValue("DisplayVersion")
		k.Close()
		if b, _ := strconv.Atoi(build); b >= 22000 {
			name = strings.Replace(name, "Windows 10", "Windows 11", 1)
		}
		if name != "" {
			si.OS = strings.TrimSpace(name + " " + ver)
		}
	}
	var ms struct {
		Length                                                               uint32
		MemoryLoad                                                           uint32
		TotalPhys, AvailPhys, TotalPage, AvailPage, TotalVirt, AvailVirt, Ex uint64
	}
	ms.Length = uint32(unsafe.Sizeof(ms))
	if r, _, _ := pGlobalMemoryStatusEx.Call(uintptr(unsafe.Pointer(&ms))); r != 0 {
		si.MemTotal, si.MemUsed = ms.TotalPhys, ms.TotalPhys-ms.AvailPhys
	}
	t, _, _ := pGetTickCount64.Call()
	si.UptimeS = int64(t) / 1000
	var ps struct {
		ACLine, BatteryFlag, BatteryLifePercent, SystemStatusFlag byte
		BatteryLifeTime, BatteryFullLifeTime                      uint32
	}
	if r, _, _ := pGetSystemPowerStatus.Call(uintptr(unsafe.Pointer(&ps))); r != 0 && ps.BatteryFlag&128 == 0 && ps.BatteryLifePercent <= 100 {
		si.Battery = int(ps.BatteryLifePercent)
		si.Charging = ps.ACLine == 1
	}
	return si
}

func uptimeSeconds() int64 {
	t, _, _ := pGetTickCount64.Call()
	return int64(t) / 1000
}

/* ------------------------------------------------------------------- files */

func isHidden(name string, fi os.FileInfo) bool {
	if d, ok := fi.Sys().(*syscall.Win32FileAttributeData); ok {
		return d.FileAttributes&(windows.FILE_ATTRIBUTE_HIDDEN|windows.FILE_ATTRIBUTE_SYSTEM) != 0
	}
	return false
}

func fileRoots() []fileEntry {
	var out []fileEntry
	home := os.Getenv("USERPROFILE")
	for _, n := range []string{"Desktop", "Downloads", "Documents", "Pictures", "Videos", "Music"} {
		p := filepath.Join(home, n)
		if fi, err := os.Stat(p); err == nil && fi.IsDir() {
			out = append(out, fileEntry{Name: n, Path: p, Dir: true, Kind: "folder"})
		}
	}
	mask, _, _ := pGetLogicalDrives.Call()
	for i := 0; i < 26; i++ {
		if mask&(1<<uint(i)) != 0 {
			d := string(rune('A'+i)) + `:\`
			out = append(out, fileEntry{Name: d, Path: d, Dir: true, Kind: "drive"})
		}
	}
	return out
}

/* ------------------------------------------------------- install/autostart */

const runKey = `Software\Microsoft\Windows\CurrentVersion\Run`

func installPath() string { return filepath.Join(dataDir(), "pc-remote.exe") }

func autostartEnabled() bool {
	k, err := registry.OpenKey(registry.CURRENT_USER, runKey, registry.QUERY_VALUE)
	if err != nil {
		return false
	}
	defer k.Close()
	v, _, err := k.GetStringValue("PCRemote")
	return err == nil && v != ""
}

func setAutostart(on bool) error {
	k, _, err := registry.CreateKey(registry.CURRENT_USER, runKey, registry.SET_VALUE)
	if err != nil {
		return err
	}
	defer k.Close()
	if !on {
		k.DeleteValue("PCRemote")
		return nil
	}
	exe, err := os.Executable()
	if err != nil {
		return err
	}
	return k.SetStringValue("PCRemote", fmt.Sprintf(`"%s" --background`, exe))
}

// ensureInstalled copies the program to a permanent place the first time it is
// run (e.g. from Downloads), registers it to start with Windows and restarts
// from there. Returns true if this process should exit.
func ensureInstalled(dashPort int) bool {
	exe, err := os.Executable()
	if err != nil {
		return false
	}
	target := installPath()
	if strings.EqualFold(filepath.Clean(exe), filepath.Clean(target)) {
		return false
	}
	// An older copy may be running: ask it to stop so the file can be replaced.
	if req, err := http.NewRequest("POST", fmt.Sprintf("http://127.0.0.1:%d/api/quit", dashPort), nil); err == nil {
		req.Header.Set("X-PCR", "1")
		c := http.Client{Timeout: 2 * time.Second}
		if res, err := c.Do(req); err == nil {
			res.Body.Close()
			time.Sleep(1500 * time.Millisecond)
		}
	}
	src, err := os.Open(exe)
	if err != nil {
		return false
	}
	defer src.Close()
	dst, err := os.Create(target)
	if err != nil {
		return false
	}
	if _, err := io.Copy(dst, src); err != nil {
		dst.Close()
		return false
	}
	dst.Close()
	cmd := exec.Command(target, "--installed")
	if cmd.Start() != nil {
		return false
	}
	return true
}

func openBrowser(url string) {
	hidden(exec.Command(filepath.Join(os.Getenv("SystemRoot"), "System32", "rundll32.exe"), "url.dll,FileProtocolHandler", url)).Start()
}

func killOrphans() {
	hidden(exec.Command("taskkill", "/IM", tunnelBinaryName, "/F")).Run()
}

func childAttrs(cmd *exec.Cmd) { hidden(cmd) }

/* ── recorder ── */

const ffmpegBinaryName = "pcr-ffmpeg.exe"

func grabArgs(x, y, w, h int) []string { return grabArgsFor(x, y, w, h, true, 30) }

func grabArgsFor(x, y, w, h int, mouse bool, fps int) []string {
	dm := "0"
	if mouse {
		dm = "1"
	}
	return []string{"-f", "gdigrab", "-framerate", strconv.Itoa(fps), "-draw_mouse", dm,
		"-offset_x", strconv.Itoa(x), "-offset_y", strconv.Itoa(y), "-video_size", fmt.Sprintf("%dx%d", w, h), "-i", "desktop"}
}

// ffmpegPrepare marks the recorder as DPI-aware, so on scaled screens it records
// real pixels at the same positions PC Remote uses.
func ffmpegPrepare(path string) {
	k, _, err := registry.CreateKey(registry.CURRENT_USER, `Software\Microsoft\Windows NT\CurrentVersion\AppCompatFlags\Layers`, registry.SET_VALUE)
	if err != nil {
		return
	}
	defer k.Close()
	k.SetStringValue(path, "~ HIGHDPIAWARE")
}

/* ── files: Recycle Bin, known folders, the PC's own previews ── */

const recycles = true

func trashPath(p string) error {
	if _, err := os.Stat(p); err != nil {
		return err
	}
	from, err := windows.UTF16FromString(p)
	if err != nil {
		return err
	}
	from = append(from, 0) // the list ends with an extra NUL
	op := struct {
		hwnd                  uintptr
		wFunc                 uint32
		pFrom, pTo            *uint16
		fFlags                uint16
		fAnyOperationsAborted int32
		hNameMappings         uintptr
		lpszProgressTitle     *uint16
	}{wFunc: 3 /* FO_DELETE */, pFrom: &from[0], fFlags: 0x0040 | 0x0010 | 0x0004 | 0x0400 /* ALLOWUNDO|NOCONFIRMATION|SILENT|NOERRORUI */}
	r, _, _ := shell32.NewProc("SHFileOperationW").Call(uintptr(unsafe.Pointer(&op)))
	if r != 0 || op.fAnyOperationsAborted != 0 {
		return errors.New("could not delete")
	}
	return nil
}

func knownDir(name string) string {
	ids := map[string]*windows.KNOWNFOLDERID{"desktop": windows.FOLDERID_Desktop, "downloads": windows.FOLDERID_Downloads,
		"documents": windows.FOLDERID_Documents, "pictures": windows.FOLDERID_Pictures}
	if id, ok := ids[name]; ok {
		if p, err := windows.KnownFolderPath(id, 0); err == nil {
			return p
		}
	}
	return ""
}

// platformThumb asks Windows for the same preview File Explorer shows (works for videos, PDFs, many design files).
func platformThumb(path string, size int) image.Image {
	var img image.Image
	done := make(chan struct{})
	go func() {
		defer close(done)
		runtime.LockOSThread()
		defer runtime.UnlockOSThread()
		ole.CoInitializeEx(0, ole.COINIT_APARTMENTTHREADED)
		defer ole.CoUninitialize()
		if b := shellImageFlags(path, size, 0x8 /* THUMBNAILONLY */); len(b) > 0 {
			img, _ = png.Decode(bytes.NewReader(b))
		}
	}()
	select {
	case <-done:
	case <-time.After(4 * time.Second):
	}
	return img
}
