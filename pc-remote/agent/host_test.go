//go:build hosttest

package main

// Checks a phone that is sharing its screen (the Android side of the app).
//   PCR_HOST=127.0.0.1:47700 PCR_CODE=XXXX-… go test -tags hosttest -run Host -v .

import (
	"bytes"
	"image/jpeg"
	"os"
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

	frame := func(name string) {
		c.request(M{"t": "screen", "on": true, "maxW": 720, "q": 70}, nil)
		fm, jpg := c.until(func(m M) bool { return m["t"] == "frame" })
		c.send(M{"t": "ack"}, nil)
		c.request(M{"t": "screen", "on": false}, nil)
		img, err := jpeg.Decode(bytes.NewReader(jpg))
		if err != nil {
			t.Fatalf("frame is not a JPEG: %v", err)
		}
		t.Logf("%s: %dx%d, %d bytes, screen %vx%v", name, img.Bounds().Dx(), img.Bounds().Dy(), len(jpg), fm["sw"], fm["sh"])
		if img.Bounds().Dx() < 200 || len(jpg) < 1500 {
			t.Fatal("frame looks empty")
		}
		if dir := os.Getenv("PCR_OUT"); dir != "" {
			os.WriteFile(dir+"/"+name+".jpg", jpg, 0o644)
		}
	}
	frame("1-start")

	// Go to the home screen, then swipe up (opens the app drawer on a stock launcher).
	c.send(M{"t": "key", "k": "home"}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2 * time.Second)
	frame("2-home")
	c.send(M{"t": "g", "strokes": []M{{"pts": [][]float64{{0.5, 0.8}, {0.5, 0.6}, {0.5, 0.4}, {0.5, 0.2}}, "start": 0, "dur": 250}}}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2500 * time.Millisecond)
	frame("3-after-swipe")
	c.send(M{"t": "key", "k": "notifications"}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2 * time.Second)
	frame("4-notifications")
	c.send(M{"t": "key", "k": "home"}, nil)
	c.request(M{"t": "ping"}, nil)
}
