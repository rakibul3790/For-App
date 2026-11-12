package main

import (
	"crypto/hmac"
	"encoding/hex"
	"log"
	"net"
	"net/http"
	"sync"
	"time"

	"github.com/gorilla/websocket"
)

// Relay: lets the owner's main phone reach their other phone from anywhere by
// meeting on this PC. The controlled phone connects out to /relay and waits;
// the main phone joins the same room and the PC passes messages between them.
// The PC cannot read them — they are encrypted with the phone's own pairing key.
// Only devices that hold a key derived from this PC's pairing code may use it.

type relayConn struct {
	ws *websocket.Conn
	mu sync.Mutex
}

func (c *relayConn) write(mt int, data []byte) error {
	c.mu.Lock()
	defer c.mu.Unlock()
	c.ws.SetWriteDeadline(time.Now().Add(30 * time.Second))
	return c.ws.WriteMessage(mt, data)
}

type relayRoom struct {
	host, client *relayConn
}

var (
	relayMu    sync.Mutex
	relayRooms = map[string]*relayRoom{}
)

func handleRelay(w http.ResponseWriter, r *http.Request) {
	q := r.URL.Query()
	room, role := q.Get("room"), q.Get("role")
	want := mac(deriveKeys(cfg.get().Code).relay, "relay|"+room+"|"+role)
	got, _ := hex.DecodeString(q.Get("auth"))
	if len(room) != 32 || (role != "host" && role != "client") || !hmac.Equal(want, got) {
		time.Sleep(500 * time.Millisecond)
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	ws, err := upgrader.Upgrade(w, r, nil)
	if err != nil {
		return
	}
	defer ws.Close()
	ws.SetReadLimit(8 << 20)
	me := &relayConn{ws: ws}

	relayMu.Lock()
	rm := relayRooms[room]
	if rm == nil {
		rm = &relayRoom{}
		relayRooms[room] = rm
	}
	var old *relayConn
	if role == "host" {
		old, rm.host = rm.host, me
		if rm.client != nil { // a waiting client belongs to the previous host connection
			rm.client.ws.Close()
			rm.client = nil
		}
	} else {
		if rm.host == nil {
			relayMu.Unlock()
			ws.WriteControl(websocket.CloseMessage, websocket.FormatCloseMessage(4404, "device is not waiting"), time.Now().Add(time.Second))
			return
		}
		old, rm.client = rm.client, me
	}
	host := rm.host
	relayMu.Unlock()
	if old != nil {
		old.ws.Close()
	}
	log.Printf("relay: %s joined", role)
	if role == "client" {
		host.write(websocket.TextMessage, []byte(`{"t":"relay.open"}`))
	}

	// Keep the path alive through the tunnel and notice dead peers.
	stop := make(chan struct{})
	defer close(stop)
	go func() {
		t := time.NewTicker(25 * time.Second)
		defer t.Stop()
		for {
			select {
			case <-stop:
				return
			case <-t.C:
				me.mu.Lock()
				err := ws.WriteControl(websocket.PingMessage, nil, time.Now().Add(5*time.Second))
				me.mu.Unlock()
				if err != nil {
					ws.Close()
					return
				}
			}
		}
	}()
	extend := func() { ws.SetReadDeadline(time.Now().Add(100 * time.Second)) }
	ws.SetPongHandler(func(string) error { extend(); return nil })

	for {
		extend()
		mt, data, err := ws.ReadMessage()
		if err != nil {
			break
		}
		relayMu.Lock()
		var peer *relayConn
		if role == "host" {
			peer = rm.client
		} else {
			peer = rm.host
		}
		relayMu.Unlock()
		if peer != nil && peer.write(mt, data) != nil {
			peer.ws.Close()
		}
	}

	relayMu.Lock()
	if role == "host" && rm.host == me {
		rm.host = nil
		if rm.client != nil {
			rm.client.ws.Close()
			rm.client = nil
		}
	} else if role == "client" && rm.client == me {
		rm.client = nil
		if rm.host != nil {
			go rm.host.write(websocket.TextMessage, []byte(`{"t":"relay.close"}`))
		}
	}
	if rm.host == nil && rm.client == nil {
		delete(relayRooms, room)
	}
	relayMu.Unlock()
	log.Printf("relay: %s left", role)
}

// wolTargets lists what a phone needs to wake this PC over the local network.
func wolTargets() []M {
	out := []M{}
	ifs, _ := net.Interfaces()
	for _, ifc := range ifs {
		if ifc.Flags&net.FlagUp == 0 || ifc.Flags&net.FlagLoopback != 0 || len(ifc.HardwareAddr) != 6 {
			continue
		}
		addrs, _ := ifc.Addrs()
		for _, a := range addrs {
			ipn, ok := a.(*net.IPNet)
			if !ok {
				continue
			}
			ip := ipn.IP.To4()
			if ip == nil || !ip.IsPrivate() || len(ipn.Mask) != 4 {
				continue
			}
			bc := net.IPv4(ip[0]|^ipn.Mask[0], ip[1]|^ipn.Mask[1], ip[2]|^ipn.Mask[2], ip[3]|^ipn.Mask[3])
			out = append(out, M{"mac": ifc.HardwareAddr.String(), "bcast": bc.String()})
		}
	}
	return out
}

// relayHostLoop is the controlled side of a relay: wait there, and serve one
// session each time the main phone joins. (Used by the test stand-in; the real
// phone does the same thing in the Android app.)
func relayHostLoop(base string, relayKey []byte) {
	room := deriveKeys(cfg.get().Code).room
	url := base + "/relay?room=" + room + "&role=host&auth=" + hex.EncodeToString(mac(relayKey, "relay|"+room+"|host"))
	for {
		ws, _, err := websocket.DefaultDialer.Dial(url, nil)
		if err != nil {
			time.Sleep(2 * time.Second)
			continue
		}
		for {
			ws.SetReadDeadline(time.Now().Add(100 * time.Second))
			mt, data, err := ws.ReadMessage()
			if err != nil {
				break
			}
			if mt == websocket.TextMessage && string(data) == `{"t":"relay.open"}` {
				serveSession(ws, "relay", "remote")
				break // one session per connection: reconnect and wait again
			}
		}
		ws.Close()
		time.Sleep(300 * time.Millisecond)
	}
}
