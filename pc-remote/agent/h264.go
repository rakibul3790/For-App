package main

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"image"
	"io"
	"log"
	"os"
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

func videoBitrate(q, w, fps int) int {
	k := float64(w) / 1280
	base := 2600
	switch {
	case q <= 45:
		base = 1300
	case q >= 70:
		base = 5000
	}
	if fps > 30 {
		base = base * 3 / 2
	}
	return int(float64(base) * max(k, 0.5))
}

// The H.264 encoder: the graphics card's (NVIDIA, Intel, AMD) when it works on this PC,
// which costs almost no processor time, otherwise x264 on the processor.
var encoderPick struct {
	sync.Mutex
	name string
}

func videoEncoder(bin string) string {
	encoderPick.Lock()
	defer encoderPick.Unlock()
	if encoderPick.name != "" {
		return encoderPick.name
	}
	encoderPick.name = "libx264"
	if e := os.Getenv("PCR_ENCODER"); e != "" {
		encoderPick.name = e
		return e
	}
	for _, e := range []string{"h264_nvenc", "h264_qsv", "h264_amf"} {
		ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		cmd := exec.CommandContext(ctx, bin, "-hide_banner", "-loglevel", "error", "-f", "lavfi", "-i", "color=black:s=640x360:r=30",
			"-frames:v", "8", "-vf", "format=nv12", "-c:v", e, "-f", "null", "-")
		childAttrs(cmd)
		err := cmd.Run()
		cancel()
		if err == nil {
			encoderPick.name = e
			break
		}
	}
	log.Printf("smooth video encoder: %s", encoderPick.name)
	return encoderPick.name
}

func encoderArgs(enc string, kbps int) []string {
	rate := []string{"-b:v", strconv.Itoa(kbps) + "k", "-maxrate", strconv.Itoa(kbps*3/2) + "k", "-bufsize", strconv.Itoa(kbps/2) + "k", "-g", "45", "-bf", "0"}
	switch enc {
	case "h264_nvenc":
		return append([]string{"-c:v", enc, "-preset", "p1", "-tune", "ull", "-zerolatency", "1", "-rc", "cbr", "-delay", "0", "-forced-idr", "1"}, rate...)
	case "h264_qsv":
		return append([]string{"-c:v", enc, "-preset", "veryfast", "-look_ahead", "0", "-async_depth", "1"}, rate...)
	case "h264_amf":
		return append([]string{"-c:v", enc, "-usage", "ultralowlatency", "-quality", "speed", "-rc", "cbr"}, rate...)
	}
	return append([]string{"-c:v", "libx264", "-preset", "ultrafast", "-tune", "zerolatency", "-profile:v", "baseline",
		"-x264-params", "aud=1:repeat-headers=1:sliced-threads=1"}, rate...)
}

func startVideo(s *session, display int, rect []float64, maxW, q, fps int) (*videoStream, M, error) {
	bin := ffmpegLocal()
	if bin == "" {
		return nil, nil, errors.New("ffmpeg is not ready")
	}
	r, err := screenBounds(display, rect)
	if err != nil {
		return nil, nil, err
	}
	if fps != 60 {
		fps = 30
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
	enc := videoEncoder(bin)
	pix := "nv12"
	if enc == "libx264" {
		pix = "yuv420p"
	}
	args := []string{"-hide_banner", "-loglevel", "error", "-fflags", "nobuffer"}
	args = append(args, grabArgsFor(r.Min.X, r.Min.Y, sw, sh, false, fps)...)
	args = append(args, "-vf", fmt.Sprintf("scale=%d:%d:flags=bilinear,format=%s", ow, oh, pix))
	args = append(args, encoderArgs(enc, videoBitrate(q, ow, fps))...)
	// every frame starts with a delimiter (how frames are found) and key frames carry the sequence headers
	args = append(args, "-bsf:v", "dump_extra=freq=keyframe,h264_metadata=aud=insert", "-f", "h264", "-")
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
	started := time.Now()
	go func() {
		frames := v.pump(out, ow, oh, r)
		err := cmd.Wait()
		if v.stopped() {
			return
		}
		if stderr.Len() > 0 {
			log.Printf("video (%s): %s", enc, strings.TrimSpace(stderr.String()))
		}
		if enc != "libx264" && (frames == 0 || time.Since(started) < 3*time.Second) { // the graphics card's encoder failed: use the processor's
			encoderPick.Lock()
			encoderPick.name = "libx264"
			encoderPick.Unlock()
			s.send(M{"t": "codec", "state": "retry"}, nil)
			return
		}
		if err != nil {
			s.send(M{"t": "codec", "state": "stopped", "err": lastLine(stderr.String())}, nil)
		}
	}()
	return v, M{"codec": "h264", "w": ow, "h": oh, "sw": r.Dx(), "sh": r.Dy(), "enc": strings.TrimPrefix(enc, "h264_"), "fps": fps}, nil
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
func (v *videoStream) pump(r io.Reader, w, h int, area image.Rectangle) (seq int) {
	aud := []byte{0, 0, 0, 1, 9}
	buf := make([]byte, 0, 1<<20)
	chunk := make([]byte, 256<<10)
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
		cx, cy := cursorIn(area)
		seq++
		v.inflight.Add(1)
		return v.s.send(M{"t": "vf", "seq": seq, "key": key, "w": w, "h": h, "sw": area.Dx(), "sh": area.Dy(), "cx": cx, "cy": cy, "display": v.display}, frame) == nil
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
					return seq
				}
			}
		}
		if err != nil {
			return seq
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
