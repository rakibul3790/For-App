//go:build smoke

package main

// End-to-end check of the agent against the real operating system. Run with
//   go test -tags smoke -run Smoke -v .
// On the Windows CI machine this exercises real screen capture, mouse,
// clipboard and file transfer through the encrypted protocol.

import (
	"bytes"
	"image/jpeg"
	"net/http"
	"net/http/httptest"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
)

func TestSmoke(t *testing.T) {
	tmp := t.TempDir()
	os.Setenv("LOCALAPPDATA", tmp)
	os.Setenv("PCR_DATA", tmp)
	platformInit()
	cfg.load()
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
}
