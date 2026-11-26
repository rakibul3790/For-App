package main

import (
	"log"
	"sync"
	"time"
)

// Drawing tablet: the phone's surface acts as a graphics tablet for this PC.
// Where Windows supports it, strokes are injected as real pen input (Windows
// Ink) with pressure, so brushes in drawing programs respond to it. Otherwise
// they are sent as an ordinary mouse drag.

type penPoint struct {
	x, y     int     // screen pixels
	pressure float64 // 0..1
}

var pen struct {
	sync.Mutex
	down    bool
	inRange bool
	ink     bool // current stroke uses pen injection (false: mouse)
	eraser  bool
	barrel  bool
	last    penPoint
	stamp   time.Time // last injection
	seen    time.Time // last message from the phone
	owner   *session
	failed  bool // Windows refused pen input: strokes go as mouse until the tablet is opened again
	misses  int  // pen strokes after which the pointer was not where the pen went
}

func init() { go penKeepAlive() }

// penInput handles {t:"pen", a: hover|down|move|up|out, pts:[[x,y,p],…], display, ink, er, barrel}.
func (s *session) penInput(m M) {
	ds := displays()
	if len(ds) == 0 {
		return
	}
	d := int(num(m, "display"))
	if d < 0 || d >= len(ds) {
		d = 0
	}
	b := ds[d]
	var pts []penPoint
	if raw, ok := m["pts"].([]any); ok {
		for _, r := range raw {
			p, ok := r.([]any)
			if !ok || len(p) < 2 {
				continue
			}
			x, _ := p[0].(float64)
			y, _ := p[1].(float64)
			pr := 0.5
			if len(p) > 2 {
				pr, _ = p[2].(float64)
			}
			pts = append(pts, penPoint{b.X + int(clamp01(x)*float64(b.W-1)), b.Y + int(clamp01(y)*float64(b.H-1)), clamp01(pr)})
		}
	}
	a := str(m, "a")

	pen.Lock()
	defer pen.Unlock()
	lastInput.Store(time.Now().UnixMilli())
	pen.seen = time.Now()
	pen.owner = s
	if len(pts) == 0 {
		if a != "up" && a != "out" {
			return
		}
		pts = []penPoint{pen.last}
	}
	if !pen.down { // the kind of stroke is fixed when it starts
		pen.ink = boolv(m, "ink") && !pen.failed && penAvailable()
		pen.eraser, pen.barrel = boolv(m, "er"), boolv(m, "barrel")
	}
	for i, p := range pts {
		step := a
		if a == "down" && i > 0 {
			step = "move"
		}
		penApply(step, p)
	}
}

// penApply performs one step. Callers hold pen.Mutex.
func penApply(a string, p penPoint) {
	switch a {
	case "hover":
		if pen.down {
			penApply("up", p)
		}
		if pen.ink && !penInject(penHover, p, pen.eraser, pen.barrel) {
			penFallback()
		}
		if !pen.ink {
			mouseMove(p.x, p.y)
		}
		pen.inRange = true
	case "down":
		if pen.down {
			penApply("up", pen.last)
		}
		if pen.ink {
			if !pen.inRange {
				penInject(penHover, p, pen.eraser, pen.barrel)
			}
			if !penInject(penDown, p, pen.eraser, pen.barrel) {
				penFallback()
			}
		}
		if !pen.ink {
			mouseMove(p.x, p.y)
			mouseButton("l", true)
		}
		pen.down, pen.inRange = true, true
	case "move":
		if !pen.down {
			penApply("hover", p)
			return
		}
		if pen.ink {
			penInject(penMove, p, pen.eraser, pen.barrel)
		} else {
			mouseMove(p.x, p.y)
		}
	case "up":
		if pen.down {
			if pen.ink {
				penInject(penUp, p, pen.eraser, pen.barrel)
				go penCheckDelivered(p)
			} else {
				mouseMove(p.x, p.y)
				mouseButton("l", false)
			}
		}
		pen.down = false
	case "out":
		if pen.down {
			penApply("up", p)
		}
		if pen.ink && pen.inRange {
			penInject(penOut, p, false, false)
		}
		pen.inRange = false
	}
	pen.last = p
	pen.stamp = time.Now()
}

// penFallback switches to mouse strokes when Windows does not accept the
// injected pen (callers hold pen.Mutex) and tells the phone.
func penFallback() {
	pen.ink, pen.failed, pen.inRange = false, true, false
	log.Printf("pen input was refused by Windows; drawing with the mouse instead")
	if o := pen.owner; o != nil {
		go o.send(M{"t": "pen.mode", "ink": false}, nil)
	}
}

// penCheckDelivered: Windows moves the pointer along with a pen it accepted. If after two
// strokes in a row the pointer is nowhere near where the pen went, the pen input is not
// arriving on this PC, so strokes switch to the mouse (which always works).
func penCheckDelivered(p penPoint) {
	time.Sleep(150 * time.Millisecond)
	x, y := cursorPos()
	pen.Lock()
	defer pen.Unlock()
	if !pen.ink {
		return
	}
	if iabs(x-p.x) > 40 || iabs(y-p.y) > 40 {
		pen.misses++
		log.Printf("pen stroke ended at %d,%d but the pointer is at %d,%d (%d)", p.x, p.y, x, y, pen.misses)
		if pen.misses >= 2 {
			penFallback()
		}
	} else {
		pen.misses = 0
	}
}

// tabletInfo answers which monitor the program in front is on (the tablet follows it).
func (s *session) tabletInfo(m M) {
	pen.Lock()
	pen.failed, pen.misses = false, 0 // a fresh start: try pen input again
	pen.Unlock()
	d, app, title := foregroundInfo()
	s.reply(m, M{"display": d, "app": app, "title": title, "displays": len(displays()), "ink": penAvailable()}, nil)
}

// canvasGesture: two fingers move or zoom the drawing program's canvas, as on a
// real tablet — Space + drag pans (the Hand tool), Alt/Ctrl + wheel zooms at the fingers.
func (s *session) canvasGesture(m M) {
	ds := displays()
	if len(ds) == 0 {
		return
	}
	d := int(num(m, "display"))
	if d < 0 || d >= len(ds) {
		d = 0
	}
	b := ds[d]
	x, y := b.X+int(clamp01(num(m, "x"))*float64(b.W-1)), b.Y+int(clamp01(num(m, "y"))*float64(b.H-1))
	lastInput.Store(time.Now().UnixMilli())
	switch str(m, "a") {
	case "pan.start":
		if s.panning {
			return
		}
		s.holdKey("space", true)
		time.Sleep(15 * time.Millisecond)
		mouseMove(x, y)
		mouseButton("l", true)
		s.panning = true
	case "pan.move":
		if s.panning {
			mouseMove(x, y)
		}
	case "pan.end":
		s.panEnd()
	case "zoom":
		mod := str(m, "mod")
		if mod != "ctrl" {
			mod = "alt"
		}
		steps := int(num(m, "steps"))
		if steps == 0 {
			return
		}
		mouseMove(x, y)
		keyHold(mod, true)
		mouseWheel(steps*120, 0)
		keyHold(mod, false)
	}
}

func (s *session) panEnd() {
	if !s.panning {
		return
	}
	s.panning = false
	mouseButton("l", false)
	s.holdKey("space", false)
}

// penRelease lifts the pen if this session left it down (connection lost mid-stroke).
func penRelease(s *session) {
	pen.Lock()
	defer pen.Unlock()
	if pen.owner == s && (pen.down || pen.inRange) {
		penApply("out", pen.last)
	}
}

// Windows drops an injected pen that is not refreshed; and a phone that went
// silent must not leave the pen pressed.
func penKeepAlive() {
	for {
		time.Sleep(60 * time.Millisecond)
		pen.Lock()
		if pen.down || pen.inRange {
			idle := time.Since(pen.seen)
			switch {
			case idle > 4*time.Second:
				penApply("out", pen.last)
			case pen.ink && time.Since(pen.stamp) > 90*time.Millisecond:
				if pen.down {
					penInject(penMove, pen.last, pen.eraser, pen.barrel)
				} else {
					penInject(penHover, pen.last, pen.eraser, pen.barrel)
				}
				pen.stamp = time.Now()
			}
		}
		pen.Unlock()
	}
}

func clamp01(v float64) float64 {
	if v < 0 {
		return 0
	}
	if v > 1 {
		return 1
	}
	return v
}

const (
	penHover = iota
	penDown
	penMove
	penUp
	penOut
)

/* ── keys that stay held (Shift to constrain, Space to pan, …) ── */

var held struct {
	sync.Mutex
	keys map[*session]map[string]bool
}

func (s *session) holdKey(k string, down bool) {
	held.Lock()
	defer held.Unlock()
	if held.keys == nil {
		held.keys = map[*session]map[string]bool{}
	}
	if held.keys[s] == nil {
		held.keys[s] = map[string]bool{}
	}
	if down == held.keys[s][k] {
		return
	}
	if keyHold(k, down) {
		if down {
			held.keys[s][k] = true
		} else {
			delete(held.keys[s], k)
		}
	}
}

func releaseHeld(s *session) {
	held.Lock()
	defer held.Unlock()
	for k := range held.keys[s] {
		keyHold(k, false)
	}
	delete(held.keys, s)
}

func iabs(a int) int {
	if a < 0 {
		return -a
	}
	return a
}
