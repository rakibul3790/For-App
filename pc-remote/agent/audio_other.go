//go:build !windows

package main

import (
	"math"
	"time"
)

// The stand-in "plays" a soft tone, so the phone side can be tested.
func captureAudio(stop chan struct{}, out audioSink, started chan error) error {
	started <- nil
	const rate = 48000
	phase := 0.0
	t := time.NewTicker(20 * time.Millisecond)
	defer t.Stop()
	for {
		select {
		case <-stop:
			return nil
		case <-t.C:
		}
		pcm := make([]int16, rate/50*2)
		for i := 0; i < len(pcm); i += 2 {
			v := int16(3000 * math.Sin(phase))
			phase += 2 * math.Pi * 440 / rate
			pcm[i], pcm[i+1] = v, v
		}
		out(pcm, rate)
	}
}
func speakersMute()    {}
func speakersRestore() {}
