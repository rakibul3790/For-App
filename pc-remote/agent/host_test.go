//go:build hosttest

package main

// Checks a phone that is sharing its screen (the Android side of the app).
//   PCR_HOST=127.0.0.1:47700 PCR_CODE=XXXX-… go test -tags hosttest -run Host -v .

import (
	"bytes"
	"image"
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

	var prev image.Image
	// frame fetches one picture and reports how much of it differs from the previous one.
	frame := func(name string) float64 {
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
		t.Logf("%s: %.0f%% of the picture changed", name, changed*100)
		return changed
	}
	frame("1-start")

	// Go to the home screen, then swipe up (opens the app drawer on a stock launcher).
	c.send(M{"t": "key", "k": "home"}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2 * time.Second)
	if frame("2-home") < 0.05 {
		t.Error("the Home button did not change the screen: control is not working")
	}
	c.send(M{"t": "g", "strokes": []M{{"pts": [][]float64{{0.5, 0.8}, {0.5, 0.6}, {0.5, 0.4}, {0.5, 0.2}}, "start": 0, "dur": 250}}}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2500 * time.Millisecond)
	if frame("3-after-swipe") < 0.05 {
		t.Error("the swipe did not change the screen: gestures are not working")
	}
	c.send(M{"t": "key", "k": "notifications"}, nil)
	c.request(M{"t": "ping"}, nil)
	time.Sleep(2 * time.Second)
	if frame("4-notifications") < 0.05 {
		t.Error("opening notifications did not change the screen")
	}
	c.send(M{"t": "key", "k": "home"}, nil)
	c.request(M{"t": "ping"}, nil)
}
