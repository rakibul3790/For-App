package main

import (
	"archive/zip"
	"errors"
	"fmt"
	"io"
	"log"
	"net"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"strconv"
	"strings"
	"sync"
	"time"
)

// Screen recording on the PC: ffmpeg records the chosen area at full quality to an
// MP4 (with the PC's sound), which the phone then downloads. ffmpeg is fetched once,
// the first time a recording is made — only the one program, not the whole package.

const ffmpegZipURL = "https://github.com/BtbN/FFmpeg-Builds/releases/download/latest/ffmpeg-master-latest-win64-gpl.zip"

type recording struct {
	s       *session
	cmd     *exec.Cmd
	stdin   io.WriteCloser
	path    string
	started time.Time
	audioLn net.Listener
	unsub   func()
	done    chan struct{}
	err     error
}

var rec struct {
	sync.Mutex
	cur      *recording
	fetching bool
}

/* ── fetching ffmpeg ── */

// httpReaderAt reads a remote file in pieces (HTTP range requests), so archive/zip
// can pull out a single entry without downloading the whole archive.
type httpReaderAt struct {
	url  string
	size int64
	c    *http.Client
	mu   sync.Mutex
	blk  map[int64][]byte
}

const rangeBlock = 1 << 20

func newHTTPReaderAt(url string) (*httpReaderAt, error) {
	c := &http.Client{Timeout: 2 * time.Minute}
	req, _ := http.NewRequest("GET", url, nil)
	req.Header.Set("Range", "bytes=0-0")
	res, err := c.Do(req)
	if err != nil {
		return nil, err
	}
	res.Body.Close()
	if res.StatusCode != http.StatusPartialContent {
		return nil, fmt.Errorf("download server: %s", res.Status)
	}
	cr := res.Header.Get("Content-Range") // bytes 0-0/12345
	size, err := strconv.ParseInt(cr[strings.LastIndex(cr, "/")+1:], 10, 64)
	if err != nil || size <= 0 {
		return nil, errors.New("download server did not say the size")
	}
	return &httpReaderAt{url: res.Request.URL.String(), size: size, c: c, blk: map[int64][]byte{}}, nil
}

func (h *httpReaderAt) block(i int64) ([]byte, error) {
	h.mu.Lock()
	if b, ok := h.blk[i]; ok {
		h.mu.Unlock()
		return b, nil
	}
	h.mu.Unlock()
	start := i * rangeBlock
	end := min(start+rangeBlock, h.size) - 1
	var lastErr error
	for try := 0; try < 4; try++ {
		req, _ := http.NewRequest("GET", h.url, nil)
		req.Header.Set("Range", fmt.Sprintf("bytes=%d-%d", start, end))
		res, err := h.c.Do(req)
		if err != nil {
			lastErr = err
			time.Sleep(time.Second)
			continue
		}
		b, err := io.ReadAll(res.Body)
		res.Body.Close()
		if err != nil || int64(len(b)) != end-start+1 {
			lastErr = fmt.Errorf("short read (%v)", err)
			time.Sleep(time.Second)
			continue
		}
		h.mu.Lock()
		if len(h.blk) > 8 { // keep memory small: the archive is read front to back
			for k := range h.blk {
				delete(h.blk, k)
			}
		}
		h.blk[i] = b
		h.mu.Unlock()
		return b, nil
	}
	return nil, lastErr
}

func (h *httpReaderAt) ReadAt(p []byte, off int64) (int, error) {
	n := 0
	for n < len(p) && off < h.size {
		b, err := h.block(off / rangeBlock)
		if err != nil {
			return n, err
		}
		c := copy(p[n:], b[off%rangeBlock:])
		n += c
		off += int64(c)
	}
	if n < len(p) {
		return n, io.EOF
	}
	return n, nil
}

type countWriter struct {
	w     io.Writer
	n     int64
	total int64
	tick  func(pct int)
	last  int
}

func (c *countWriter) Write(p []byte) (int, error) {
	n, err := c.w.Write(p)
	c.n += int64(n)
	if pct := int(c.n * 100 / max(c.total, 1)); pct != c.last {
		c.last = pct
		c.tick(pct)
	}
	return n, err
}

// ffmpegLocal returns ffmpeg if it is already on this PC (never downloads).
func ffmpegLocal() string {
	if p := os.Getenv("PCR_FFMPEG"); p != "" {
		return p
	}
	if p, err := exec.LookPath("ffmpeg"); err == nil && ffmpegBinaryName == "ffmpeg" {
		return p
	}
	target := filepath.Join(dataDir(), ffmpegBinaryName)
	if fi, err := os.Stat(target); err == nil && fi.Size() > 10<<20 {
		return target
	}
	return ""
}

var ffmpegGetMu sync.Mutex

// ffmpegPath returns the recorder, fetching it first if needed (progress 0..100).
func ffmpegPath(progress func(pct int)) (string, error) {
	if p := ffmpegLocal(); p != "" {
		return p, nil
	}
	if ffmpegBinaryName == "ffmpeg" {
		return "", errors.New("ffmpeg is not installed")
	}
	if progress == nil {
		progress = func(int) {}
	}
	ffmpegGetMu.Lock() // one download at a time (recording and smooth video may both ask)
	defer ffmpegGetMu.Unlock()
	if p := ffmpegLocal(); p != "" {
		return p, nil
	}
	target := filepath.Join(dataDir(), ffmpegBinaryName)
	log.Printf("fetching ffmpeg…")
	ra, err := newHTTPReaderAt(ffmpegZipURL)
	if err != nil {
		return "", err
	}
	zr, err := zip.NewReader(ra, ra.size)
	if err != nil {
		return "", err
	}
	for _, f := range zr.File {
		if !strings.HasSuffix(f.Name, "/bin/ffmpeg.exe") {
			continue
		}
		rc, err := f.Open()
		if err != nil {
			return "", err
		}
		defer rc.Close()
		tmp := target + ".part"
		out, err := os.Create(tmp)
		if err != nil {
			return "", err
		}
		cw := &countWriter{w: out, total: int64(f.UncompressedSize64), tick: progress, last: -1}
		_, err = io.Copy(cw, rc)
		out.Close()
		if err != nil {
			os.Remove(tmp)
			return "", err
		}
		if err := os.Rename(tmp, target); err != nil {
			return "", err
		}
		ffmpegPrepare(target)
		return target, nil
	}
	return "", errors.New("ffmpeg was not found in the download")
}

/* ── recording ── */

func (s *session) recEvent(state string, extra M) {
	m := M{"t": "rec", "state": state}
	for k, v := range extra {
		m[k] = v
	}
	s.send(m, nil)
}

// recordStart begins a recording of a monitor, all monitors or part of one.
// Progress (fetching ffmpeg, recording started) arrives as {t:"rec"} messages.
func (s *session) recordStart(m M) error {
	rec.Lock()
	if rec.cur != nil || rec.fetching {
		rec.Unlock()
		return errors.New("a recording is already running")
	}
	rec.fetching = true
	rec.Unlock()
	defer func() { rec.Lock(); rec.fetching = false; rec.Unlock() }()

	display := int(num(m, "display"))
	if boolv(m, "all") {
		display = -1
	}
	r, err := screenBounds(display, floats(m, "rect"))
	if err != nil {
		return err
	}
	w, h := r.Dx()&^1, r.Dy()&^1
	if w < 16 || h < 16 {
		return errors.New("area too small")
	}
	bin, err := ffmpegPath(func(pct int) { s.recEvent("fetching", M{"pct": pct}) })
	if err != nil && ffmpegBinaryName == "ffmpeg" { // test stand-in without ffmpeg: pretend
		rc := &recording{s: s, path: filepath.Join(tempDir(), "Recording "+time.Now().Format("2006-01-02 15-04-05")+".mp4"), done: make(chan struct{}), started: time.Now()}
		close(rc.done)
		rec.Lock()
		rec.cur = rc
		rec.Unlock()
		s.recEvent("recording", M{"w": w, "h": h, "sound": false})
		return nil
	}
	if err != nil {
		return errors.New("could not get the recorder: " + err.Error())
	}

	rc := &recording{s: s, path: filepath.Join(tempDir(), "Recording "+time.Now().Format("2006-01-02 15-04-05")+".mp4"), done: make(chan struct{})}
	args := []string{"-hide_banner", "-loglevel", "error", "-y"}
	args = append(args, grabArgs(r.Min.X, r.Min.Y, w, h)...)

	// The PC's sound, fed to ffmpeg over a local socket (silence is filled in when nothing plays).
	pcmCh := make(chan []int16, 256)
	rate, unsub, aerr := audioSubscribe(func(pcm []int16, rate int) {
		select {
		case pcmCh <- pcm:
		default:
		}
	})
	if aerr == nil {
		for i := 0; i < 20 && rate == 0; i++ {
			time.Sleep(25 * time.Millisecond)
			rate = audioRate()
		}
		if rate == 0 {
			rate = 48000
		}
		ln, err := net.Listen("tcp", "127.0.0.1:0")
		if err == nil {
			rc.audioLn, rc.unsub = ln, unsub
			args = append(args, "-f", "s16le", "-ar", strconv.Itoa(rate), "-ac", "2", "-i", "tcp://"+ln.Addr().String())
			go feedAudio(ln, pcmCh, rate, rc.done)
		} else {
			unsub()
		}
	}
	args = append(args, "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-pix_fmt", "yuv420p")
	if rc.audioLn != nil {
		args = append(args, "-c:a", "aac", "-b:a", "160k")
	}
	args = append(args, "-movflags", "+faststart", rc.path)

	log.Printf("recording: %s %s", bin, strings.Join(args, " "))
	cmd := exec.Command(bin, args...)
	childAttrs(cmd)
	stdin, err := cmd.StdinPipe()
	if err != nil {
		rc.cleanup()
		return err
	}
	var stderr strings.Builder
	cmd.Stderr = &stderr
	if err := cmd.Start(); err != nil {
		rc.cleanup()
		return errors.New("recorder would not start: " + err.Error())
	}
	rc.cmd, rc.stdin, rc.started = cmd, stdin, time.Now()
	go func() {
		rc.err = cmd.Wait()
		if rc.err != nil && stderr.Len() > 0 {
			log.Printf("ffmpeg: %s", strings.TrimSpace(stderr.String()))
			rc.err = errors.New(strings.TrimSpace(lastLine(stderr.String())))
		}
		close(rc.done)
	}()
	select { // a recorder that cannot record exits at once
	case <-rc.done:
		rc.cleanup()
		return fmt.Errorf("recorder stopped: %v", rc.err)
	case <-time.After(1200 * time.Millisecond):
	}
	rec.Lock()
	rec.cur = rc
	rec.Unlock()
	s.recEvent("recording", M{"w": w, "h": h, "sound": rc.audioLn != nil})
	return nil
}

func lastLine(s string) string {
	s = strings.TrimSpace(s)
	if i := strings.LastIndex(s, "\n"); i >= 0 {
		return s[i+1:]
	}
	return s
}

// feedAudio writes the captured sound to ffmpeg in real time, with silence when the PC plays nothing.
func feedAudio(ln net.Listener, pcmCh chan []int16, rate int, done chan struct{}) {
	ln.(*net.TCPListener).SetDeadline(time.Now().Add(20 * time.Second))
	conn, err := ln.Accept()
	ln.Close()
	if err != nil {
		return
	}
	defer conn.Close()
	start := time.Now()
	var written int64 // frames
	buf := make([]byte, 0, rate*4)
	t := time.NewTicker(20 * time.Millisecond)
	defer t.Stop()
	for {
		select {
		case <-done:
			return
		case <-t.C:
		}
		buf = buf[:0]
	drain:
		for {
			select {
			case pcm := <-pcmCh:
				for _, v := range pcm {
					buf = append(buf, byte(v), byte(uint16(v)>>8))
				}
			default:
				break drain
			}
		}
		written += int64(len(buf) / 4)
		target := int64(time.Since(start).Seconds() * float64(rate))
		if lag := target - written; lag > int64(rate/10) {
			buf = append(buf, make([]byte, lag*4)...)
			written += lag
		}
		if len(buf) > 0 {
			conn.SetWriteDeadline(time.Now().Add(5 * time.Second))
			if _, err := conn.Write(buf); err != nil {
				return
			}
		}
	}
}

func (rc *recording) cleanup() {
	if rc.unsub != nil {
		rc.unsub()
		rc.unsub = nil
	}
	if rc.audioLn != nil {
		rc.audioLn.Close()
	}
}

// finish asks ffmpeg to stop (it then writes the end of the MP4) and waits for it.
func (rc *recording) finish() error {
	if rc.cmd == nil { // the stand-in's pretend recording
		fake := append([]byte("\x00\x00\x00\x18ftypmp42\x00\x00\x00\x00mp42isom"), make([]byte, 4000)...)
		return os.WriteFile(rc.path, fake, 0o644)
	}
	if rc.stdin != nil {
		rc.stdin.Write([]byte("q"))
		rc.stdin.Close()
	}
	select {
	case <-rc.done:
	case <-time.After(20 * time.Second):
		rc.cmd.Process.Kill()
		<-rc.done
	}
	rc.cleanup()
	return rc.err
}

// recordStop ends the recording and answers with the finished file, which the phone downloads.
func (s *session) recordStop(m M) {
	rec.Lock()
	rc := rec.cur
	if rc == nil || rc.s != s {
		rec.Unlock()
		s.reply(m, nil, errors.New("not recording"))
		return
	}
	rec.cur = nil
	rec.Unlock()
	rc.finish()
	fi, err := os.Stat(rc.path)
	if err != nil || fi.Size() < 1000 {
		os.Remove(rc.path)
		s.reply(m, nil, errors.New("the recording could not be saved"))
		return
	}
	s.reply(m, M{"path": rc.path, "size": fi.Size(), "name": filepath.Base(rc.path), "secs": int(time.Since(rc.started).Seconds())}, nil)
}

// recordAbort stops a recording whose phone has gone away and throws it away.
func (s *session) recordAbort() {
	rec.Lock()
	rc := rec.cur
	if rc == nil || rc.s != s {
		rec.Unlock()
		return
	}
	rec.cur = nil
	rec.Unlock()
	go func() {
		rc.finish()
		os.Remove(rc.path)
	}()
}
