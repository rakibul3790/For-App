//go:build windows

package main

import (
	"math"
	"runtime"
	"sync"
	"time"
	"unsafe"

	"golang.org/x/sys/windows"
)

// The laser pointer of the presentation remote: a glowing red dot in a small
// always-on-top window that lets clicks through. It hides itself after a few
// seconds without movement.

var (
	pRegisterClassExW    = user32.NewProc("RegisterClassExW")
	pCreateWindowExW     = user32.NewProc("CreateWindowExW")
	pDefWindowProcW      = user32.NewProc("DefWindowProcW")
	pGetMessageW         = user32.NewProc("GetMessageW")
	pTranslateMessage    = user32.NewProc("TranslateMessage")
	pDispatchMessageW    = user32.NewProc("DispatchMessageW")
	pSetWindowPos        = user32.NewProc("SetWindowPos")
	pShowWindowAsync     = user32.NewProc("ShowWindowAsync")
	pUpdateLayeredWindow = user32.NewProc("UpdateLayeredWindow")
	pCreateCompatibleDC  = gdi32.NewProc("CreateCompatibleDC")
	pCreateDIBSection    = gdi32.NewProc("CreateDIBSection")
	pSelectObject        = gdi32.NewProc("SelectObject")
	pGetModuleHandleW    = kernel32.NewProc("GetModuleHandleW")
)

const laserSize = 48

type wndClassEx struct {
	Size       uint32
	Style      uint32
	WndProc    uintptr
	ClsExtra   int32
	WndExtra   int32
	Instance   uintptr
	Icon       uintptr
	Cursor     uintptr
	Background uintptr
	MenuName   *uint16
	ClassName  *uint16
	IconSm     uintptr
}

type bitmapInfoHeader struct {
	Size          uint32
	Width, Height int32
	Planes        uint16
	BitCount      uint16
	Compression   uint32
	SizeImage     uint32
	XPels, YPels  int32
	ClrUsed       uint32
	ClrImportant  uint32
}

type winMsg struct {
	Hwnd    uintptr
	Message uint32
	WParam  uintptr
	LParam  uintptr
	Time    uint32
	Pt      struct{ X, Y int32 }
}

var laser struct {
	sync.Mutex
	hwnd    uintptr
	ready   chan struct{}
	visible bool
	last    time.Time
	x, y    int
}

func laserWindow() uintptr {
	laser.Lock()
	if laser.ready == nil {
		laser.ready = make(chan struct{})
		go laserThread()
	}
	ch := laser.ready
	laser.Unlock()
	select {
	case <-ch:
	case <-time.After(3 * time.Second):
		return 0
	}
	laser.Lock()
	defer laser.Unlock()
	return laser.hwnd
}

func laserThread() {
	runtime.LockOSThread()
	inst, _, _ := pGetModuleHandleW.Call(0)
	cls, _ := windows.UTF16PtrFromString("PCRemoteLaser")
	wc := wndClassEx{WndProc: windows.NewCallback(func(h, m, w, l uintptr) uintptr {
		r, _, _ := pDefWindowProcW.Call(h, m, w, l)
		return r
	}), Instance: inst, ClassName: cls}
	wc.Size = uint32(unsafe.Sizeof(wc))
	pRegisterClassExW.Call(uintptr(unsafe.Pointer(&wc)))
	const exStyle = 0x00080000 | 0x00000020 | 0x00000008 | 0x00000080 | 0x08000000                                       // layered, transparent, topmost, tool window, no activate
	hwnd, _, _ := pCreateWindowExW.Call(exStyle, uintptr(unsafe.Pointer(cls)), uintptr(unsafe.Pointer(cls)), 0x80000000, // popup
		0, 0, laserSize, laserSize, 0, 0, inst, 0)
	if hwnd != 0 {
		paintLaser(hwnd)
	}
	laser.Lock()
	laser.hwnd = hwnd
	close(laser.ready)
	laser.Unlock()
	go func() { // hide after a pause
		for range time.Tick(500 * time.Millisecond) {
			laser.Lock()
			if laser.visible && time.Since(laser.last) > 4*time.Second {
				laser.visible = false
				pShowWindowAsync.Call(laser.hwnd, 0)
			}
			laser.Unlock()
		}
	}()
	var msg winMsg
	for {
		r, _, _ := pGetMessageW.Call(uintptr(unsafe.Pointer(&msg)), 0, 0, 0)
		if int32(r) <= 0 {
			return
		}
		pTranslateMessage.Call(uintptr(unsafe.Pointer(&msg)))
		pDispatchMessageW.Call(uintptr(unsafe.Pointer(&msg)))
	}
}

// paintLaser draws the dot once (premultiplied alpha) into the layered window.
func paintLaser(hwnd uintptr) {
	screenDC, _, _ := pGetDC.Call(0)
	defer pReleaseDC.Call(0, screenDC)
	memDC, _, _ := pCreateCompatibleDC.Call(screenDC)
	bi := bitmapInfoHeader{Width: laserSize, Height: -laserSize, Planes: 1, BitCount: 32}
	bi.Size = uint32(unsafe.Sizeof(bi))
	var bits unsafe.Pointer
	bmp, _, _ := pCreateDIBSection.Call(memDC, uintptr(unsafe.Pointer(&bi)), 0, uintptr(unsafe.Pointer(&bits)), 0, 0)
	if bmp == 0 || bits == nil {
		return
	}
	pSelectObject.Call(memDC, bmp)
	px := unsafe.Slice((*uint32)(bits), laserSize*laserSize)
	c := float64(laserSize) / 2
	for y := 0; y < laserSize; y++ {
		for x := 0; x < laserSize; x++ {
			d := math.Hypot(float64(x)+0.5-c, float64(y)+0.5-c)
			var a, r, g, b float64
			switch {
			case d <= 6: // bright core
				a, r, g, b = 1, 1, 0.82, 0.82
			case d <= 9:
				t := (d - 6) / 3
				a, r, g, b = 1, 1, 0.82*(1-t)+0.16*t, 0.82*(1-t)+0.16*t
			default: // soft red glow
				a = math.Max(0, 1-(d-9)/(c-9))
				a = a * a * 0.55
				r, g, b = 1, 0.12, 0.12
			}
			A := uint32(a * 255)
			px[y*laserSize+x] = A<<24 | uint32(r*a*255)<<16 | uint32(g*a*255)<<8 | uint32(b*a*255)
		}
	}
	size := struct{ W, H int32 }{laserSize, laserSize}
	src := struct{ X, Y int32 }{}
	blend := uint32(0x01FF0000) // AC_SRC_OVER, 0, alpha 255, AC_SRC_ALPHA
	pUpdateLayeredWindow.Call(hwnd, screenDC, 0, uintptr(unsafe.Pointer(&size)), memDC, uintptr(unsafe.Pointer(&src)), 0, uintptr(unsafe.Pointer(&blend)), 2)
}

func laserMove(x, y int) {
	h := laserWindow()
	if h == 0 {
		return
	}
	laser.Lock()
	laser.visible, laser.last, laser.x, laser.y = true, time.Now(), x, y
	laser.Unlock()
	const flags = 0x0001 | 0x0010 | 0x0040 | 0x4000 // no size, no activate, show, async
	hwndTopmost := ^uintptr(0)
	pSetWindowPos.Call(h, hwndTopmost, uintptr(int32(x-laserSize/2)), uintptr(int32(y-laserSize/2)), 0, 0, flags)
}

func laserOff() {
	laser.Lock()
	defer laser.Unlock()
	if laser.hwnd != 0 && laser.visible {
		laser.visible = false
		pShowWindowAsync.Call(laser.hwnd, 0)
	}
}

func laserState() (x, y int, visible bool) {
	laser.Lock()
	defer laser.Unlock()
	return laser.x, laser.y, laser.visible
}
