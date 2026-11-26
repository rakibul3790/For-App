//go:build windows

package main

import (
	"bytes"
	"encoding/binary"
	"errors"
	"image"
	"image/color"
	"image/png"
	"strings"
	"time"
	"unsafe"

	"github.com/kbinani/screenshot"
	"golang.org/x/sys/windows"
)

var (
	shell32                                  = windows.NewLazySystemDLL("shell32.dll")
	pDragQueryFileW                          = shell32.NewProc("DragQueryFileW")
	pGetClipboardSequenceNumber              = user32.NewProc("GetClipboardSequenceNumber")
	pIsClipboardFormatAvailable              = user32.NewProc("IsClipboardFormatAvailable")
	pRegisterClipboardFormatW                = user32.NewProc("RegisterClipboardFormatW")
	pGetForegroundWindow                     = user32.NewProc("GetForegroundWindow")
	pGetClassNameW                           = user32.NewProc("GetClassNameW")
	pGlobalSize                              = kernel32.NewProc("GlobalSize")
	cfPNG, cfExclude, cfIgnore, cfCanHistory uintptr
)

const (
	cfUnicodeText = 13
	cfDIB         = 8
	cfDIBV5       = 17
	cfHDROP       = 15
)

func init() {
	reg := func(name string) uintptr {
		p, _ := windows.UTF16PtrFromString(name)
		r, _, _ := pRegisterClipboardFormatW.Call(uintptr(unsafe.Pointer(p)))
		return r
	}
	cfPNG = reg("PNG")
	cfExclude = reg("ExcludeClipboardContentFromMonitorProcessing")
	cfIgnore = reg("Clipboard Viewer Ignore")
	cfCanHistory = reg("CanIncludeInClipboardHistory")
}

func captureArea(r image.Rectangle) (*image.RGBA, error) { return screenshot.CaptureRect(r) }

func clipSeq() uint32 {
	r, _, _ := pGetClipboardSequenceNumber.Call()
	return uint32(r)
}

func hasFormat(f uintptr) bool {
	if f == 0 {
		return false
	}
	r, _, _ := pIsClipboardFormatAvailable.Call(f)
	return r != 0
}

// globalBytes copies the memory behind a clipboard handle. The clipboard must be open.
func globalBytes(h uintptr) []byte {
	if h == 0 {
		return nil
	}
	n, _, _ := pGlobalSize.Call(h)
	p, _, _ := pGlobalLock.Call(h)
	if p == 0 || n == 0 {
		return nil
	}
	defer pGlobalUnlock.Call(h)
	return append([]byte(nil), unsafe.Slice((*byte)(unsafe.Pointer(p)), int(n))...)
}

func clipRead() clipContent {
	if err := openClipboard(); err != nil {
		return clipContent{kind: "other"}
	}
	defer pCloseClipboard.Call()
	if hasFormat(cfExclude) || hasFormat(cfIgnore) {
		return clipContent{kind: "private"}
	}
	if hasFormat(cfCanHistory) {
		if b := globalBytes(func() uintptr { h, _, _ := pGetClipboardData.Call(cfCanHistory); return h }()); len(b) >= 4 && binary.LittleEndian.Uint32(b) == 0 {
			return clipContent{kind: "private"}
		}
	}
	if hasFormat(cfHDROP) {
		return clipContent{kind: "files"}
	}
	if hasFormat(cfPNG) {
		h, _, _ := pGetClipboardData.Call(cfPNG)
		if b := globalBytes(h); len(b) > 8 && bytes.HasPrefix(b, []byte("\x89PNG")) {
			return clipContent{kind: "image", png: b}
		}
	}
	for _, f := range []uintptr{cfDIBV5, cfDIB} {
		if !hasFormat(f) {
			continue
		}
		h, _, _ := pGetClipboardData.Call(f)
		if img, err := dibToImage(globalBytes(h)); err == nil {
			var buf bytes.Buffer
			if (&png.Encoder{CompressionLevel: png.BestSpeed}).Encode(&buf, img) == nil {
				return clipContent{kind: "image", png: buf.Bytes()}
			}
		}
	}
	if hasFormat(cfUnicodeText) {
		h, _, _ := pGetClipboardData.Call(cfUnicodeText)
		if b := globalBytes(h); len(b) >= 2 {
			u := unsafe.Slice((*uint16)(unsafe.Pointer(&b[0])), len(b)/2)
			if t := windows.UTF16ToString(u); strings.TrimSpace(t) != "" {
				return clipContent{kind: "text", text: t}
			}
		}
	}
	return clipContent{kind: "other"}
}

// dibToImage reads a device-independent bitmap (what most programs put on the clipboard).
func dibToImage(b []byte) (image.Image, error) {
	if len(b) < 40 {
		return nil, errors.New("short dib")
	}
	le := binary.LittleEndian
	hsize := int(le.Uint32(b[0:]))
	w := int(int32(le.Uint32(b[4:])))
	h := int(int32(le.Uint32(b[8:])))
	bpp := int(le.Uint16(b[14:]))
	comp := le.Uint32(b[16:])
	clrUsed := int(le.Uint32(b[32:]))
	if w <= 0 || h == 0 || w > 30000 || (bpp != 24 && bpp != 32) || (comp != 0 && comp != 3 && comp != 6) {
		return nil, errors.New("unsupported dib")
	}
	topDown := h < 0
	if topDown {
		h = -h
	}
	off := hsize + clrUsed*4
	if comp == 3 && hsize == 40 {
		off += 12
	}
	stride := ((w*bpp + 31) / 32) * 4
	if off+stride*h > len(b) {
		return nil, errors.New("truncated dib")
	}
	img := image.NewNRGBA(image.Rect(0, 0, w, h))
	anyAlpha := false
	for y := 0; y < h; y++ {
		sy := y
		if !topDown {
			sy = h - 1 - y
		}
		row := b[off+sy*stride:]
		for x := 0; x < w; x++ {
			var c color.NRGBA
			if bpp == 32 {
				p := row[x*4:]
				c = color.NRGBA{p[2], p[1], p[0], p[3]}
				if p[3] != 0 {
					anyAlpha = true
				}
			} else {
				p := row[x*3:]
				c = color.NRGBA{p[2], p[1], p[0], 255}
			}
			img.SetNRGBA(x, y, c)
		}
	}
	if bpp == 32 && !anyAlpha { // many programs leave alpha at 0: treat as opaque
		for i := 3; i < len(img.Pix); i += 4 {
			img.Pix[i] = 255
		}
	}
	return img, nil
}

func setGlobal(format uintptr, data []byte) bool {
	h, _, _ := pGlobalAlloc.Call(0x0002, uintptr(len(data)))
	if h == 0 {
		return false
	}
	p, _, _ := pGlobalLock.Call(h)
	if p == 0 {
		return false
	}
	copy(unsafe.Slice((*byte)(unsafe.Pointer(p)), len(data)), data)
	pGlobalUnlock.Call(h)
	r, _, _ := pSetClipboardData.Call(format, h)
	return r != 0
}

// clipSetImage puts a picture on the clipboard as a bitmap (for every program) and as PNG.
func clipSetImage(pngData []byte) error {
	img, err := png.Decode(bytes.NewReader(pngData))
	if err != nil {
		return err
	}
	bnd := img.Bounds()
	w, h := bnd.Dx(), bnd.Dy()
	dib := make([]byte, 40+w*h*4)
	le := binary.LittleEndian
	le.PutUint32(dib[0:], 40)
	le.PutUint32(dib[4:], uint32(w))
	le.PutUint32(dib[8:], uint32(h)) // bottom-up
	le.PutUint16(dib[12:], 1)
	le.PutUint16(dib[14:], 32)
	le.PutUint32(dib[20:], uint32(w*h*4))
	for y := 0; y < h; y++ {
		row := dib[40+(h-1-y)*w*4:]
		for x := 0; x < w; x++ {
			c := color.NRGBAModel.Convert(img.At(bnd.Min.X+x, bnd.Min.Y+y)).(color.NRGBA)
			row[x*4], row[x*4+1], row[x*4+2], row[x*4+3] = c.B, c.G, c.R, c.A
		}
	}
	if err := openClipboard(); err != nil {
		return err
	}
	defer pCloseClipboard.Call()
	pEmptyClipboard.Call()
	ok := setGlobal(cfDIB, dib)
	if cfPNG != 0 {
		setGlobal(cfPNG, pngData)
	}
	if !ok {
		return errors.New("could not set clipboard")
	}
	return nil
}

func clipFiles() []string {
	if openClipboard() != nil {
		return nil
	}
	defer pCloseClipboard.Call()
	h, _, _ := pGetClipboardData.Call(cfHDROP)
	if h == 0 {
		return nil
	}
	p, _, _ := pGlobalLock.Call(h)
	if p == 0 {
		return nil
	}
	defer pGlobalUnlock.Call(h)
	n, _, _ := pDragQueryFileW.Call(p, 0xFFFFFFFF, 0, 0)
	var out []string
	for i := uintptr(0); i < n; i++ {
		l, _, _ := pDragQueryFileW.Call(p, i, 0, 0)
		buf := make([]uint16, l+1)
		pDragQueryFileW.Call(p, i, uintptr(unsafe.Pointer(&buf[0])), l+1)
		out = append(out, windows.UTF16ToString(buf))
	}
	return out
}

func foregroundClass() string {
	hw, _, _ := pGetForegroundWindow.Call()
	if hw == 0 {
		return ""
	}
	buf := make([]uint16, 256)
	pGetClassNameW.Call(hw, uintptr(unsafe.Pointer(&buf[0])), 256)
	return windows.UTF16ToString(buf)
}

// explorerSelection returns what is selected in the File Explorer window (or on the
// desktop) in front: it is copied with Ctrl+C and the clipboard is put back afterwards.
func explorerSelection() ([]string, error) {
	switch foregroundClass() {
	case "CabinetWClass", "ExploreWClass", "Progman", "WorkerW":
	default:
		return nil, errors.New("explorer is not in front")
	}
	before := clipSeq()
	inputMu.Lock()
	tapKey("c", []string{"ctrl"})
	inputMu.Unlock()
	var files []string
	for i := 0; i < 15; i++ {
		time.Sleep(100 * time.Millisecond)
		if clipSeq() != before {
			time.Sleep(80 * time.Millisecond)
			files = clipFiles()
			break
		}
	}
	// put back what was on the clipboard before (the newest remembered copy)
	if items := func() []clipItem { hist.Lock(); defer hist.Unlock(); return append([]clipItem(nil), hist.items...) }(); len(items) > 0 {
		histUse(items[0].ID)
	}
	if len(files) == 0 {
		return nil, errors.New("nothing selected")
	}
	return files, nil
}
