//go:build windows

package main

import (
	"errors"
	"math"
	"runtime"
	"sync"
	"time"
	"unsafe"

	"github.com/go-ole/go-ole"
	"github.com/moutend/go-wca/pkg/wca"
)

// captureAudio records what the default speakers play (WASAPI loopback) until stop is closed.
func captureAudio(stop chan struct{}, out audioSink, started chan error) (err error) {
	runtime.LockOSThread()
	defer runtime.UnlockOSThread()
	fail := func(e error) error { started <- e; return e }
	if e := ole.CoInitializeEx(0, ole.COINIT_APARTMENTTHREADED); e != nil {
		if oe, ok := e.(*ole.OleError); !ok || oe.Code() != 1 { // S_FALSE: already initialised
			return fail(e)
		}
	}
	defer ole.CoUninitialize()

	var enum *wca.IMMDeviceEnumerator
	if e := wca.CoCreateInstance(wca.CLSID_MMDeviceEnumerator, 0, wca.CLSCTX_ALL, wca.IID_IMMDeviceEnumerator, &enum); e != nil {
		return fail(e)
	}
	defer enum.Release()
	var dev *wca.IMMDevice
	if e := enum.GetDefaultAudioEndpoint(wca.ERender, wca.EConsole, &dev); e != nil {
		return fail(errors.New("no speakers found"))
	}
	defer dev.Release()
	var ac *wca.IAudioClient
	if e := dev.Activate(wca.IID_IAudioClient, wca.CLSCTX_ALL, nil, &ac); e != nil {
		return fail(e)
	}
	defer ac.Release()
	var wfx *wca.WAVEFORMATEX
	if e := ac.GetMixFormat(&wfx); e != nil {
		return fail(e)
	}
	defer ole.CoTaskMemFree(uintptr(unsafe.Pointer(wfx)))
	rate, ch, bits := int(wfx.NSamplesPerSec), int(wfx.NChannels), int(wfx.WBitsPerSample)
	isFloat := bits == 32 && (wfx.WFormatTag == 3 || wfx.WFormatTag == 0xFFFE)
	if ch < 1 || (bits != 16 && !isFloat) {
		return fail(errors.New("unsupported sound format"))
	}
	if e := ac.Initialize(wca.AUDCLNT_SHAREMODE_SHARED, wca.AUDCLNT_STREAMFLAGS_LOOPBACK, 200*10000, 0, wfx, nil); e != nil {
		return fail(e)
	}
	var cc *wca.IAudioCaptureClient
	if e := ac.GetService(wca.IID_IAudioCaptureClient, &cc); e != nil {
		return fail(e)
	}
	defer cc.Release()
	if e := ac.Start(); e != nil {
		return fail(e)
	}
	defer ac.Stop()
	started <- nil

	block := int(wfx.NBlockAlign)
	pcm := make([]int16, 0, rate/5*2)
	for {
		select {
		case <-stop:
			return nil
		case <-time.After(10 * time.Millisecond):
		}
		var n uint32
		if cc.GetNextPacketSize(&n) != nil {
			return errors.New("sound device was lost")
		}
		pcm = pcm[:0]
		for n > 0 {
			var data *byte
			var frames, flags uint32
			if cc.GetBuffer(&data, &frames, &flags, nil, nil) != nil {
				break
			}
			if flags&wca.AUDCLNT_BUFFERFLAGS_SILENT != 0 || data == nil {
				pcm = append(pcm, make([]int16, frames*2)...)
			} else {
				raw := unsafe.Slice(data, int(frames)*block)
				for f := 0; f < int(frames); f++ {
					for c := 0; c < 2; c++ {
						src := c
						if src >= ch {
							src = 0
						}
						off := f*block + src*bits/8
						var v int16
						if isFloat {
							x := math.Float32frombits(uint32(raw[off]) | uint32(raw[off+1])<<8 | uint32(raw[off+2])<<16 | uint32(raw[off+3])<<24)
							if x > 1 {
								x = 1
							} else if x < -1 {
								x = -1
							}
							v = int16(x * 32767)
						} else {
							v = int16(uint16(raw[off]) | uint16(raw[off+1])<<8)
						}
						pcm = append(pcm, v)
					}
				}
			}
			cc.ReleaseBuffer(frames)
			if cc.GetNextPacketSize(&n) != nil {
				break
			}
		}
		if len(pcm) > 0 {
			out(append([]int16(nil), pcm...), rate)
		}
	}
}

/* ── the PC's own speakers ── */

var spk struct {
	sync.Mutex
	weMuted bool
}

func endpointVolume(fn func(v *wca.IAudioEndpointVolume)) {
	done := make(chan struct{})
	go func() { // COM wants a thread of its own
		defer close(done)
		runtime.LockOSThread()
		defer runtime.UnlockOSThread()
		ole.CoInitializeEx(0, ole.COINIT_APARTMENTTHREADED)
		defer ole.CoUninitialize()
		var enum *wca.IMMDeviceEnumerator
		if wca.CoCreateInstance(wca.CLSID_MMDeviceEnumerator, 0, wca.CLSCTX_ALL, wca.IID_IMMDeviceEnumerator, &enum) != nil {
			return
		}
		defer enum.Release()
		var dev *wca.IMMDevice
		if enum.GetDefaultAudioEndpoint(wca.ERender, wca.EConsole, &dev) != nil {
			return
		}
		defer dev.Release()
		var v *wca.IAudioEndpointVolume
		if dev.Activate(wca.IID_IAudioEndpointVolume, wca.CLSCTX_ALL, nil, &v) != nil {
			return
		}
		defer v.Release()
		fn(v)
	}()
	select {
	case <-done:
	case <-time.After(3 * time.Second):
	}
}

func speakersMute() {
	spk.Lock()
	defer spk.Unlock()
	endpointVolume(func(v *wca.IAudioEndpointVolume) {
		var muted bool
		v.GetMute(&muted)
		if !muted && v.SetMute(true, nil) == nil {
			spk.weMuted = true
		}
	})
}

func speakersRestore() {
	spk.Lock()
	defer spk.Unlock()
	if !spk.weMuted {
		return
	}
	endpointVolume(func(v *wca.IAudioEndpointVolume) { v.SetMute(false, nil) })
	spk.weMuted = false
}
