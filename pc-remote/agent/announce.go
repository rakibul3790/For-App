package main

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"
	"sync/atomic"
	"time"
)

// Presence: the PC regularly posts an encrypted note ("I am on, reach me at …")
// to a rendezvous channel whose name is derived from the pairing code. The
// phone reads it to find the PC from any network, and to notify when it boots.

var announceKick = make(chan struct{}, 1)
var announceOK atomic.Bool

func kickAnnounce() {
	select {
	case announceKick <- struct{}{}:
	default:
	}
}
func lastAnnounceOK() bool { return announceOK.Load() }

func publish(kind string) error {
	c := cfg.get()
	k := deriveKeys(c.Code)
	body, _ := json.Marshal(M{"v": 1, "name": c.Name, "lan": lanAddrs(), "tunnel": tunnelURL(),
		"ts": time.Now().Unix(), "kind": kind})
	sealed, err := sealAnnounce(k.announce, body)
	if err != nil {
		return err
	}
	req, _ := http.NewRequest("POST", strings.TrimRight(c.Ntfy, "/")+"/"+k.topic, strings.NewReader(sealed))
	req.Header.Set("Title", kind)
	cl := http.Client{Timeout: 20 * time.Second}
	res, err := cl.Do(req)
	if err != nil {
		return err
	}
	res.Body.Close()
	if res.StatusCode != 200 {
		return &httpErr{res.Status}
	}
	return nil
}

type httpErr struct{ s string }

func (e *httpErr) Error() string { return "rendezvous: " + e.s }

func announceLoop() {
	// "boot" makes the phone show a notification; a manual restart long after
	// Windows started is only a quiet "start".
	kind := "start"
	if uptimeSeconds() < 15*60 {
		kind = "boot"
	}
	retry := 5 * time.Second
	for {
		err := publish(kind)
		announceOK.Store(err == nil)
		var wait time.Duration
		if err != nil {
			log.Printf("announce: %v", err)
			wait = retry // at boot the network may not be up yet
			if retry < 2*time.Minute {
				retry *= 2
			}
		} else {
			kind = "beat"
			retry = 5 * time.Second
			wait = 10 * time.Minute
		}
		select {
		case <-announceKick:
			time.Sleep(500 * time.Millisecond)
		case <-time.After(wait):
		}
	}
}
