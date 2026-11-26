//go:build windows

package main

import (
	"path/filepath"
	"strings"
	"unsafe"

	"golang.org/x/sys/windows"
)

var pGetWindowRect = user32.NewProc("GetWindowRect")

// foregroundInfo tells which monitor the window in front is on, and which program it is,
// so the drawing tablet can follow Illustrator to whichever monitor it is on.
func foregroundInfo() (display int, app, title string) {
	hw, _, _ := pGetForegroundWindow.Call()
	if hw == 0 {
		return -1, "", ""
	}
	switch foregroundClass() {
	case "", "Progman", "WorkerW", "Shell_TrayWnd":
		return -1, "", ""
	}
	var r struct{ L, T, R, B int32 }
	pGetWindowRect.Call(hw, uintptr(unsafe.Pointer(&r)))
	cx, cy := int(r.L+r.R)/2, int(r.T+r.B)/2
	display = -1
	best := -1
	for i, d := range displays() {
		// the monitor holding the window's centre; otherwise the one it overlaps most
		if cx >= d.X && cx < d.X+d.W && cy >= d.Y && cy < d.Y+d.H {
			display = i
			break
		}
		ow := min(int(r.R), d.X+d.W) - max(int(r.L), d.X)
		oh := min(int(r.B), d.Y+d.H) - max(int(r.T), d.Y)
		if ow > 0 && oh > 0 && ow*oh > best {
			best, display = ow*oh, i
		}
	}
	var pid uint32
	pGetWindowThreadProcessId.Call(hw, uintptr(unsafe.Pointer(&pid)))
	if exe, h := processPath(pid); exe != "" {
		app = strings.ToLower(filepath.Base(exe))
		windows.CloseHandle(h)
	}
	return display, app, windowText(hw)
}
