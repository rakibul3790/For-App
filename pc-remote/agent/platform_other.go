//go:build !windows

package main

import (
	"context"
	"errors"
	"image"
	"image/color"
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

func displays() []displayInfo { return []displayInfo{{Index: 0, W: 1920, H: 1080}} }

func capture(display int) (*image.RGBA, error) {
	img := image.NewRGBA(image.Rect(0, 0, 1920, 1080))
	t := int(time.Now().UnixMilli() / 100)
	for y := 0; y < 1080; y++ {
		for x := 0; x < 1920; x++ {
			i := img.PixOffset(x, y)
			img.Pix[i], img.Pix[i+1], img.Pix[i+2], img.Pix[i+3] = uint8(20+x*60/1920), uint8(60+y*80/1080), 130, 255
		}
	}
	box := func(x0, y0, w, h int, c color.RGBA) {
		for y := y0; y < y0+h && y < 1080; y++ {
			for x := x0; x < x0+w && x < 1920; x++ {
				if x >= 0 && y >= 0 {
					img.SetRGBA(x, y, c)
				}
			}
		}
	}
	box(0, 1040, 1920, 40, color.RGBA{24, 28, 40, 255})              // "taskbar"
	box(200, 150, 900, 560, color.RGBA{245, 246, 248, 255})          // "window"
	box(200, 150, 900, 44, color.RGBA{52, 96, 220, 255})             // title bar
	box(1300+(t%40)*8, 300, 120, 120, color.RGBA{255, 170, 60, 255}) // moving block
	fake.Lock()
	for _, p := range fake.clicks {
		box(p.X-8, p.Y-8, 16, 16, color.RGBA{230, 50, 80, 255})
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
func clipSet(t string) error   { fake.Lock(); fake.clip = t; fake.Unlock(); return nil }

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
	return sysInfo{Host: host, User: os.Getenv("USER"), OS: "Windows 11 Pro 24H2 (test)", UptimeS: uptimeSeconds(), CPU: 23,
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
