package main

import (
	"bytes"
	"crypto/hmac"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"errors"
	"image"
	"image/jpeg"
	"log"
	"net/http"
	"strings"
	"sync"
	"sync/atomic"
	"time"

	"github.com/gorilla/websocket"
	"golang.org/x/image/draw"
)

var upgrader = websocket.Upgrader{
	ReadBufferSize:  64 << 10,
	WriteBufferSize: 256 << 10,
	CheckOrigin:     func(r *http.Request) bool { return true }, // every connection must pass the key handshake
}

type M = map[string]any

type session struct {
	ws      *websocket.Conn
	wmu     sync.Mutex
	out, in *sealer
	remote  string
	via     string
	done    chan struct{}
	once    sync.Once

	stream  *streamer
	video   *videoStream
	upMu    sync.Mutex
	uploads map[string]*upload
	dlMu    sync.Mutex
	dls     map[string]chan bool

	admitted   bool
	clientID   string
	clientName string
	viewOnly   atomic.Bool
	started    time.Time
	histAt     int64
	laserOn    bool
	panning    bool
	mic        *micStream
}

var (
	sessMu   sync.Mutex
	sessions = map[*session]bool{}
	failMu   sync.Mutex
	fails    = map[string][]time.Time{}
)

func sessionCount() int { sessMu.Lock(); defer sessMu.Unlock(); return len(sessions) }

func clientIP(r *http.Request) (ip, via string) {
	if v := r.Header.Get("Cf-Connecting-Ip"); v != "" {
		return v, "remote"
	}
	host := r.RemoteAddr
	if i := strings.LastIndex(host, ":"); i > 0 {
		host = host[:i]
	}
	return host, "lan"
}

func tooManyFails(ip string) bool {
	failMu.Lock()
	defer failMu.Unlock()
	cut := time.Now().Add(-5 * time.Minute)
	keep := fails[ip][:0]
	for _, t := range fails[ip] {
		if t.After(cut) {
			keep = append(keep, t)
		}
	}
	fails[ip] = keep
	return len(keep) >= 8
}

func noteFail(ip string) { failMu.Lock(); fails[ip] = append(fails[ip], time.Now()); failMu.Unlock() }

func handleWS(w http.ResponseWriter, r *http.Request) {
	ip, via := clientIP(r)
	if tooManyFails(ip) {
		http.Error(w, "too many attempts", http.StatusTooManyRequests)
		return
	}
	ws, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		return
	}
	defer ws.Close()
	serveSession(ws, ip, via)
}

// serveSession runs the key handshake and then the encrypted conversation on an
// open connection, however that connection was made (direct, tunnel or relay).
func serveSession(ws *websocket.Conn, ip, via string) {
	ws.SetReadLimit(8 << 20)

	k := deriveKeys(cfg.get().Code)
	nonce := randHex(16)
	ws.SetWriteDeadline(time.Now().Add(10 * time.Second))
	if err := ws.WriteJSON(M{"t": "hello", "v": 1, "nonce": nonce, "name": cfg.get().Name}); err != nil {
		return
	}
	ws.SetReadDeadline(time.Now().Add(15 * time.Second))
	var auth struct{ T, Cnonce, Mac string }
	if err := ws.ReadJSON(&auth); err != nil {
		return
	}
	want := mac(k.auth, "c|"+nonce+"|"+auth.Cnonce)
	got, _ := hex.DecodeString(auth.Mac)
	if len(auth.Cnonce) < 16 || !hmac.Equal(want, got) {
		noteFail(ip)
		time.Sleep(time.Second)
		ws.WriteJSON(M{"t": "fail"})
		return
	}
	ws.WriteJSON(M{"t": "ok", "mac": hex.EncodeToString(mac(k.auth, "s|"+nonce+"|"+auth.Cnonce))})
	ws.SetReadDeadline(time.Time{})
	ws.SetWriteDeadline(time.Time{})

	sk := k.sessionKey(nonce, auth.Cnonce)
	s := &session{ws: ws, out: newSealer(sk, 1), in: newSealer(sk, 2), remote: ip, via: via,
		done: make(chan struct{}), uploads: map[string]*upload{}, dls: map[string]chan bool{}}
	sessMu.Lock()
	sessions[s] = true
	sessMu.Unlock()
	log.Printf("phone connected (%s, %s)", via, ip)
	defer func() {
		s.close()
		sessMu.Lock()
		delete(sessions, s)
		sessMu.Unlock()
		log.Printf("phone disconnected (%s)", ip)
	}()

	for {
		ws.SetReadDeadline(time.Now().Add(90 * time.Second)) // the phone pings every 20 s
		mt, data, err := ws.ReadMessage()
		if err != nil {
			return
		}
		if mt != websocket.BinaryMessage {
			if strings.Contains(string(data), `"relay.close"`) { // the other side left the relay
				return
			}
			continue
		}
		plain, err := s.in.open(data)
		if err != nil || len(plain) < 4 {
			return
		}
		ml := int(binary.BigEndian.Uint32(plain))
		if ml > len(plain)-4 {
			return
		}
		var meta M
		if json.Unmarshal(plain[4:4+ml], &meta) != nil {
			return
		}
		if !s.admitted { // the first message says who is connecting; a new phone must be allowed on the PC
			s.admitted = true
			if !s.admit(meta) {
				s.reply(meta, nil, errors.New("not allowed"))
				s.send(M{"t": "denied"}, nil)
				time.Sleep(400 * time.Millisecond)
				return
			}
			if str(meta, "t") == "hi" {
				s.reply(meta, M{"view": s.viewOnly.Load()}, nil)
				continue
			}
		}
		s.dispatch(meta, plain[4+ml:])
	}
}

func (s *session) close() {
	s.once.Do(func() {
		close(s.done)
		s.ws.Close()
		s.stopScreen()
		if s.laserOn {
			laserOff()
		}
		s.histClose()
		s.micStop()
		inputMu.Lock()
		s.panEnd()
		inputMu.Unlock()
		penRelease(s)
		releaseHeld(s)
		s.audio(false)
		s.recordAbort()
		s.upMu.Lock()
		for _, u := range s.uploads {
			u.abort()
		}
		s.upMu.Unlock()
	})
}

func (s *session) send(meta M, payload []byte) error {
	mj, _ := json.Marshal(meta)
	buf := make([]byte, 4+len(mj)+len(payload))
	binary.BigEndian.PutUint32(buf, uint32(len(mj)))
	copy(buf[4:], mj)
	copy(buf[4+len(mj):], payload)
	s.wmu.Lock()
	defer s.wmu.Unlock()
	s.ws.SetWriteDeadline(time.Now().Add(30 * time.Second))
	err := s.ws.WriteMessage(websocket.BinaryMessage, s.out.seal(buf))
	if err != nil {
		go s.close()
	}
	return err
}

func (s *session) reply(req M, res M, err error) {
	id, ok := req["id"]
	if !ok {
		return
	}
	if res == nil {
		res = M{}
	}
	res["re"] = id
	if err != nil {
		res["ok"] = false
		res["err"] = err.Error()
	} else {
		res["ok"] = true
	}
	s.send(res, nil)
}

func str(m M, k string) string  { v, _ := m[k].(string); return v }
func num(m M, k string) float64 { v, _ := m[k].(float64); return v }
func boolv(m M, k string) bool  { v, _ := m[k].(bool); return v }
func strs(m M, k string) []string {
	var out []string
	if a, ok := m[k].([]any); ok {
		for _, v := range a {
			if s, ok := v.(string); ok {
				out = append(out, s)
			}
		}
	}
	return out
}

var inputMu sync.Mutex
var lastInput atomic.Int64

func (s *session) stopScreen() {
	if s.stream != nil {
		s.stream.stop()
		s.stream = nil
	}
	if s.video != nil {
		s.video.stop()
		s.video = nil
	}
}

func (s *session) dispatch(m M, payload []byte) {
	if s.viewOnly.Load() && !viewOnlyOK[str(m, "t")] {
		s.reply(m, nil, errors.New("view only"))
		return
	}
	switch str(m, "t") {
	case "hi":
		s.reply(m, M{"view": s.viewOnly.Load()}, nil)
	case "hist":
		s.reply(m, M{"items": historyList()}, nil)
	case "snap":
		go s.snap(m)
	case "laser":
		s.laser(m)
		s.reply(m, nil, nil)
	case "ping":
		s.reply(m, M{"now": time.Now().UnixMilli()}, nil)
	case "info":
		s.reply(m, M{"info": getSysInfo(), "version": version, "kind": deviceKind(), "caps": deviceCaps(), "wol": wolTargets()}, nil)

	case "screen":
		s.stopScreen()
		if !boolv(m, "on") {
			s.reply(m, nil, nil)
			return
		}
		display, maxW, q, rect := int(num(m, "display")), int(num(m, "maxW")), int(num(m, "q")), floats(m, "rect")
		if str(m, "codec") == "h264" && hasCap("h264") {
			if !ffmpegAvailable() {
				s.ffmpegFetchInBackground() // smooth video from the next start; pictures meanwhile
			} else if v, res, err := startVideo(s, display, rect, maxW, q, int(num(m, "fps"))); err == nil {
				s.video = v
				s.reply(m, res, nil)
				return
			} else {
				log.Printf("smooth video unavailable: %v", err)
			}
		}
		s.stream = startStream(s, display, rect, maxW, q)
		s.reply(m, M{"codec": "jpeg"}, nil)
	case "ack":
		if s.stream != nil {
			s.stream.ack()
		}
		if s.video != nil {
			s.video.ack()
		}

	case "m":
		inputMu.Lock()
		s.mouse(m)
		inputMu.Unlock()
	case "key":
		inputMu.Lock()
		tapKey(str(m, "k"), strs(m, "mods"))
		inputMu.Unlock()
	case "g":
		gesture(m)
	case "gs":
		gestureLive(m)
		if l := tapLabel(m); l != "" {
			s.send(M{"t": "tap", "label": l}, nil)
		}
	case "pen":
		inputMu.Lock()
		s.penInput(m)
		inputMu.Unlock()
	case "tg":
		inputMu.Lock()
		s.canvasGesture(m)
		inputMu.Unlock()
	case "tab.info":
		s.tabletInfo(m)
	case "mic.start":
		res, err := s.micStart(m)
		s.reply(m, res, err)
	case "mic":
		if s.mic != nil {
			s.mic.push(payload)
		}
	case "mic.stop":
		s.micStop()
		s.reply(m, nil, nil)
	case "sched.list":
		s.reply(m, M{"tasks": schedList(), "now": time.Now().UnixMilli(), "tz": time.Now().Format("-07:00")}, nil)
	case "sched.set":
		var t schedTask
		b, _ := json.Marshal(m["task"])
		json.Unmarshal(b, &t)
		t, err := schedSet(t)
		s.reply(m, M{"task": t}, err)
	case "sched.del":
		schedDel(str(m, "item"))
		s.reply(m, nil, nil)
	case "kd":
		inputMu.Lock()
		s.holdKey(str(m, "k"), boolv(m, "down"))
		inputMu.Unlock()
	case "relay.set":
		s.reply(m, nil, nil)
	case "text":
		inputMu.Lock()
		typeText(str(m, "s"))
		inputMu.Unlock()

	case "power":
		a := str(m, "a")
		s.reply(m, nil, nil) // answer first: the connection may drop
		go func() { time.Sleep(300 * time.Millisecond); power(a) }()
	case "clip.get":
		txt, err := clipGet()
		s.reply(m, M{"text": txt}, err)
	case "clip.set":
		s.reply(m, nil, clipSet(str(m, "text")))
	case "clip.list":
		go func() { s.reply(m, M{"items": histList()}, nil) }()
	case "clip.img":
		go func() {
			b, err := histImage(str(m, "item"))
			if err != nil {
				s.reply(m, nil, errors.New("not found"))
				return
			}
			s.sendBlob(m, "Clipboard "+time.Now().Format("2006-01-02 15-04-05")+".png", b)
		}()
	case "clip.use":
		s.reply(m, nil, histUse(str(m, "item")))
	case "clip.paste":
		err := histUse(str(m, "item"))
		if err == nil {
			time.Sleep(150 * time.Millisecond)
			inputMu.Lock()
			tapKey("v", []string{"ctrl"})
			inputMu.Unlock()
		}
		s.reply(m, nil, err)
	case "clip.del":
		histDelete(str(m, "item"))
		s.reply(m, nil, nil)
	case "clip.clear":
		histClear()
		s.reply(m, nil, nil)
	case "shot":
		go s.screenshot(m)
	case "snip":
		go s.snip(m)
	case "sel.list":
		go func() {
			paths := strs(m, "paths")
			var err error
			if len(paths) == 0 {
				paths, err = explorerSelection()
			}
			if err != nil {
				s.reply(m, nil, err)
				return
			}
			res, err := bundle(paths)
			s.reply(m, res, err)
		}()
	case "qa.profiles", "qa.apps", "qa.icon", "qa.favicon", "qa.run", "qa.detect":
		go s.quickAction(m)
	case "refresh":
		inputMu.Lock()
		refreshFront()
		inputMu.Unlock()
		s.reply(m, nil, nil)
	case "fs.rename", "fs.mkdir", "fs.delete", "fs.find", "thumbs", "known":
		go s.fileOp(m)
	case "recent":
		go func() { items, err := recentMedia(); s.reply(m, M{"items": items}, err) }()
	case "aud":
		s.reply(m, nil, s.audio(boolv(m, "on")))
	case "rec.start":
		go func() { s.reply(m, nil, s.recordStart(m)) }()
	case "rec.stop":
		go s.recordStop(m)
	case "ps":
		go func() { p, err := listProcs(); s.reply(m, M{"procs": p}, err) }()
	case "kill":
		go func() { s.reply(m, nil, killProc(int(num(m, "pid")), str(m, "name"))) }()
	case "run":
		go func() {
			out, code, err := runCommand(str(m, "cmd"), str(m, "cwd"))
			s.reply(m, M{"out": out, "code": code}, err)
		}()

	case "ls":
		go func() { res, err := listDir(str(m, "path")); s.reply(m, res, err) }()
	case "dl":
		go s.download(m)
	case "dl.ack":
		s.dlMu.Lock()
		if c := s.dls[str(m, "dl")]; c != nil {
			select {
			case c <- !boolv(m, "cancel"):
			default:
			}
		}
		s.dlMu.Unlock()
	case "ul.start":
		s.reply(m, nil, s.uploadStart(m))
	case "ul.chunk":
		s.reply(m, nil, s.uploadChunk(m, payload))
	case "ul.cancel":
		s.uploadCancel(str(m, "ul"))
	default:
		s.reply(m, nil, errors.New("unknown request"))
	}
}

func (s *session) mouse(m M) {
	lastInput.Store(time.Now().UnixMilli())
	switch str(m, "a") {
	case "move":
		if x, y, ok := areaPoint(m, num(m, "x"), num(m, "y")); ok {
			mouseMove(x, y)
		}
	case "rel":
		x, y := cursorPos()
		mouseMove(x+int(num(m, "dx")), y+int(num(m, "dy")))
	case "down":
		mouseButton(str(m, "b"), true)
	case "up":
		mouseButton(str(m, "b"), false)
	case "click":
		n := int(num(m, "n"))
		if n < 1 {
			n = 1
		}
		for i := 0; i < n; i++ {
			mouseButton(str(m, "b"), true)
			mouseButton(str(m, "b"), false)
		}
	case "wheel":
		mouseWheel(int(num(m, "dy")), int(num(m, "dx")))
	}
}

func hasCap(c string) bool {
	for _, x := range deviceCaps() {
		if x == c {
			return true
		}
	}
	return false
}

// laser moves the presentation pointer (x, y are 0..1 on the chosen display).
func (s *session) laser(m M) {
	if str(m, "a") != "move" {
		laserOff()
		s.laserOn = false
		return
	}
	if x, y, ok := areaPoint(m, num(m, "x"), num(m, "y")); ok {
		s.laserOn = true
		laserMove(x, y)
	}
}

// snap answers with a small picture of the screen (for the devices overview).
func (s *session) snap(m M) {
	img, err := capture(int(num(m, "display")))
	if err != nil || img == nil {
		s.reply(m, nil, errors.New("no picture"))
		return
	}
	w := int(num(m, "w"))
	if w < 120 || w > 800 {
		w = 400
	}
	b := img.Bounds()
	h := b.Dy() * w / max(b.Dx(), 1)
	dst := image.NewRGBA(image.Rect(0, 0, w, max(h, 1)))
	draw.ApproxBiLinear.Scale(dst, dst.Bounds(), img, b, draw.Src, nil)
	var buf bytes.Buffer
	jpeg.Encode(&buf, dst, &jpeg.Options{Quality: 60})
	s.reply(m, M{"jpg": base64.StdEncoding.EncodeToString(buf.Bytes()), "w": w, "h": h}, nil)
}
