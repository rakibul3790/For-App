package main

import (
	"encoding/binary"
	"errors"
	"log"
	"sync"
)

// The phone as the PC's microphone. The phone sends its microphone as 16-bit mono
// samples; the PC plays them into a virtual audio cable (VB-Audio "CABLE Input"),
// whose other end ("CABLE Output") programs then choose as their microphone.

type micStream struct {
	mu    sync.Mutex
	buf   []float32 // waiting samples at the device's rate, mono
	rate  int       // phone's rate
	out   int       // device's rate
	pos   float64   // resampling position
	prev  float32
	stop  chan struct{}
	total int64
	name  string
}

var errNoCable = errors.New("no virtual cable")

func (s *session) micStart(m M) (M, error) {
	s.micStop()
	rate := int(num(m, "rate"))
	if rate < 8000 || rate > 96000 {
		rate = 48000
	}
	ms := &micStream{rate: rate, stop: make(chan struct{})}
	name, devRate, err := micOpen(ms)
	if err != nil {
		return nil, err
	}
	ms.name, ms.out = name, devRate
	s.mic = ms
	return M{"device": name}, nil
}

func (s *session) micStop() {
	if s.mic != nil {
		s.mic.mu.Lock()
		n := s.mic.total
		s.mic.mu.Unlock()
		log.Printf("phone microphone stopped: %d samples played into %s", n, s.mic.name)
		close(s.mic.stop)
		s.mic = nil
	}
}

// push adds phone samples (little-endian int16), converting to the device's rate.
func (ms *micStream) push(b []byte) {
	n := len(b) / 2
	ms.mu.Lock()
	defer ms.mu.Unlock()
	ms.total += int64(n)
	step := float64(ms.rate) / float64(max(ms.out, 1))
	for i := 0; i < n; i++ {
		v := float32(int16(binary.LittleEndian.Uint16(b[i*2:]))) / 32768
		for ms.pos < 1 {
			ms.buf = append(ms.buf, ms.prev+(v-ms.prev)*float32(ms.pos))
			ms.pos += step
		}
		ms.pos--
		ms.prev = v
	}
	if lim := ms.out * 3 / 10; len(ms.buf) > lim { // more than 0.3 s behind: drop the oldest
		ms.buf = append(ms.buf[:0], ms.buf[len(ms.buf)-ms.out/10:]...)
	}
}

// take gives up to n samples (silence when the phone's sound is late).
func (ms *micStream) take(n int) []float32 {
	ms.mu.Lock()
	defer ms.mu.Unlock()
	out := make([]float32, n)
	k := copy(out, ms.buf)
	ms.buf = append(ms.buf[:0], ms.buf[k:]...)
	return out
}
