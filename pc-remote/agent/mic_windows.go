//go:build windows

package main

import (
	"errors"
	"math"
	"runtime"
	"strings"
	"time"
	"unsafe"

	"github.com/go-ole/go-ole"
	"github.com/moutend/go-wca/pkg/wca"
)

// micOpen finds the virtual cable and starts playing the phone's microphone into it.
func micOpen(ms *micStream) (string, int, error) {
	type opened struct {
		name string
		rate int
		err  error
	}
	ready := make(chan opened, 1)
	go func() {
		runtime.LockOSThread()
		defer runtime.UnlockOSThread()
		fail := func(e error) { ready <- opened{err: e} }
		if e := ole.CoInitializeEx(0, ole.COINIT_APARTMENTTHREADED); e != nil {
			if oe, ok := e.(*ole.OleError); !ok || oe.Code() != 1 {
				fail(e)
				return
			}
		}
		defer ole.CoUninitialize()
		var enum *wca.IMMDeviceEnumerator
		if e := wca.CoCreateInstance(wca.CLSID_MMDeviceEnumerator, 0, wca.CLSCTX_ALL, wca.IID_IMMDeviceEnumerator, &enum); e != nil {
			fail(e)
			return
		}
		defer enum.Release()
		var coll *wca.IMMDeviceCollection
		if e := enum.EnumAudioEndpoints(wca.ERender, wca.DEVICE_STATE_ACTIVE, &coll); e != nil {
			fail(e)
			return
		}
		defer coll.Release()
		var count uint32
		coll.GetCount(&count)
		var dev *wca.IMMDevice
		name := ""
		for i := uint32(0); i < count && dev == nil; i++ {
			var d *wca.IMMDevice
			if coll.Item(i, &d) != nil {
				continue
			}
			var ps *wca.IPropertyStore
			if d.OpenPropertyStore(wca.STGM_READ, &ps) == nil {
				var pv wca.PROPVARIANT
				if ps.GetValue(&wca.PKEY_Device_FriendlyName, &pv) == nil {
					n := pv.String()
					l := strings.ToLower(n)
					if strings.Contains(l, "cable input") || strings.Contains(l, "vb-audio virtual") || strings.Contains(l, "voicemeeter input") {
						dev, name = d, n
					}
				}
				ps.Release()
			}
			if dev == nil {
				d.Release()
			}
		}
		if dev == nil {
			fail(errNoCable)
			return
		}
		defer dev.Release()
		var ac *wca.IAudioClient
		if e := dev.Activate(wca.IID_IAudioClient, wca.CLSCTX_ALL, nil, &ac); e != nil {
			fail(e)
			return
		}
		defer ac.Release()
		var wfx *wca.WAVEFORMATEX
		if e := ac.GetMixFormat(&wfx); e != nil {
			fail(e)
			return
		}
		defer ole.CoTaskMemFree(uintptr(unsafe.Pointer(wfx)))
		rate, ch, bits := int(wfx.NSamplesPerSec), int(wfx.NChannels), int(wfx.WBitsPerSample)
		isFloat := bits == 32 && (wfx.WFormatTag == 3 || wfx.WFormatTag == 0xFFFE)
		if ch < 1 || (bits != 16 && !isFloat) {
			fail(errors.New("unsupported sound format on the cable"))
			return
		}
		if e := ac.Initialize(wca.AUDCLNT_SHAREMODE_SHARED, 0, 100*10000, 0, wfx, nil); e != nil {
			fail(e)
			return
		}
		var bufFrames uint32
		ac.GetBufferSize(&bufFrames)
		var rc *wca.IAudioRenderClient
		if e := ac.GetService(wca.IID_IAudioRenderClient, &rc); e != nil {
			fail(e)
			return
		}
		defer rc.Release()
		if e := ac.Start(); e != nil {
			fail(e)
			return
		}
		defer ac.Stop()
		ms.out = rate
		ready <- opened{name: name, rate: rate}
		block := int(wfx.NBlockAlign)
		for {
			select {
			case <-ms.stop:
				return
			case <-time.After(10 * time.Millisecond):
			}
			var pad uint32
			if ac.GetCurrentPadding(&pad) != nil {
				return
			}
			free := int(bufFrames - pad)
			if free <= 0 {
				continue
			}
			var data *byte
			if rc.GetBuffer(uint32(free), &data) != nil || data == nil {
				continue
			}
			samples := ms.take(free)
			raw := unsafe.Slice(data, free*block)
			for f, v := range samples {
				for c := 0; c < ch; c++ {
					off := f*block + c*bits/8
					if isFloat {
						u := math.Float32bits(v)
						raw[off], raw[off+1], raw[off+2], raw[off+3] = byte(u), byte(u>>8), byte(u>>16), byte(u>>24)
					} else {
						x := int16(max(-1, min(1, v)) * 32767)
						raw[off], raw[off+1] = byte(x), byte(uint16(x)>>8)
					}
				}
			}
			rc.ReleaseBuffer(uint32(free), 0)
		}
	}()
	select {
	case o := <-ready:
		return o.name, o.rate, o.err
	case <-time.After(5 * time.Second):
		return "", 0, errors.New("the sound system did not answer")
	}
}
