package main

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"log"
	"os/exec"
	"strconv"
	"strings"
	"sync"
	"sync/atomic"
	"time"
)

// Smooth video: ffmpeg grabs the screen and encodes H.264 (low-latency settings);
// each frame is sent as one message and decoded on the phone by its video
// hardware. Much smoother and lighter on Wi-Fi than a series of JPEG pictures.
//
// If the phone falls behind, frames are skipped until the next key frame
// (every 1.5 s at most), so the picture never lags far behind.

type videoStream struct {
	s        *session
	display  int
	cmd      *exec.Cmd
	quit     chan struct{}
	once     sync.Once
	inflight atomic.Int32
	lastAck  atomic.Int64
}

var ffmpegFetch struct {
	sync.Mutex
	busy bool
}

func ffmpegAvailable() bool { return ffmpegLocal() != "" }

// ffmpegFetchInBackground downloads ffmpeg once, telling the phone how far it got.
func (s *session) ffmpegFetchInBackground() {
	ffmpegFetch.Lock()
	if ffmpegFetch.busy {
		ffmpegFetch.Unlock()
		return
	}
	ffmpegFetch.busy = true
	ffmpegFetch.Unlock()
	go func() {
		defer func() { ffmpegFetch.Lock(); ffmpegFetch.busy = false; ffmpegFetch.Unlock() }()
		_, err := ffmpegPath(func(pct int) { s.send(M{"t": "codec", "state": "fetching", "pct": pct}, nil) })
		if err != nil {
			log.Printf("ffmpeg for smooth video: %v", err)
			s.send(M{"t": "codec", "state": "failed"}, nil)
			return
		}
		s.send(M{"t": "codec", "state": "ready"}, nil)
	}()
}

func videoBitrate(q, w int) int {
	k := float64(w) / 1280
	base := 2600
	switch {
	case q <= 45:
		base = 1300
	case q >= 70:
		base = 5000
	}
	return int(float64(base) * max(k, 0.5))
}

func startVideo(s *session, display, maxW, q int) (*videoStream, M, error) {
	bin := ffmpegLocal()
	if bin == "" {
		return nil, nil, errors.New("ffmpeg is not ready")
	}
	r, err := screenBounds(display, nil)
	if err != nil {
		return nil, nil, err
	}
	sw, sh := r.Dx()&^1, r.Dy()&^1
	if maxW < 320 {
		maxW = 1280
	}
	ow, oh := sw, sh
	if ow > maxW {
		ow = maxW &^ 1
		oh = (sh * ow / sw) &^ 1
	}
	kbps := videoBitrate(q, ow)
	args := []string{"-hide_banner", "-loglevel", "error", "-fflags", "nobuffer"}
	args = append(args, grabArgsFor(r.Min.X, r.Min.Y, sw, sh, false)...)
	args = append(args,
		"-vf", fmt.Sprintf("scale=%d:%d:flags=bilinear,format=yuv420p", ow, oh),
		"-c:v", "libx264", "-preset", "ultrafast", "-tune", "zerolatency", "-profile:v", "baseline",
		"-g", "45", "-bf", "0",
		"-b:v", strconv.Itoa(kbps)+"k", "-maxrate", strconv.Itoa(kbps*3/2)+"k", "-bufsize", strconv.Itoa(kbps/2)+"k",
		"-x264-params", "aud=1:repeat-headers=1:sliced-threads=1",
		"-f", "h264", "-")
	cmd := exec.Command(bin, args...)
	childAttrs(cmd)
	out, err := cmd.StdoutPipe()
	if err != nil {
		return nil, nil, err
	}
	var stderr strings.Builder
	cmd.Stderr = &stderr
	if err := cmd.Start(); err != nil {
		return nil, nil, err
	}
	v := &videoStream{s: s, display: display, cmd: cmd, quit: make(chan struct{})}
	v.lastAck.Store(time.Now().UnixMilli())
	go func() {
		v.pump(out, ow, oh, r.Dx(), r.Dy(), r.Min.X, r.Min.Y)
		if err := cmd.Wait(); err != nil && stderr.Len() > 0 && !v.stopped() {
			log.Printf("video: %s", strings.TrimSpace(stderr.String()))
			s.send(M{"t": "codec", "state": "stopped", "err": lastLine(stderr.String())}, nil)
		}
	}()
	return v, M{"codec": "h264", "w": ow, "h": oh, "sw": r.Dx(), "sh": r.Dy()}, nil
}

func (v *videoStream) stopped() bool {
	select {
	case <-v.quit:
		return true
	default:
		return false
	}
}

func (v *videoStream) stop() {
	v.once.Do(func() {
		close(v.quit)
		if v.cmd.Process != nil {
			v.cmd.Process.Kill()
		}
	})
}

func (v *videoStream) ack() {
	if v.inflight.Add(-1) < 0 {
		v.inflight.Store(0)
	}
	v.lastAck.Store(time.Now().UnixMilli())
}

// pump splits ffmpeg's output into frames (each starts with an access unit
// delimiter) and sends them.
func (v *videoStream) pump(r io.Reader, w, h, sw, sh, ox, oy int) {
	aud := []byte{0, 0, 0, 1, 9}
	buf := make([]byte, 0, 1<<20)
	chunk := make([]byte, 256<<10)
	seq := 0
	skipping := false
	send := func(frame []byte) bool {
		if v.stopped() {
			return false
		}
		key := isKeyFrame(frame)
		if v.inflight.Load() >= 12 {
			if time.Now().UnixMilli()-v.lastAck.Load() > 4000 { // acks lost: start over
				v.inflight.Store(0)
			}
			skipping = true
		}
		if skipping {
			if time.Now().UnixMilli()-v.lastAck.Load() > 4000 { // acks lost while waiting: start over at this key frame
				v.inflight.Store(0)
				v.lastAck.Store(time.Now().UnixMilli())
			}
			if !key || v.inflight.Load() >= 4 {
				return true
			}
			skipping = false
		}
		cx, cy := -1.0, -1.0
		if x, y := cursorPos(); x >= ox && x < ox+sw && y >= oy && y < oy+sh {
			cx, cy = float64(x-ox)/float64(sw), float64(y-oy)/float64(sh)
		}
		seq++
		v.inflight.Add(1)
		return v.s.send(M{"t": "vf", "seq": seq, "key": key, "w": w, "h": h, "sw": sw, "sh": sh, "cx": cx, "cy": cy, "display": v.display}, frame) == nil
	}
	for {
		n, err := r.Read(chunk)
		if n > 0 {
			buf = append(buf, chunk[:n]...)
			for {
				i := bytes.Index(buf[1:], aud)
				if i < 0 {
					break
				}
				frame := make([]byte, i+1)
				copy(frame, buf[:i+1])
				buf = append(buf[:0], buf[i+1:]...)
				if !send(frame) {
					return
				}
			}
		}
		if err != nil {
			return
		}
	}
}

// isKeyFrame looks for an IDR slice or sequence header among the frame's NAL units.
func isKeyFrame(b []byte) bool {
	for i := 0; i+3 < len(b); i++ {
		if b[i] == 0 && b[i+1] == 0 && b[i+2] == 1 {
			t := b[i+3] & 0x1f
			if t == 5 || t == 7 {
				return true
			}
			i += 2
		}
	}
	return false
}
