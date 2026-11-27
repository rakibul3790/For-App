//go:build smoke

package main

// End-to-end check of the agent against the real operating system. Run with
//   go test -tags smoke -run Smoke -v .
// On the Windows CI machine this exercises real screen capture, mouse,
// clipboard and file transfer through the encrypted protocol.

import (
	"bytes"
	"encoding/base64"
	"fmt"
	"image"
	"image/jpeg"
	"image/png"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"
)

func TestSmoke(t *testing.T) {
	tmp := t.TempDir()
	os.Setenv("LOCALAPPDATA", tmp)
	os.Setenv("PCR_DATA", tmp)
	os.Setenv("PCR_APPROVE", "allow") // nobody is at the CI machine's screen to answer
	platformInit()
	cfg.load()
	go clipWatch()
	code := cfg.get().Code

	mux := http.NewServeMux()
	mux.HandleFunc("/ws", handleWS)
	srv := httptest.NewServer(mux)
	defer srv.Close()
	url := "ws" + strings.TrimPrefix(srv.URL, "http") + "/ws"

	if c := dial(t, url, "AAAA-BBBB-CCCC-DDDD"); c != nil {
		t.Fatal("wrong code was accepted")
	}
	c := dial(t, url, code)
	if c == nil {
		t.Fatal("correct code was rejected")
	}
	defer c.ws.Close()

	// system info
	info := c.request(M{"t": "info"}, nil)["info"].(map[string]any)
	t.Logf("info: os=%v host=%v displays=%v mem=%v", info["os"], info["host"], info["displays"], info["memTotal"])
	ds := displays()
	if len(ds) == 0 {
		t.Fatal("no displays found")
	}

	// screen
	c.request(M{"t": "screen", "on": true, "maxW": 1280, "q": 60, "display": 0}, nil)
	fm, jpg := c.until(func(m M) bool { return m["t"] == "frame" })
	img, err := jpeg.Decode(bytes.NewReader(jpg))
	if err != nil {
		t.Fatalf("frame is not a JPEG: %v", err)
	}
	t.Logf("frame: %dx%d (%d bytes) of screen %vx%v", img.Bounds().Dx(), img.Bounds().Dy(), len(jpg), fm["sw"], fm["sh"])
	if img.Bounds().Dx() < 320 || len(jpg) < 2000 {
		t.Fatal("frame looks empty")
	}
	c.send(M{"t": "ack"}, nil)
	c.request(M{"t": "screen", "on": false}, nil)

	// mouse
	c.send(M{"t": "m", "a": "move", "x": 0.25, "y": 0.5, "display": 0}, nil)
	c.request(M{"t": "ping"}, nil)
	x, y := cursorPos()
	wx, wy := ds[0].X+ds[0].W/4, ds[0].Y+ds[0].H/2
	t.Logf("cursor at %d,%d (wanted %d,%d)", x, y, wx, wy)
	if abs(x-wx) > 3 || abs(y-wy) > 3 {
		t.Fatal("mouse did not move to the requested point")
	}
	c.send(M{"t": "m", "a": "rel", "dx": 10, "dy": -5}, nil)
	c.send(M{"t": "key", "k": "shift"}, nil)
	c.request(M{"t": "ping"}, nil)
	if x2, y2 := cursorPos(); x2 != x+10 || y2 != y-5 {
		t.Fatalf("relative move wrong: %d,%d", x2, y2)
	}

	// drawing tablet: a pen stroke with pressure, then a mouse-style stroke, and a held key
	rinfo := c.request(M{"t": "info"}, nil)
	t.Logf("caps: %v (real pen input available: %v)", rinfo["caps"], penAvailable())
	for _, ink := range []bool{true, false} {
		c.send(M{"t": "pen", "a": "hover", "pts": [][]float64{{0.40, 0.40, 0}}, "display": 0, "ink": ink}, nil)
		c.send(M{"t": "pen", "a": "down", "pts": [][]float64{{0.40, 0.40, 0.3}}, "display": 0, "ink": ink}, nil)
		c.send(M{"t": "pen", "a": "move", "pts": [][]float64{{0.45, 0.42, 0.6}, {0.50, 0.45, 0.9}, {0.55, 0.50, 0.5}}, "display": 0, "ink": ink}, nil)
		c.send(M{"t": "pen", "a": "up", "pts": [][]float64{{0.55, 0.50, 0}}, "display": 0, "ink": ink}, nil)
		c.send(M{"t": "pen", "a": "out", "display": 0, "ink": ink}, nil)
		c.request(M{"t": "ping"}, nil)
		px, py := cursorPos()
		ex, ey := ds[0].X+int(0.55*float64(ds[0].W-1)), ds[0].Y+int(0.50*float64(ds[0].H-1))
		t.Logf("stroke (ink=%v): pointer ended at %d,%d (stroke ended at %d,%d)", ink, px, py, ex, ey)
		if !ink && (abs(px-ex) > 3 || abs(py-ey) > 3) {
			t.Fatal("mouse-style stroke did not end where it should")
		}
	}
	if runtime.GOOS == "windows" && penAvailable() {
		if !penInject(penHover, penPoint{ds[0].X + 50, ds[0].Y + 50, 0}, false, false) {
			t.Error("Windows refused the pen input")
		}
		penInject(penOut, penPoint{ds[0].X + 50, ds[0].Y + 50, 0}, false, false)
	}
	c.send(M{"t": "kd", "k": "shift", "down": true}, nil)
	c.send(M{"t": "kd", "k": "shift", "down": false}, nil)
	c.request(M{"t": "ping"}, nil)

	// full-resolution screenshots: one monitor, all monitors, part of a monitor
	for _, req := range []M{
		{"t": "shot", "display": 0},
		{"t": "shot", "all": true},
		{"t": "shot", "display": 0, "rect": []float64{0.25, 0.25, 0.5, 0.5}},
	} {
		b := c.blob(req)
		img, err := png.Decode(bytes.NewReader(b))
		if err != nil {
			t.Fatalf("screenshot %v is not a PNG: %v", req, err)
		}
		t.Logf("screenshot %v: %dx%d, %d KB", req, img.Bounds().Dx(), img.Bounds().Dy(), len(b)/1024)
		if _, isRect := req["rect"]; isRect {
			if abs(img.Bounds().Dx()-ds[0].W/2) > 2 {
				t.Fatal("area screenshot has the wrong size")
			}
		} else if img.Bounds().Dx() < ds[0].W {
			t.Fatal("screenshot is smaller than the screen")
		}
	}

	// clipboard history: texts and a picture, newest first; an old one can be used again
	c.request(M{"t": "clip.set", "text": "first copy"}, nil)
	time.Sleep(900 * time.Millisecond)
	c.request(M{"t": "clip.set", "text": "second copy ✓"}, nil)
	time.Sleep(900 * time.Millisecond)
	var pic bytes.Buffer
	sq := image.NewNRGBA(image.Rect(0, 0, 40, 30))
	for i := range sq.Pix {
		sq.Pix[i] = byte(i)
		if i%4 == 3 {
			sq.Pix[i] = 255
		}
	}
	png.Encode(&pic, sq)
	if err := clipSetImage(pic.Bytes()); err != nil {
		t.Fatalf("putting a picture on the clipboard: %v", err)
	}
	time.Sleep(900 * time.Millisecond)
	var kinds []string
	var firstID, imgID string
	for _, it := range c.request(M{"t": "clip.list"}, nil)["items"].([]any) {
		mm := it.(map[string]any)
		kinds = append(kinds, mm["kind"].(string)+":"+fmt.Sprint(mm["text"]))
		if mm["text"] == "first copy" {
			firstID = mm["id"].(string)
		}
		if mm["kind"] == "image" && imgID == "" {
			imgID = mm["id"].(string)
		}
	}
	t.Logf("clipboard history: %v", kinds)
	if firstID == "" || imgID == "" {
		t.Fatal("clipboard history is missing a text or the picture")
	}
	if img, err := png.Decode(bytes.NewReader(c.blob(M{"t": "clip.img", "item": imgID}))); err != nil || img.Bounds().Dx() != 40 {
		t.Fatalf("picture from the history: %v", err)
	}
	c.request(M{"t": "clip.use", "item": firstID}, nil)
	if got, _ := clipGet(); got != "first copy" {
		t.Fatalf("using an old copy: clipboard has %q", got)
	}

	// files selected on the PC: a folder (with its inside) and a file
	sel := t.TempDir()
	os.MkdirAll(filepath.Join(sel, "Project", "assets"), 0o755)
	os.WriteFile(filepath.Join(sel, "Project", "assets", "logo.svg"), []byte("<svg/>"), 0o644)
	os.WriteFile(filepath.Join(sel, "poster.png"), []byte("png"), 0o644)
	var rels []string
	for _, it := range c.request(M{"t": "sel.list", "paths": []string{filepath.Join(sel, "Project"), filepath.Join(sel, "poster.png")}}, nil)["items"].([]any) {
		rels = append(rels, it.(map[string]any)["rel"].(string))
	}
	t.Logf("selection bundle: %v", rels)
	if len(rels) != 2 || !strings.Contains(strings.Join(rels, ","), "Project/assets/logo.svg") {
		t.Fatal("selection bundle is wrong")
	}

	// file management: new folder, rename, search, previews, delete (Recycle Bin), sending to the desktop
	work := t.TempDir()
	mk := c.request(M{"t": "fs.mkdir", "dir": work, "name": "Client Work"}, nil)["path"].(string)
	var thumbSrc bytes.Buffer
	png.Encode(&thumbSrc, image.NewRGBA(image.Rect(0, 0, 400, 300)))
	os.WriteFile(filepath.Join(mk, "draft.png"), thumbSrc.Bytes(), 0o644)
	ren := c.request(M{"t": "fs.rename", "path": filepath.Join(mk, "draft.png"), "name": "final poster.png"}, nil)["path"].(string)
	found := c.request(M{"t": "fs.find", "dir": work, "q": "poster"}, nil)["entries"].([]any)
	th := c.request(M{"t": "thumbs", "paths": []string{ren}, "size": 160}, nil)["thumbs"].(map[string]any)
	t.Logf("new folder %s, renamed to %s, found %d, preview %d bytes", filepath.Base(mk), filepath.Base(ren), len(found), len(fmt.Sprint(th[ren])))
	if len(found) != 1 || th[ren] == nil {
		t.Fatal("search or preview failed")
	}
	del := c.ask(M{"t": "fs.delete", "paths": []string{ren}})
	if _, err := os.Stat(ren); del["ok"] != true || err == nil {
		t.Fatalf("delete failed: %v", del["err"])
	}
	t.Logf("deleted (recycle bin: %v)", del["recycled"])
	known := c.request(M{"t": "known"}, nil)["dirs"].(map[string]any)
	t.Logf("known folders: %v", known)
	c.request(M{"t": "ul.start", "ul": "u2", "dir": "~desktop", "name": "from-phone-test.txt", "size": 5}, nil)
	c.request(M{"t": "ul.chunk", "ul": "u2", "last": true}, []byte("hello"))
	sent := filepath.Join(known["desktop"].(string), "from-phone-test.txt")
	if b, err := os.ReadFile(sent); err != nil || string(b) != "hello" {
		t.Fatalf("file sent to the desktop is missing: %v", err)
	}
	os.Remove(sent)

	// quick actions: browser profiles, installed apps with their logos, a site's icon
	profs := c.request(M{"t": "qa.profiles"}, nil)["profiles"]
	t.Logf("browser profiles: %v", profs)
	if runtime.GOOS == "windows" {
		apps := c.request(M{"t": "qa.apps"}, nil)["apps"].([]any)
		t.Logf("installed apps: %d", len(apps))
		if len(apps) == 0 {
			t.Fatal("no installed apps listed")
		}
		withIcon := 0
		for _, a := range apps[:min(8, len(apps))] {
			am := a.(map[string]any)
			ic, _ := c.request(M{"t": "qa.icon", "app": am["app"]}, nil)["icon"].(string)
			if strings.HasPrefix(ic, "data:image/png;base64,") {
				withIcon++
			}
			t.Logf("  %v (%v): logo %d bytes", am["name"], am["app"], len(ic))
		}
		if withIcon == 0 {
			t.Error("no app logo could be read")
		}
		fav, _ := c.request(M{"t": "qa.favicon", "url": "https://github.com"}, nil)["icon"].(string)
		t.Logf("github.com icon: %d bytes", len(fav))
		det := c.ask(M{"t": "qa.detect"})
		t.Logf("window in front: %v", det)
	}
	c.request(M{"t": "refresh"}, nil)

	// sound: capture what the PC plays (CI machines often have no sound device)
	ar := c.ask(M{"t": "aud", "on": true})
	t.Logf("sound to phone: ok=%v err=%v", ar["ok"], ar["err"])
	c.request(M{"t": "aud", "on": false}, nil)

	// recording: three seconds of the screen, as an MP4
	if os.Getenv("PCR_TEST_RECORD") != "" {
		rs := c.ask(M{"t": "rec.start", "display": 0})
		if rs["ok"] != true {
			if bin, err := ffmpegPath(func(int) {}); err == nil {
				out, _ := exec.Command(bin, "-hide_banner", "-h", "demuxer=gdigrab").CombinedOutput()
				t.Logf("recorder options:\n%s", out)
				for i, v := range [][]string{
					{"-thread_queue_size", "512", "-f", "gdigrab", "-framerate", "30", "-i", "desktop"},
					{"-f", "gdigrab", "-framerate", "30", "-draw_mouse", "1", "-i", "desktop"},
					{"-f", "gdigrab", "-framerate", "30", "-offset_x", "0", "-offset_y", "0", "-i", "desktop"},
					{"-f", "gdigrab", "-framerate", "30", "-video_size", "1024x768", "-i", "desktop"},
					{"-f", "gdigrab", "-framerate", "30", "-offset_x", "0", "-offset_y", "0", "-video_size", "1024x768", "-i", "desktop"},
				} {
					args := append([]string{"-hide_banner", "-loglevel", "error", "-y"}, v...)
					args = append(args, "-t", "1", filepath.Join(t.TempDir(), fmt.Sprintf("probe%d.mp4", i)))
					out, err := exec.Command(bin, args...).CombinedOutput()
					t.Logf("variant %d %v: err=%v %s", i, v, err, out)
				}
			}
			if b, err := os.ReadFile(filepath.Join(tmp, "agent.log")); err == nil {
				t.Logf("agent log: %s", b)
			}
			t.Fatalf("recording would not start: %v", rs["err"])
		}
		time.Sleep(3 * time.Second)
		stop := c.request(M{"t": "rec.stop"}, nil)
		mp4 := c.blob(M{"t": "dl", "path": stop["path"], "temp": true})
		t.Logf("recording: %v seconds, %d KB", stop["secs"], len(mp4)/1024)
		if len(mp4) < 8 || string(mp4[4:8]) != "ftyp" {
			t.Fatal("recording is not an MP4")
		}
		time.Sleep(300 * time.Millisecond)
		if _, err := os.Stat(stop["path"].(string)); err == nil {
			t.Error("the recording was not removed from the PC after sending")
		}
	}

	// clipboard, including non-Latin text
	want := "PC Remote ✓ বাংলা লেখা"
	c.request(M{"t": "clip.set", "text": want}, nil)
	if got := c.request(M{"t": "clip.get"}, nil)["text"]; got != want {
		t.Fatalf("clipboard: got %q", got)
	}

	// files: roots, upload, list, download
	roots := c.request(M{"t": "ls", "path": ""}, nil)["entries"].([]any)
	t.Logf("%d roots", len(roots))
	if len(roots) == 0 {
		t.Fatal("no drives listed")
	}
	data := bytes.Repeat([]byte("0123456789abcdef"), 40000) // 640 KB = 3 chunks
	c.request(M{"t": "ul.start", "ul": "u1", "dir": tmp, "name": "ছবি test.bin", "size": len(data)}, nil)
	for off := 0; off < len(data); off += chunkSize {
		end := min(off+chunkSize, len(data))
		c.request(M{"t": "ul.chunk", "ul": "u1", "last": end == len(data)}, data[off:end])
	}
	saved, err := os.ReadFile(filepath.Join(tmp, "ছবি test.bin"))
	if err != nil || !bytes.Equal(saved, data) {
		t.Fatalf("uploaded file differs: %v", err)
	}
	head := c.request(M{"t": "dl", "path": filepath.Join(tmp, "ছবি test.bin")}, nil)
	var got []byte
	for {
		m, p := c.until(func(m M) bool { return m["t"] == "dl.chunk" })
		got = append(got, p...)
		if m["last"] == true {
			break
		}
		c.send(M{"t": "dl.ack", "dl": head["dl"]}, nil)
	}
	if !bytes.Equal(got, data) {
		t.Fatal("downloaded file differs")
	}

	// command and process list
	out := c.request(M{"t": "run", "cmd": "echo hello-from-pc"}, nil)["out"].(string)
	if !strings.Contains(out, "hello-from-pc") {
		t.Fatalf("command output: %q", out)
	}
	procs := c.request(M{"t": "ps"}, nil)["procs"].([]any)
	t.Logf("%d process groups on %s", len(procs), runtime.GOOS)
	if len(procs) == 0 {
		t.Fatal("no processes listed")
	}

	// 3.4: smooth video (H.264) — needs ffmpeg, which the recording test fetched
	if os.Getenv("PCR_TEST_RECORD") != "" {
		r := c.request(M{"t": "screen", "on": true, "maxW": 1280, "q": 55, "display": 0, "codec": "h264"}, nil)
		if r["codec"] != "h264" {
			t.Fatalf("smooth video did not start: %v", r)
		}
		keys, frames, bytesIn := 0, 0, 0
		deadline := time.Now().Add(4 * time.Second)
		for time.Now().Before(deadline) {
			m, p := c.until(func(m M) bool { return m["t"] == "vf" })
			if frames == 0 && (m["key"] != true || !bytes.HasPrefix(p, []byte{0, 0, 0, 1, 9})) {
				t.Fatalf("first video frame is not a key frame with a delimiter: key=%v % x", m["key"], p[:min(8, len(p))])
			}
			if m["key"] == true {
				keys++
			}
			frames++
			bytesIn += len(p)
			c.send(M{"t": "ack"}, nil)
		}
		t.Logf("smooth video: %d frames (%d key) in 4 s, %d KB, %vx%v", frames, keys, bytesIn/1024, r["w"], r["h"])
		if frames < 30 {
			t.Fatalf("too few video frames: %d", frames)
		}
		c.request(M{"t": "screen", "on": false}, nil)
	}

	// 3.4: small picture for the devices overview
	sn := c.request(M{"t": "snap", "w": 320}, nil)
	if jb, err := base64.StdEncoding.DecodeString(sn["jpg"].(string)); err != nil || len(jb) < 500 {
		t.Fatalf("snap: %v (%d bytes)", err, len(jb))
	}

	// 3.5: the drawing tablet finds the monitor of the program in front; two-finger canvas gestures
	ti := c.request(M{"t": "tab.info"}, nil)
	t.Logf("tablet info: display=%v app=%v title=%v displays=%v ink=%v", ti["display"], ti["app"], ti["title"], ti["displays"], ti["ink"])
	if n, _ := ti["displays"].(float64); int(n) != len(ds) {
		t.Fatalf("tablet info counts %v monitors, expected %d", ti["displays"], len(ds))
	}
	c.send(M{"t": "tg", "a": "pan.start", "x": 0.5, "y": 0.5, "display": 0}, nil)
	c.send(M{"t": "tg", "a": "pan.move", "x": 0.55, "y": 0.5, "display": 0}, nil)
	c.send(M{"t": "tg", "a": "pan.end", "x": 0.6, "y": 0.5, "display": 0}, nil)
	c.send(M{"t": "tg", "a": "zoom", "x": 0.5, "y": 0.5, "display": 0, "steps": 1}, nil)
	c.request(M{"t": "ping"}, nil)
	if px, py := cursorPos(); abs(px-(ds[0].X+int(0.5*float64(ds[0].W-1)))) > 2 || abs(py-(ds[0].Y+int(0.5*float64(ds[0].H-1)))) > 2 {
		t.Errorf("canvas gesture: pointer at %d,%d", px, py)
	}

	// 3.6: part of a monitor, and all monitors together
	c.request(M{"t": "screen", "on": true, "maxW": 4000, "q": 50, "display": 0, "rect": []float64{0.25, 0.25, 0.5, 0.5}}, nil)
	fm, _ = c.until(func(m M) bool { return m["t"] == "frame" })
	c.send(M{"t": "ack"}, nil)
	if int(fm["sw"].(float64)) != ds[0].W/2 {
		t.Errorf("area stream: %v wide, expected %d", fm["sw"], ds[0].W/2)
	}
	c.request(M{"t": "screen", "on": true, "maxW": 4000, "q": 50, "display": -1}, nil)
	fm, _ = c.until(func(m M) bool { return m["t"] == "frame" && m["display"] == -1.0 })
	c.send(M{"t": "ack"}, nil)
	t.Logf("all monitors: %vx%v (screens: %v)", fm["sw"], fm["sh"], ds)
	c.request(M{"t": "screen", "on": false}, nil)
	if os.Getenv("PCR_TEST_RECORD") != "" {
		r := c.request(M{"t": "screen", "on": true, "maxW": 1280, "q": 55, "display": 0, "codec": "h264", "fps": 60, "rect": []float64{0, 0, 0.5, 0.5}}, nil)
		t.Logf("smooth video, 60 fps, part of the screen: %v", r)
		if r["codec"] != "h264" || r["fps"] != 60.0 {
			t.Errorf("60 fps area video did not start: %v", r)
		} else {
			n := 0
			end := time.Now().Add(3 * time.Second)
			for time.Now().Before(end) {
				c.until(func(m M) bool { return m["t"] == "vf" })
				c.send(M{"t": "ack"}, nil)
				n++
			}
			t.Logf("encoder %v: %d frames in 3 s", r["enc"], n)
		}
		c.request(M{"t": "screen", "on": false}, nil)
	}

	// 3.6: timers (set, list, remove — not run: that would shut the test machine down)
	if r := c.ask(M{"t": "sched.set", "task": M{"action": "shutdown", "kind": "once", "at": time.Now().Add(-time.Hour).UnixMilli(), "on": true}}); r["ok"] == true {
		t.Error("a timer in the past was accepted")
	}
	tk := c.request(M{"t": "sched.set", "task": M{"action": "sleep", "kind": "daily", "time": "03:30", "days": []int{1, 2, 3, 4, 5}, "on": true}}, nil)["task"].(map[string]any)
	c.request(M{"t": "sched.set", "task": M{"action": "shutdown", "kind": "once", "at": time.Now().Add(time.Hour).UnixMilli(), "on": false}}, nil)
	tasks := c.request(M{"t": "sched.list"}, nil)["tasks"].([]any)
	if len(tasks) != 2 {
		t.Fatalf("timers: %v", tasks)
	}
	c.request(M{"t": "sched.del", "item": tk["id"]}, nil)
	if n := len(c.request(M{"t": "sched.list"}, nil)["tasks"].([]any)); n != 1 {
		t.Errorf("timer was not removed: %d left", n)
	}

	// 3.6: the phone's microphone (needs a virtual cable on the PC)
	mr := c.ask(M{"t": "mic.start", "rate": 48000})
	t.Logf("microphone: ok=%v device=%v err=%v", mr["ok"], mr["device"], mr["err"])
	if mr["ok"] == true {
		c.send(M{"t": "mic"}, make([]byte, 4800))
		c.request(M{"t": "mic.stop"}, nil)
	} else if mr["err"] != "no virtual cable" {
		t.Errorf("microphone: unexpected error %v", mr["err"])
	}

	// 3.4: laser pointer
	c.request(M{"t": "laser", "a": "move", "x": 0.5, "y": 0.5, "display": 0}, nil)
	time.Sleep(300 * time.Millisecond)
	if lx, ly, on := laserState(); !on || abs(lx-(ds[0].X+ds[0].W/2)) > 2 || abs(ly-(ds[0].Y+ds[0].H/2)) > 2 {
		t.Fatalf("laser: %d,%d visible=%v", lx, ly, on)
	}
	c.request(M{"t": "laser", "a": "off"}, nil)

	// 3.4: a new phone must be allowed; a denied one is turned away; view-only phones cannot control
	os.Setenv("PCR_APPROVE", "no")
	d := dial(t, url, code)
	if r := d.ask(M{"t": "hi", "client": "phone-denied", "name": "Stranger"}); r["ok"] == true {
		t.Fatal("a denied phone was let in")
	}
	d.ws.Close()
	os.Setenv("PCR_APPROVE", "allow")
	v := dial(t, url, code)
	if r := v.ask(M{"t": "hi", "client": "phone-1", "name": "Test phone"}); r["ok"] != true {
		t.Fatalf("an allowed phone was refused: %v", r["err"])
	}
	if err := phoneChange("phone-1", ptrBool(true), false); err != nil {
		t.Fatal(err)
	}
	v.until(func(m M) bool { return m["t"] == "view" && m["on"] == true })
	if r := v.ask(M{"t": "key", "k": "a"}); r["err"] != "view only" {
		t.Fatalf("view-only phone could press a key: %v", r)
	}
	v.request(M{"t": "info"}, nil)
	v.ws.Close()
	os.Setenv("PCR_APPROVE", "no")
	q := dial(t, url, code) // already allowed: no question
	if r := q.ask(M{"t": "hi", "client": "phone-1", "name": "Test phone"}); r["ok"] != true || r["view"] != true {
		t.Fatalf("a known phone was asked again or lost view-only: %v", r)
	}
	q.ws.Close()
	os.Setenv("PCR_APPROVE", "allow")
	time.Sleep(300 * time.Millisecond)
	hist := c.request(M{"t": "hist"}, nil)["items"].([]any)
	results := map[string]bool{}
	for _, h := range hist {
		results[h.(map[string]any)["result"].(string)] = true
	}
	if !results["denied"] || !results["view only"] || !results["allowed"] {
		t.Fatalf("connection history incomplete: %v", results)
	}
	t.Logf("history: %d entries", len(hist))
}

func ptrBool(b bool) *bool { return &b }
