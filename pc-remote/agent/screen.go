package main

import (
	"bytes"
	"image"
	"image/jpeg"
	"sync/atomic"
	"time"

	"golang.org/x/image/draw"
)

// streamer sends the screen as a sequence of JPEG frames. The phone acknowledges
// each frame, so a slow connection automatically gets fewer frames instead of lag.
type streamer struct {
	s        *session
	display  int
	area     image.Rectangle // what is shown: a monitor, all monitors, or part of one
	whole    bool            // area is exactly one monitor (captured the fast way)
	maxW     int
	quality  int
	quit     chan struct{}
	inflight atomic.Int32
	lastAck  atomic.Int64
}

func startStream(s *session, display int, rect []float64, maxW, q int) *streamer {
	if maxW < 320 {
		maxW = 1280
	}
	if q < 20 || q > 95 {
		q = 60
	}
	st := &streamer{s: s, display: display, maxW: maxW, quality: q, quit: make(chan struct{})}
	st.area, _ = screenBounds(display, rect)
	st.whole = display >= 0 && len(rect) != 4
	st.lastAck.Store(time.Now().UnixMilli())
	go st.run()
	return st
}

func (st *streamer) stop() {
	select {
	case <-st.quit:
	default:
		close(st.quit)
	}
}

func (st *streamer) ack() {
	if st.inflight.Add(-1) < 0 {
		st.inflight.Store(0)
	}
	st.lastAck.Store(time.Now().UnixMilli())
}

func (st *streamer) run() {
	var prev []byte
	var lastCx, lastCy = -2.0, -2.0
	var seq int
	var buf bytes.Buffer
	var scaled *image.RGBA
	lastSent := time.Time{}
	for {
		select {
		case <-st.quit:
			return
		case <-st.s.done:
			return
		default:
		}
		if st.inflight.Load() >= 2 {
			if time.Now().UnixMilli()-st.lastAck.Load() > 4000 { // lost acks: start over
				st.inflight.Store(0)
				st.lastAck.Store(time.Now().UnixMilli())
			}
			time.Sleep(4 * time.Millisecond)
			continue
		}
		t0 := time.Now()
		var img *image.RGBA
		var err error
		if st.whole {
			img, err = capture(st.display)
		} else {
			img, err = captureArea(st.area)
		}
		if err != nil || img == nil {
			time.Sleep(500 * time.Millisecond)
			continue
		}
		sw, sh := img.Bounds().Dx(), img.Bounds().Dy()
		out := img
		if sw > st.maxW {
			w := st.maxW
			h := sh * w / sw
			if scaled == nil || scaled.Bounds().Dx() != w || scaled.Bounds().Dy() != h {
				scaled = image.NewRGBA(image.Rect(0, 0, w, h))
				prev = nil
			}
			draw.ApproxBiLinear.Scale(scaled, scaled.Bounds(), img, img.Bounds(), draw.Src, nil)
			out = scaled
		}

		cx, cy := cursorIn(st.area)

		same := prev != nil && bytes.Equal(prev, out.Pix)
		if same && time.Since(lastSent) < 5*time.Second {
			if cx != lastCx || cy != lastCy {
				lastCx, lastCy = cx, cy
				st.s.send(M{"t": "cur", "cx": cx, "cy": cy}, nil)
			}
			idle := 60 * time.Millisecond
			if time.Now().UnixMilli()-lastInput.Load() > 3000 {
				idle = 150 * time.Millisecond
			}
			time.Sleep(idle)
			continue
		}
		prev = append(prev[:0], out.Pix...)
		lastCx, lastCy = cx, cy

		buf.Reset()
		if jpeg.Encode(&buf, out, &jpeg.Options{Quality: st.quality}) != nil {
			continue
		}
		seq++
		st.inflight.Add(1)
		lastSent = time.Now()
		if st.s.send(M{"t": "frame", "seq": seq, "w": out.Bounds().Dx(), "h": out.Bounds().Dy(),
			"sw": sw, "sh": sh, "cx": cx, "cy": cy, "display": st.display}, buf.Bytes()) != nil {
			return
		}
		// Cap at ~25 fps so an idle LAN link does not burn a whole CPU core.
		if d := 40*time.Millisecond - time.Since(t0); d > 0 {
			time.Sleep(d)
		}
	}
}

// cursorIn gives the pointer's position inside an area as 0..1, or -1,-1 when it is elsewhere.
func cursorIn(a image.Rectangle) (float64, float64) {
	x, y := cursorPos()
	if a.Dx() <= 0 || x < a.Min.X || x >= a.Max.X || y < a.Min.Y || y >= a.Max.Y {
		return -1, -1
	}
	return float64(x-a.Min.X) / float64(a.Dx()), float64(y-a.Min.Y) / float64(a.Dy())
}

// areaPoint turns 0..1 coordinates in the area a message refers to (display, optional
// rect; display -1 = all monitors) into a screen pixel.
func areaPoint(m M, x, y float64) (int, int, bool) {
	r, err := screenBounds(int(num(m, "display")), floats(m, "rect"))
	if err != nil {
		return 0, 0, false
	}
	return r.Min.X + int(clamp01(x)*float64(r.Dx()-1)), r.Min.Y + int(clamp01(y)*float64(r.Dy()-1)), true
}
