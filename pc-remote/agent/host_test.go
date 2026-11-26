//go:build hosttest

package main

// Checks a phone that is sharing its screen (the Android side of the app).
//   PCR_HOST=127.0.0.1:47700 PCR_CODE=XXXX-… go test -tags hosttest -run Host -v .
// Optional: PCR_RELAY=127.0.0.1:47600 PCR_RELAY_KEY=<hex> PCR_RELAY_FOR_PHONE=ws://10.0.2.2:47600
// also checks reaching the phone through a PC's relay.

import (
	"bytes"
	"encoding/hex"
	"image"
	"image/jpeg"
	"image/png"
	"os"
	"strings"
	"testing"
	"time"
)

func TestHost(t *testing.T) {
	addr, code := os.Getenv("PCR_HOST"), os.Getenv("PCR_CODE")
	if addr == "" || code == "" {
		t.Skip("PCR_HOST / PCR_CODE not set")
	}
	url := "ws://" + addr + "/ws"
	if c := dial(t, url, "AAAA-BBBB-CCCC-DDDD"); c != nil {
		t.Fatal("wrong code was accepted")
	}
	c := dial(t, url, code)
	if c == nil {
		t.Fatal("correct code was rejected")
	}
	defer c.ws.Close()

	r := c.request(M{"t": "info"}, nil)
	info := r["info"].(map[string]any)
	t.Logf("kind=%v os=%v name=%v battery=%v displays=%v caps=%v", r["kind"], info["os"], info["host"], info["battery"], info["displays"], r["caps"])
	if r["kind"] != "android" {
		t.Fatalf("kind = %v", r["kind"])
	}

	var prev image.Image
	// frame fetches one picture and reports how much of it differs from the previous one.
	frameOn := func(c *client, name string) float64 {
		c.request(M{"t": "screen", "on": true, "maxW": 720, "q": 70}, nil)
		fm, jpg := c.until(func(m M) bool { return m["t"] == "frame" })
		c.send(M{"t": "ack"}, nil)
		c.request(M{"t": "screen", "on": false}, nil)
		img, err := jpeg.Decode(bytes.NewReader(jpg))
		if err != nil {
			t.Fatalf("frame is not a JPEG: %v", err)
		}
		if img.Bounds().Dx() < 200 || len(jpg) < 1500 {
			t.Fatal("frame looks empty")
		}
		if dir := os.Getenv("PCR_OUT"); dir != "" {
			os.WriteFile(dir+"/"+name+".jpg", jpg, 0o644)
		}
		changed := 1.0
		if prev != nil && prev.Bounds() == img.Bounds() {
			diff, total := 0, 0
			b := img.Bounds()
			for y := b.Min.Y; y < b.Max.Y; y += 4 {
				for x := b.Min.X; x < b.Max.X; x += 4 {
					r1, g1, b1, _ := prev.At(x, y).RGBA()
					r2, g2, b2, _ := img.At(x, y).RGBA()
					if abs(int(r1>>8)-int(r2>>8))+abs(int(g1>>8)-int(g2>>8))+abs(int(b1>>8)-int(b2>>8)) > 60 {
						diff++
					}
					total++
				}
			}
			changed = float64(diff) / float64(total)
		}
		prev = img
		t.Logf("%s: %dx%d of screen %vx%v, %.0f%% of the picture changed", name, img.Bounds().Dx(), img.Bounds().Dy(), fm["sw"], fm["sh"], changed*100)
		return changed
	}
	frame := func(name string) float64 { return frameOn(c, name) }
	key := func(k string) {
		c.send(M{"t": "key", "k": k}, nil)
		c.request(M{"t": "ping"}, nil)
		time.Sleep(2 * time.Second)
	}
	key("notifications") // start from something that is not the home screen
	time.Sleep(1500 * time.Millisecond)
	frame("1-start")

	key("home")
	if frame("2-home") < 0.05 { // the slow emulator may not have opened the shade yet: once more
		key("notifications")
		time.Sleep(2500 * time.Millisecond)
		frame("2b-shade")
		key("home")
		if frame("2c-home") < 0.05 {
			t.Error("the Home button did not change the screen: control is not working")
		}
	}

	// A recorded swipe up (opens the app drawer on a stock launcher).
	c.send(M{"t": "g", "strokes": []M{{"pts": [][]float64{{0.5, 0.8}, {0.5, 0.6}, {0.5, 0.4}, {0.5, 0.2}}, "start": 0, "dur": 250}}}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2500 * time.Millisecond)
	if frame("3-after-swipe") < 0.05 {
		t.Error("the swipe did not change the screen: gestures are not working")
	}

	key("home")
	frame("4-home-again")

	// A live touch: finger down, moved step by step, finger up.
	c.send(M{"t": "gs", "a": "down", "x": 0.5, "y": 0.8}, nil)
	for y := 0.76; y > 0.22; y -= 0.04 {
		time.Sleep(25 * time.Millisecond)
		c.send(M{"t": "gs", "a": "move", "x": 0.5, "y": y}, nil)
	}
	c.send(M{"t": "gs", "a": "up", "x": 0.5, "y": 0.2}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2500 * time.Millisecond)
	if frame("5-after-live-swipe") < 0.05 {
		t.Error("the live swipe did not change the screen")
	}

	key("notifications")
	if frame("6-notifications") < 0.05 {
		t.Error("opening notifications did not change the screen")
	}
	key("home")

	// Tapping something reports its name (shown at the top of the main phone's screen).
	label := ""
	for _, x := range []float64{0.115, 0.36, 0.64, 0.885, 0.5} {
		for _, y := range []float64{0.915, 0.80} {
			if label != "" {
				break
			}
			c.send(M{"t": "gs", "a": "down", "x": x, "y": y}, nil)
			time.Sleep(60 * time.Millisecond)
			c.send(M{"t": "gs", "a": "up", "x": x, "y": y}, nil)
			c.id++
			id := float64(c.id)
			c.send(M{"t": "ping", "id": c.id}, nil)
			c.until(func(m M) bool {
				if m["t"] == "tap" {
					label, _ = m["label"].(string)
				}
				return m["re"] == id
			})
			time.Sleep(1500 * time.Millisecond)
			key("home")
		}
	}
	t.Logf("tapped label: %q", label)
	if label == "" {
		t.Error("tapping icons never reported a name")
	}

	// Clipboard and files
	c.request(M{"t": "clip.set", "text": "from the main phone ✓"}, nil)
	ls := c.request(M{"t": "ls", "path": ""}, nil)
	roots := ls["entries"].([]any)
	t.Logf("file roots: %d (storage at %v)", len(roots), ls["root"])
	if len(roots) == 0 {
		t.Fatal("no storage listed")
	}
	dir := ls["root"].(string) + "/Download"
	data := bytes.Repeat([]byte("pc-remote-file-test-"), 20000) // 400 KB = 2 chunks
	c.request(M{"t": "ul.start", "ul": "u1", "dir": dir, "name": "pcr-test.bin", "size": len(data)}, nil)
	for off := 0; off < len(data); off += chunkSize {
		end := min(off+chunkSize, len(data))
		c.request(M{"t": "ul.chunk", "ul": "u1", "last": end == len(data)}, data[off:end])
	}
	found := ""
	for _, e := range c.request(M{"t": "ls", "path": dir}, nil)["entries"].([]any) {
		if n := e.(map[string]any)["name"].(string); strings.HasPrefix(n, "pcr-test") {
			found = e.(map[string]any)["path"].(string)
		}
	}
	if found == "" {
		t.Fatal("uploaded file is not in the Download folder")
	}
	head := c.request(M{"t": "dl", "path": found}, nil)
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
		t.Fatalf("downloaded file differs (%d of %d bytes)", len(got), len(data))
	}
	t.Logf("file sent to the phone and read back: %d bytes", len(got))

	// 3.2: screenshots at full resolution, recording, copy history, recent files, apps, refresh, sound
	for _, req := range []M{{"t": "shot"}, {"t": "shot", "rect": []float64{0.25, 0.25, 0.5, 0.5}}} {
		b := c.blob(req)
		img, err := png.Decode(bytes.NewReader(b))
		if err != nil {
			t.Fatalf("phone screenshot is not a PNG: %v", err)
		}
		t.Logf("phone screenshot %v: %dx%d, %d KB", req["rect"], img.Bounds().Dx(), img.Bounds().Dy(), len(b)/1024)
		if _, part := req["rect"]; !part && img.Bounds().Dx() < 1000 {
			t.Error("phone screenshot is not at full resolution")
		}
	}
	c.request(M{"t": "rec.start"}, nil)
	for _, k := range []string{"notifications", "home", "recents", "home"} {
		time.Sleep(800 * time.Millisecond)
		c.send(M{"t": "key", "k": k}, nil)
	}
	time.Sleep(time.Second)
	stop := c.request(M{"t": "rec.stop"}, nil)
	mp4 := c.blob(M{"t": "dl", "path": stop["path"], "temp": true})
	t.Logf("phone recording: %v s, %d KB", stop["secs"], len(mp4)/1024)
	if len(mp4) < 8 || string(mp4[4:8]) != "ftyp" {
		t.Error("phone recording is not an MP4")
	}
	c.request(M{"t": "clip.set", "text": "copied for the history"}, nil)
	hist := c.request(M{"t": "clip.list"}, nil)["items"].([]any)
	t.Logf("phone copy history: %d items", len(hist))
	if len(hist) == 0 || hist[0].(map[string]any)["text"] != "copied for the history" {
		t.Error("copy history is missing the sent text")
	}
	recent := c.ask(M{"t": "recent"})
	if items, ok := recent["items"].([]any); ok {
		t.Logf("recent files: %d", len(items))
	} else {
		t.Logf("recent files: %v", recent["err"])
	}
	apps := c.request(M{"t": "qa.apps"}, nil)["apps"].([]any)
	t.Logf("apps on the phone: %d", len(apps))
	if len(apps) == 0 {
		t.Error("no apps listed")
	}
	if ic, _ := c.request(M{"t": "qa.icon", "app": "com.android.settings"}, nil)["icon"].(string); !strings.HasPrefix(ic, "data:image/png") {
		t.Error("no app logo")
	}
	if r := c.ask(M{"t": "qa.run", "kind": "app", "app": "com.android.settings"}); r["ok"] != true {
		t.Errorf("opening an app: %v", r["err"])
	}
	var det M
	for try := 0; try < 4; try++ { // the slow emulator may still be opening it
		time.Sleep(2500 * time.Millisecond)
		det = c.ask(M{"t": "qa.detect"})
		if det["app"] == "com.android.settings" {
			break
		}
	}
	t.Logf("app in front: kind=%v app=%v name=%v err=%v", det["kind"], det["app"], det["name"], det["err"])
	if det["app"] != "com.android.settings" {
		t.Error("the opened app was not detected in front")
	}
	frame("8-settings-opened")
	c.request(M{"t": "refresh"}, nil)
	snd := c.ask(M{"t": "aud", "on": true})
	t.Logf("sound to the main phone: ok=%v err=%v", snd["ok"], snd["err"])
	c.request(M{"t": "aud", "on": false}, nil)
	key("home")

	// 3.4: who connected, a small picture, and smooth video from the phone's encoder
	if r := c.ask(M{"t": "hi", "client": "test-main-phone", "name": "Test main phone"}); r["ok"] != true {
		t.Fatalf("hi: %v", r["err"])
	}
	conns := c.request(M{"t": "hist"}, nil)["items"].([]any)
	if len(conns) == 0 || conns[0].(map[string]any)["name"] != "Test main phone" {
		t.Errorf("connection history: %v", conns)
	}
	sn := c.request(M{"t": "snap", "w": 300}, nil)
	t.Logf("snap: %vx%v, %d base64 chars", sn["w"], sn["h"], len(sn["jpg"].(string)))
	vr := c.request(M{"t": "screen", "on": true, "maxW": 720, "q": 55, "codec": "h264"}, nil)
	t.Logf("smooth video: %v", vr)
	if vr["codec"] == "h264" {
		frames, keys, size := 0, 0, 0
		c.send(M{"t": "key", "k": "recents"}, nil) // something moving on the screen (not waiting for the answer: frames keep coming)
		end := time.Now().Add(4 * time.Second)
		for time.Now().Before(end) {
			m, p := c.until(func(m M) bool { return m["t"] == "vf" })
			if frames == 0 && m["key"] != true {
				t.Fatal("the first video frame is not a key frame")
			}
			if m["key"] == true {
				keys++
				if !bytes.Contains(p[:min(len(p), 64)], []byte{0, 0, 1, 0x67}) && !bytes.Contains(p[:min(len(p), 64)], []byte{0, 0, 1, 0x27}) {
					t.Errorf("key frame without sequence header: % x", p[:min(len(p), 16)])
				}
			}
			frames++
			size += len(p)
			c.send(M{"t": "ack"}, nil)
			if frames == 3 {
				c.send(M{"t": "key", "k": "home"}, nil)
			}
		}
		t.Logf("smooth video: %d frames (%d key), %d KB", frames, keys, size/1024)
		if frames < 2 {
			t.Error("too few video frames")
		}
	} else {
		t.Error("the phone did not start smooth video")
	}
	c.request(M{"t": "screen", "on": false}, nil)

	// Reaching the phone through a PC's relay, as when it is on another network.
	relay, rkeyHex := os.Getenv("PCR_RELAY"), os.Getenv("PCR_RELAY_KEY")
	if relay == "" || rkeyHex == "" {
		return
	}
	rkey, _ := hex.DecodeString(rkeyHex)
	c.request(M{"t": "relay.set", "base": "http://127.0.0.1:9", "topic": "none", "akey": "00", "rkey": rkeyHex, "url": "", "lan": []string{os.Getenv("PCR_RELAY_FOR_PHONE")}}, nil)
	room := deriveKeys(code).room
	relayURL := "ws://" + relay + "/relay?room=" + room + "&role=client&auth=" + hex.EncodeToString(mac(rkey, "relay|"+room+"|client"))
	var rc *client
	for i := 0; i < 30 && rc == nil; i++ {
		time.Sleep(2 * time.Second)
		rc = tryDial(relayURL, code, t)
	}
	if rc == nil {
		t.Fatal("the phone never appeared on the relay")
	}
	defer rc.ws.Close()
	ri := rc.request(M{"t": "info"}, nil)
	t.Logf("through the relay: kind=%v", ri["kind"])
	prev = nil
	frameOn(rc, "7-through-relay")
}
