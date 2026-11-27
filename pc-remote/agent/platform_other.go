//go:build !windows

package main

import (
	"bytes"
	"context"
	"encoding/base64"
	"errors"
	"fmt"
	"image"
	"image/color"
	"image/draw"
	"image/png"
	"log"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"sync"
	"time"
)

// Stand-in implementation so the protocol and the phone app can be tested on a
// development machine. The "screen" is a generated test picture.

const tunnelDownloadURL = ""
const tunnelBinaryName = "cloudflared"

var fake struct {
	sync.Mutex
	x, y   int
	clip   string
	typed  string
	clicks []image.Point
	ink    [][3]int
}

// PCR_FAKE=android makes the stand-in behave like a phone, to test that side of the app.
var fakePhone = os.Getenv("PCR_FAKE") == "android"

func deviceKind() string {
	if fakePhone {
		return "android"
	}
	return "pc"
}
func deviceCaps() []string {
	if fakePhone {
		return []string{"screen", "touch", "live", "nav", "text", "clipset", "files", "relay", "shot", "cliphist", "recent", "audio", "record", "qa", "refresh", "fsops", "thumbs", "share", "snap"}
	}
	return []string{"screen", "pointer", "keys", "power", "media", "files", "clipboard", "procs", "run", "tablet", "ink",
		"shot", "snip", "cliphist", "climg", "select", "audio", "record", "qa", "refresh", "fsops", "thumbs", "pathqa", "share", "h264", "laser", "present", "trust", "hist", "snap", "tabinfo", "canvas", "sched", "allmon", "area", "fps60", "mic"}
}

// The stand-in "draws" pen strokes onto its test picture.
func penAvailable() bool { return true }
func penInject(kind int, p penPoint, eraser, barrel bool) bool {
	fake.Lock()
	fake.x, fake.y = p.x, p.y
	if kind == penDown || kind == penMove {
		fake.ink = append(fake.ink, [3]int{p.x, p.y, 2 + int(p.pressure*10)})
		if len(fake.ink) > 6000 {
			fake.ink = fake.ink[len(fake.ink)-6000:]
		}
	}
	fake.Unlock()
	return true
}
func keyHold(key string, down bool) bool { log.Printf("hold %s %v", key, down); return true }
func gesture(m M) {
	strokes, _ := m["strokes"].([]any)
	for _, st := range strokes {
		sm, _ := st.(map[string]any)
		pts, _ := sm["pts"].([]any)
		log.Printf("gesture stroke: %d points, %v ms", len(pts), sm["dur"])
		if len(pts) > 0 {
			if p, ok := pts[len(pts)-1].([]any); ok && len(p) == 2 {
				d := displays()[0]
				x, _ := p[0].(float64)
				y, _ := p[1].(float64)
				fake.Lock()
				fake.clicks = append(fake.clicks, image.Pt(int(x*float64(d.W)), int(y*float64(d.H))))
				fake.Unlock()
			}
		}
	}
}

func gestureLive(m M) {
	x, _ := m["x"].(float64)
	y, _ := m["y"].(float64)
	a, _ := m["a"].(string)
	if a != "move" {
		log.Printf("live %s %.2f %.2f", a, x, y)
	}
	if a == "up" {
		d := displays()[0]
		fake.Lock()
		fake.clicks = append(fake.clicks, image.Pt(int(x*float64(d.W)), int(y*float64(d.H))))
		fake.Unlock()
	}
}

// tapLabel pretends the tapped spot had a name, like the real phone reports.
var fakeLabels = []string{"Messages", "7", "4", "2", "Settings"}
var fakeLabelN int

func tapLabel(m M) string {
	if a, _ := m["a"].(string); a != "up" || !fakePhone {
		return ""
	}
	fakeLabelN++
	return fakeLabels[fakeLabelN%len(fakeLabels)]
}

func platformInit() { fake.x, fake.y = 640, 360 }

func dataDir() string {
	d := os.Getenv("PCR_DATA")
	if d == "" {
		d = filepath.Join(os.TempDir(), "pcremote-dev")
	}
	os.MkdirAll(d, 0o755)
	return d
}

func displays() []displayInfo {
	if fakePhone {
		return []displayInfo{{Index: 0, W: 1080, H: 2340}}
	}
	if os.Getenv("PCR_DISPLAYS") == "2" { // test stand-in with two monitors side by side
		return []displayInfo{{Index: 0, W: 1920, H: 1080}, {Index: 1, X: 1920, W: 1920, H: 1080}}
	}
	return []displayInfo{{Index: 0, W: 1920, H: 1080}}
}

func capture(display int) (*image.RGBA, error) {
	ds := displays()
	if display < 0 || display >= len(ds) {
		display = 0
	}
	W, H, ox := ds[display].W, ds[display].H, ds[display].X
	img := image.NewRGBA(image.Rect(0, 0, W, H))
	t := int(time.Now().UnixMilli() / 100)
	for y := 0; y < H; y++ {
		for x := 0; x < W; x++ {
			i := img.PixOffset(x, y)
			img.Pix[i], img.Pix[i+1], img.Pix[i+2], img.Pix[i+3] = uint8(28+x*70/W), uint8(40+y*70/H), uint8(120+y*60/H), 255
		}
	}
	box := func(x0, y0, w, h int, c color.RGBA) {
		for y := max(y0, 0); y < y0+h && y < H; y++ {
			for x := max(x0, 0); x < x0+w && x < W; x++ {
				img.SetRGBA(x, y, c)
			}
		}
	}
	if fakePhone {
		box(0, 0, W, 90, color.RGBA{0, 0, 0, 70}) // status bar
		for r := 0; r < 5; r++ {                  // app icon grid
			for c := 0; c < 4; c++ {
				box(110+c*240, 420+r*300, 150, 150, color.RGBA{uint8(250 - r*30), uint8(170 + c*20), uint8(90 + r*30), 255})
			}
		}
		box(80, 2010, W-160, 190, color.RGBA{255, 255, 255, 60}) // dock
		box(380, 2290, 320, 12, color.RGBA{255, 255, 255, 220})  // gesture bar
		box(420+(t%30)*6, 200, 60, 60, color.RGBA{255, 255, 255, 230})
	} else {
		box(0, H-40, W, 40, color.RGBA{24, 28, 40, 255})        // "taskbar"
		box(200, 150, 900, 560, color.RGBA{245, 246, 248, 255}) // "window"
		box(200, 150, 900, 44, color.RGBA{52, 96, 220, 255})    // title bar
		if display == 1 {                                       // "Illustrator" on the second monitor: a white artboard
			box(0, 0, W, H-40, color.RGBA{50, 50, 54, 255})
			box(0, 0, W, 56, color.RGBA{38, 38, 40, 255})
			box(0, 56, 60, H-96, color.RGBA{44, 44, 47, 255})
			box(460, 160, 1000, 760, color.RGBA{255, 255, 255, 255})
		}
		box(1300+(t%40)*8, 300, 120, 120, color.RGBA{255, 170, 60, 255}) // moving block
	}
	fake.Lock()
	for _, p := range fake.clicks {
		box(p.X-ox-10, p.Y-10, 20, 20, color.RGBA{230, 50, 80, 255})
	}
	for _, p := range fake.ink {
		box(p[0]-ox-p[2]/2, p[1]-p[2]/2, p[2], p[2], color.RGBA{20, 20, 24, 255})
	}
	n := len(fake.typed)
	fake.Unlock()
	box(230, 230, n*14, 20, color.RGBA{30, 30, 30, 255}) // one bar per typed character
	return img, nil
}

func cursorPos() (int, int) { fake.Lock(); defer fake.Unlock(); return fake.x, fake.y }
func mouseMove(x, y int)    { fake.Lock(); fake.x, fake.y = x, y; fake.Unlock() }
func mouseButton(b string, down bool) {
	if down {
		fake.Lock()
		fake.clicks = append(fake.clicks, image.Pt(fake.x, fake.y))
		if len(fake.clicks) > 20 {
			fake.clicks = fake.clicks[1:]
		}
		fake.Unlock()
	}
	log.Printf("mouse %s down=%v", b, down)
}
func mouseWheel(dy, dx int) { log.Printf("wheel %d %d", dy, dx) }
func tapKey(key string, mods []string) {
	log.Printf("key %s %v", key, mods)
	if strings.EqualFold(key, "backspace") {
		fake.Lock()
		if r := []rune(fake.typed); len(r) > 0 {
			fake.typed = string(r[:len(r)-1])
		}
		fake.Unlock()
	}
}
func typeText(s string) { log.Printf("text %q", s); fake.Lock(); fake.typed += s; fake.Unlock() }
func power(a string) error {
	log.Printf("power %s", a)
	return nil
}
func clipGet() (string, error) { fake.Lock(); defer fake.Unlock(); return fake.clip, nil }
func clipSet(t string) error {
	fake.Lock()
	fake.clip, fakeClipPNG = t, nil
	fakeClipSeq++
	fake.Unlock()
	return nil
}

func listProcs() ([]procInfo, error) {
	return []procInfo{{Name: "chrome.exe", PID: 4321, MemKB: 912000, Count: 14}, {Name: "Photoshop.exe", PID: 987, MemKB: 640000, Count: 1},
		{Name: "explorer.exe", PID: 222, MemKB: 120000, Count: 1}, {Name: "notepad.exe", PID: 5550, MemKB: 14000, Count: 2}}, nil
}
func killProc(pid int, name string) error { log.Printf("kill %d %s", pid, name); return nil }

func runCommand(command, cwd string) (string, int, error) {
	if strings.TrimSpace(command) == "" {
		return "", 0, errors.New("empty command")
	}
	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()
	cmd := exec.CommandContext(ctx, "sh", "-c", command)
	cmd.Dir = cwd
	out, err := cmd.CombinedOutput()
	code := 0
	var ee *exec.ExitError
	if errors.As(err, &ee) {
		code = ee.ExitCode()
	}
	return string(out), code, nil
}

func getSysInfo() sysInfo {
	host, _ := os.Hostname()
	osName := "Windows 11 Pro 24H2"
	if fakePhone {
		osName = "Android 14"
	}
	return sysInfo{Host: host, User: os.Getenv("USER"), OS: osName, UptimeS: uptimeSeconds(), CPU: 23,
		MemTotal: 16 << 30, MemUsed: 9 << 30, Battery: 78, Charging: true, Displays: displays()}
}

var started = time.Now()

func uptimeSeconds() int64 { return int64(time.Since(started).Seconds()) + 60 }

func isHidden(name string, fi os.FileInfo) bool { return strings.HasPrefix(name, ".") }
func fileRoots() []fileEntry {
	home, _ := os.UserHomeDir()
	return []fileEntry{{Name: "Home", Path: home, Dir: true, Kind: "folder"}, {Name: "/", Path: "/", Dir: true, Kind: "drive"}}
}

func autostartEnabled() bool            { return false }
func setAutostart(on bool) error        { return nil }
func ensureInstalled(dashPort int) bool { return false }
func openBrowser(url string)            { log.Printf("open %s", url) }
func killOrphans()                      {}
func childAttrs(cmd *exec.Cmd)          {}
func runTray(onOpen, onQuit func())     { select {} }

/* ── stand-ins for screenshots, clipboard history and Explorer selection ── */

var fakeClipSeq uint32
var fakeClipPNG []byte

func captureArea(r image.Rectangle) (*image.RGBA, error) {
	out := image.NewRGBA(image.Rect(0, 0, r.Dx(), r.Dy()))
	for i, d := range displays() { // each monitor's picture where it overlaps the area
		dr := image.Rect(d.X, d.Y, d.X+d.W, d.Y+d.H).Intersect(r)
		if dr.Empty() {
			continue
		}
		img, err := capture(i)
		if err != nil {
			return nil, err
		}
		draw.Draw(out, dr.Sub(r.Min), img, dr.Min.Sub(image.Pt(d.X, d.Y)), draw.Src)
	}
	return out, nil
}
func clipSeq() uint32 { fake.Lock(); defer fake.Unlock(); return fakeClipSeq }
func clipRead() clipContent {
	fake.Lock()
	defer fake.Unlock()
	if len(fakeClipPNG) > 0 {
		return clipContent{kind: "image", png: fakeClipPNG}
	}
	if fake.clip != "" {
		return clipContent{kind: "text", text: fake.clip}
	}
	return clipContent{kind: "other"}
}
func clipSetImage(p []byte) error {
	fake.Lock()
	fakeClipPNG, fake.clip = p, ""
	fakeClipSeq++
	fake.Unlock()
	return nil
}

// The stand-in pretends a folder and a picture are selected in Explorer.
func explorerSelection() ([]string, error) {
	dir := filepath.Join(dataDir(), "selected-demo")
	os.MkdirAll(filepath.Join(dir, "Project", "assets"), 0o755)
	os.WriteFile(filepath.Join(dir, "Project", "brief.txt"), []byte("demo brief\n"), 0o644)
	os.WriteFile(filepath.Join(dir, "Project", "assets", "logo.svg"), []byte("<svg xmlns='http://www.w3.org/2000/svg'/>"), 0o644)
	os.WriteFile(filepath.Join(dir, "poster.png"), bytes.Repeat([]byte{7}, 300000), 0o644)
	return []string{filepath.Join(dir, "Project"), filepath.Join(dir, "poster.png")}, nil
}

/* ── recorder (needs ffmpeg on this system; for tests only) ── */

const ffmpegBinaryName = "ffmpeg"

func grabArgs(x, y, w, h int) []string { return grabArgsFor(x, y, w, h, true, 30) }
func grabArgsFor(x, y, w, h int, mouse bool, fps int) []string {
	return []string{"-re", "-f", "lavfi", "-i", fmt.Sprintf("testsrc2=size=%dx%d:rate=%d", w, h, fps)}
}
func ffmpegPrepare(string) {}

// recentMedia (stand-in phone): a few files, like a phone's newest photos.
func recentMedia() ([]M, error) {
	paths, _ := explorerSelection()
	var out []M
	filepath.Walk(filepath.Dir(paths[0]), func(p string, fi os.FileInfo, err error) error {
		if err == nil && !fi.IsDir() {
			out = append(out, M{"path": p, "name": fi.Name(), "size": fi.Size(), "mtime": fi.ModTime().UnixMilli(), "kind": "image"})
		}
		return nil
	})
	return out, nil
}

/* ── quick-action stand-ins ── */

func browserProfiles() []M {
	return []M{{"browser": "chrome", "browserName": "Chrome", "dir": "Default", "name": "Rakib (Personal)", "account": "rakib@example.com", "last": true},
		{"browser": "chrome", "browserName": "Chrome", "dir": "Profile 1", "name": "Studio Work", "account": "studio@example.com"},
		{"browser": "edge", "browserName": "Edge", "dir": "Default", "name": "Edge"}}
}
func installedApps() ([]M, error) {
	return []M{{"name": "Adobe Illustrator 2025", "app": "Adobe.Illustrator"}, {"name": "Claude", "app": "Claude_pzs8sxrjxfjjc!Claude"},
		{"name": "Google Chrome", "app": "Chrome"}, {"name": "Notepad", "app": "Microsoft.WindowsNotepad!App"}, {"name": "Figma", "app": "com.figma.Desktop"},
		{"name": "Photoshop", "app": "Adobe.Photoshop"}, {"name": "Spotify", "app": "SpotifyAB.SpotifyMusic!Spotify"}}, nil
}
func appIcon(app string) string {
	var h uint32 = 2166136261
	for _, c := range app {
		h = (h ^ uint32(c)) * 16777619
	}
	img := image.NewRGBA(image.Rect(0, 0, 64, 64))
	col := color.RGBA{uint8(h), uint8(h >> 8), uint8(h >> 16), 255}
	for y := 6; y < 58; y++ {
		for x := 6; x < 58; x++ {
			img.SetRGBA(x, y, col)
		}
	}
	var buf bytes.Buffer
	png.Encode(&buf, img)
	return "data:image/png;base64," + base64.StdEncoding.EncodeToString(buf.Bytes())
}
func runQuickAction(m M) error { log.Printf("quick action %v", m); return nil }
func detectForeground() (M, error) {
	return M{"kind": "url", "url": "https://claude.ai/new", "browser": "chrome", "profile": "Profile 1", "name": "Claude", "title": "Claude - Studio Work - Google Chrome"}, nil
}
func refreshFront() { log.Printf("refresh") }

/* ── file stand-ins ── */

const recycles = false

func trashPath(p string) error {
	d := filepath.Join(dataDir(), "trash")
	os.MkdirAll(d, 0o755)
	return os.Rename(p, filepath.Join(d, filepath.Base(p)+"-"+randHex(3)))
}
func knownDir(name string) string {
	d := filepath.Join(dataDir(), "known", name)
	os.MkdirAll(d, 0o755)
	return d
}
func platformThumb(path string, size int) image.Image { return nil }

// foregroundInfo (stand-in): the window in front is on the first monitor.
func foregroundInfo() (display int, app, title string, win []float64) {
	return len(displays()) - 1, "illustrator.exe", "Untitled-1 @ 66% (RGB/Preview)", []float64{0.2, 0.1, 0.6, 0.78}
}
