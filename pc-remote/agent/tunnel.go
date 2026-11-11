package main

import (
	"bufio"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"sync"
	"time"
)

// The internet tunnel lets the phone reach this PC from another network without
// router changes or a rented server. It uses Cloudflare's free "quick tunnel":
// cloudflared makes an outgoing connection and gets a temporary https address.
// All traffic inside it is still encrypted end-to-end with the pairing key.

var tun struct {
	sync.Mutex
	url    string
	status string
	cmd    *exec.Cmd
	stop   bool
}

func tunnelURL() string    { tun.Lock(); defer tun.Unlock(); return tun.url }
func tunnelStatus() string { tun.Lock(); defer tun.Unlock(); return tun.status }
func setTunnel(url, status string) {
	tun.Lock()
	changed := tun.url != url
	tun.url, tun.status = url, status
	tun.Unlock()
	if changed {
		kickAnnounce()
	}
}

func stopTunnel() {
	tun.Lock()
	tun.stop = true
	if tun.cmd != nil && tun.cmd.Process != nil {
		tun.cmd.Process.Kill()
	}
	tun.Unlock()
}

func tunnelBinary() (string, error) {
	if p := os.Getenv("PCR_CLOUDFLARED"); p != "" {
		return p, nil
	}
	p := filepath.Join(dataDir(), tunnelBinaryName)
	if fi, err := os.Stat(p); err == nil && fi.Size() > 1<<20 {
		return p, nil
	}
	if tunnelDownloadURL == "" {
		return exec.LookPath("cloudflared")
	}
	setTunnel("", "downloading")
	log.Printf("downloading cloudflared…")
	c := http.Client{Timeout: 5 * time.Minute}
	res, err := c.Get(tunnelDownloadURL)
	if err != nil {
		return "", err
	}
	defer res.Body.Close()
	if res.StatusCode != 200 {
		return "", fmt.Errorf("download failed: %s", res.Status)
	}
	tmp := p + ".part"
	f, err := os.Create(tmp)
	if err != nil {
		return "", err
	}
	if _, err := io.Copy(f, res.Body); err != nil {
		f.Close()
		os.Remove(tmp)
		return "", err
	}
	f.Close()
	if err := os.Rename(tmp, p); err != nil {
		return "", err
	}
	return p, nil
}

var tunnelRe = regexp.MustCompile(`https://[a-z0-9-]+\.trycloudflare\.com`)

func runTunnel(port int) {
	wait := 5 * time.Second
	for {
		tun.Lock()
		stop := tun.stop
		tun.Unlock()
		if stop {
			return
		}
		bin, err := tunnelBinary()
		if err != nil {
			log.Printf("tunnel: %v", err)
			setTunnel("", "error")
			time.Sleep(time.Minute)
			continue
		}
		setTunnel("", "starting")
		cmd := exec.Command(bin, "tunnel", "--no-autoupdate", "--url", fmt.Sprintf("http://127.0.0.1:%d", port))
		childAttrs(cmd)
		stderr, _ := cmd.StderrPipe()
		if err := cmd.Start(); err != nil {
			log.Printf("tunnel start: %v", err)
			setTunnel("", "error")
			time.Sleep(time.Minute)
			continue
		}
		tun.Lock()
		tun.cmd = cmd
		tun.Unlock()
		started := time.Now()
		dead := make(chan struct{})
		go func() {
			sc := bufio.NewScanner(stderr)
			sc.Buffer(make([]byte, 64<<10), 1<<20)
			for sc.Scan() {
				if tunnelURL() == "" {
					if u := tunnelRe.FindString(sc.Text()); u != "" {
						log.Printf("tunnel ready: %s", u)
						setTunnel(u, "ready")
					}
				}
			}
			close(dead)
		}()
		go tunnelWatch(cmd, dead)
		<-dead
		cmd.Wait()
		setTunnel("", "restarting")
		if time.Since(started) > 5*time.Minute {
			wait = 5 * time.Second
		} else if wait < 2*time.Minute {
			wait *= 2
		}
		time.Sleep(wait)
	}
}

// tunnelWatch restarts the tunnel if its public address stops answering
// (quick tunnels can silently expire, e.g. after the PC wakes from sleep).
func tunnelWatch(cmd *exec.Cmd, dead chan struct{}) {
	c := http.Client{Timeout: 15 * time.Second}
	fails := 0
	for {
		select {
		case <-dead:
			return
		case <-time.After(2 * time.Minute):
		}
		u := tunnelURL()
		if u == "" {
			fails++
		} else if res, err := c.Get(u + "/health"); err != nil || res.StatusCode != 200 {
			fails++
			if err == nil {
				res.Body.Close()
			}
		} else {
			res.Body.Close()
			fails = 0
		}
		if fails >= 3 {
			log.Printf("tunnel not responding, restarting")
			cmd.Process.Kill()
			return
		}
	}
}
