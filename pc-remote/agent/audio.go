package main

import (
	"encoding/binary"
	"errors"
	"log"
	"sync"
	"time"
)

// Sound on the phone: what the PC plays is captured, compressed and sent to the
// phone, and the PC's own speakers are muted until the phone gives the sound back.
// Recordings use the same captured sound.

/* ── one capture, shared by everyone who wants the PC's sound ── */

type audioSink func(pcm []int16, rate int) // interleaved stereo

var hub struct {
	sync.Mutex
	sinks   map[int]audioSink
	next    int
	running bool
	stop    chan struct{}
	rate    int
	err     error
}

// audioSubscribe starts the capture if needed. The returned function unsubscribes.
func audioSubscribe(fn audioSink) (int, func(), error) {
	hub.Lock()
	defer hub.Unlock()
	if hub.sinks == nil {
		hub.sinks = map[int]audioSink{}
	}
	if !hub.running {
		started := make(chan error, 1)
		hub.stop = make(chan struct{})
		hub.rate = 0
		stop := hub.stop
		go func() {
			err := captureAudio(stop, func(pcm []int16, rate int) {
				hub.Lock()
				hub.rate = rate
				sinks := make([]audioSink, 0, len(hub.sinks))
				for _, s := range hub.sinks {
					sinks = append(sinks, s)
				}
				hub.Unlock()
				for _, s := range sinks {
					s(pcm, rate)
				}
			}, started)
			if err != nil {
				log.Printf("audio: %v", err)
			}
			hub.Lock()
			if hub.stop == stop {
				hub.running = false
			}
			hub.Unlock()
		}()
		hub.Unlock()
		err := <-started
		hub.Lock()
		if err != nil {
			return 0, nil, err
		}
		hub.running = true
	}
	hub.next++
	id := hub.next
	hub.sinks[id] = fn
	rate := hub.rate
	return rate, func() {
		hub.Lock()
		defer hub.Unlock()
		delete(hub.sinks, id)
		if len(hub.sinks) == 0 && hub.running {
			close(hub.stop)
			hub.running = false
		}
	}, nil
}

func audioRate() int { hub.Lock(); defer hub.Unlock(); return hub.rate }

/* ── per phone ── */

type audioState struct {
	unsub   func()
	unmuted bool // the PC's speakers were on before; turn them back on afterwards
}

var audioMu sync.Mutex
var audioBy = map[*session]*audioState{}

// audio turns "sound on the phone" on or off for this session.
func (s *session) audio(on bool) error {
	audioMu.Lock()
	defer audioMu.Unlock()
	st := audioBy[s]
	if !on {
		if st != nil {
			st.unsub()
			delete(audioBy, s)
			if len(audioBy) == 0 {
				speakersRestore()
			}
		}
		return nil
	}
	if st != nil {
		return nil
	}
	var mu sync.Mutex
	var acc []int16
	var accRate int
	lastSend := time.Now()
	_, unsub, err := audioSubscribe(func(pcm []int16, rate int) {
		mu.Lock()
		defer mu.Unlock()
		if accRate != rate {
			acc, accRate = acc[:0], rate
		}
		acc = append(acc, pcm...)
		frames := len(acc) / 2
		// send about every 40 ms; never let more than half a second pile up
		if frames < rate/25 && time.Since(lastSend) < 60*time.Millisecond {
			return
		}
		if frames > rate/2 {
			acc = acc[len(acc)-rate/2*2:]
			frames = rate / 2
		}
		pkt := adpcmEncode(acc[:frames*2])
		acc = acc[:0]
		lastSend = time.Now()
		s.send(M{"t": "aud", "sr": rate, "ch": 2, "n": frames}, pkt)
	})
	if err != nil {
		return errors.New("no sound device: " + err.Error())
	}
	audioBy[s] = &audioState{unsub: unsub}
	speakersMute()
	return nil
}

// audioRestoreAll gives the sound back to the PC (used when PC Remote quits).
func audioRestoreAll() {
	audioMu.Lock()
	defer audioMu.Unlock()
	for s, st := range audioBy {
		st.unsub()
		delete(audioBy, s)
	}
	speakersRestore()
}

/* ── IMA ADPCM: 4 bits per sample, decoded on the phone ── */

var imaStep = [89]int{7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45,
	50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307,
	337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552,
	1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484,
	7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385,
	24623, 27086, 29794, 32767}
var imaIndex = [16]int{-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8}

// adpcmEncode packs interleaved stereo samples. Layout: for each channel a 4-byte
// header (int16 first sample, uint8 step index, 0), then one byte per frame
// (left in the low nibble, right in the high nibble).
func adpcmEncode(pcm []int16) []byte {
	frames := len(pcm) / 2
	out := make([]byte, 8+frames)
	var pred [2]int
	var idx [2]int
	for c := 0; c < 2; c++ {
		if frames > 0 {
			pred[c] = int(pcm[c])
		}
		idx[c] = 20
		binary.LittleEndian.PutUint16(out[c*4:], uint16(int16(pred[c])))
		out[c*4+2] = byte(idx[c])
	}
	for f := 0; f < frames; f++ {
		var b byte
		for c := 0; c < 2; c++ {
			step := imaStep[idx[c]]
			diff := int(pcm[f*2+c]) - pred[c]
			var nib int
			if diff < 0 {
				nib = 8
				diff = -diff
			}
			delta := step >> 3
			if diff >= step {
				nib |= 4
				diff -= step
				delta += step
			}
			if diff >= step>>1 {
				nib |= 2
				diff -= step >> 1
				delta += step >> 1
			}
			if diff >= step>>2 {
				nib |= 1
				delta += step >> 2
			}
			if nib&8 != 0 {
				pred[c] -= delta
			} else {
				pred[c] += delta
			}
			if pred[c] > 32767 {
				pred[c] = 32767
			} else if pred[c] < -32768 {
				pred[c] = -32768
			}
			idx[c] += imaIndex[nib]
			if idx[c] < 0 {
				idx[c] = 0
			} else if idx[c] > 88 {
				idx[c] = 88
			}
			b |= byte(nib) << (4 * c)
		}
		out[8+f] = b
	}
	return out
}
