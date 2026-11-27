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
func foregroundInfo() (display int, app, title string, win []float64) {
	hw, _, _ := pGetForegroundWindow.Call()
	if hw == 0 {
		return -1, "", "", nil
	}
	switch foregroundClass() {
	case "", "Progman", "WorkerW", "Shell_TrayWnd":
		return -1, "", "", nil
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
	if display >= 0 { // the window as a part of its monitor (0..1), for "show only this window"
		d := displays()[display]
		x0, y0 := max(int(r.L), d.X), max(int(r.T), d.Y)
		x1, y1 := min(int(r.R), d.X+d.W), min(int(r.B), d.Y+d.H)
		if x1-x0 > 50 && y1-y0 > 50 {
			win = []float64{float64(x0-d.X) / float64(d.W), float64(y0-d.Y) / float64(d.H), float64(x1-x0) / float64(d.W), float64(y1-y0) / float64(d.H)}
		}
	}
	return display, app, windowText(hw), win
}
