package main

import (
	"bytes"
	"errors"
	"fmt"
	"image"
	"image/draw"
	"image/png"
	"time"
)

// screenBounds returns the area to capture, in screen pixels:
// display -1 means all monitors together, rect (0..1, relative to that area) narrows it down.
func screenBounds(display int, rect []float64) (image.Rectangle, error) {
	ds := displays()
	if len(ds) == 0 {
		return image.Rectangle{}, errors.New("no screen")
	}
	var r image.Rectangle
	if display < 0 {
		for i, d := range ds {
			dr := image.Rect(d.X, d.Y, d.X+d.W, d.Y+d.H)
			if i == 0 {
				r = dr
			} else {
				r = r.Union(dr)
			}
		}
	} else {
		if display >= len(ds) {
			display = 0
		}
		d := ds[display]
		r = image.Rect(d.X, d.Y, d.X+d.W, d.Y+d.H)
	}
	if len(rect) == 4 && rect[2] > 0 && rect[3] > 0 {
		w, h := float64(r.Dx()), float64(r.Dy())
		x0 := r.Min.X + int(clamp01(rect[0])*w)
		y0 := r.Min.Y + int(clamp01(rect[1])*h)
		x1 := r.Min.X + int(clamp01(rect[0]+rect[2])*w)
		y1 := r.Min.Y + int(clamp01(rect[1]+rect[3])*h)
		if x1-x0 < 4 || y1-y0 < 4 {
			return image.Rectangle{}, errors.New("area too small")
		}
		r = image.Rect(x0, y0, x1, y1)
	}
	return r, nil
}

func floats(m M, k string) []float64 {
	var out []float64
	if a, ok := m[k].([]any); ok {
		for _, v := range a {
			f, _ := v.(float64)
			out = append(out, f)
		}
	}
	return out
}

// screenshot sends a full-resolution PNG of a monitor, all monitors, or part of one.
func (s *session) screenshot(m M) {
	display := int(num(m, "display"))
	if boolv(m, "all") {
		display = -1
	}
	r, err := screenBounds(display, floats(m, "rect"))
	if err != nil {
		s.reply(m, nil, err)
		return
	}
	img, err := captureArea(r)
	if err != nil {
		s.reply(m, nil, err)
		return
	}
	var buf bytes.Buffer
	if err := (&png.Encoder{CompressionLevel: png.BestSpeed}).Encode(&buf, img); err != nil {
		s.reply(m, nil, err)
		return
	}
	s.sendBlob(m, fmt.Sprintf("Screenshot %s.png", time.Now().Format("2006-01-02 15-04-05")), buf.Bytes())
}

// cropRGBA copies part of a picture (the stand-in and multi-monitor captures use it).
func cropRGBA(src image.Image, r image.Rectangle) *image.RGBA {
	out := image.NewRGBA(image.Rect(0, 0, r.Dx(), r.Dy()))
	draw.Draw(out, out.Bounds(), src, r.Min, draw.Src)
	return out
}

// snip starts Windows' own area selection on the PC and sends the picture that the
// owner selects with the (remote) mouse. Gives up after a minute.
func (s *session) snip(m M) {
	before := clipSeq()
	tapKey("s", []string{"win", "shift"})
	deadline := time.Now().Add(60 * time.Second)
	for time.Now().Before(deadline) {
		select {
		case <-s.done:
			return
		case <-time.After(250 * time.Millisecond):
		}
		if clipSeq() == before {
			continue
		}
		time.Sleep(150 * time.Millisecond)
		c := clipRead()
		if c.kind == "image" && len(c.png) > 0 {
			s.sendBlob(m, fmt.Sprintf("Screenshot %s.png", time.Now().Format("2006-01-02 15-04-05")), c.png)
			return
		}
		before = clipSeq()
	}
	s.reply(m, nil, errors.New("no area was selected"))
}
