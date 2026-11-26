//go:build smoke || hosttest

package main

// Test client that speaks the same encrypted protocol as the phone app.

import (
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"testing"
	"time"

	"github.com/gorilla/websocket"
)

type client struct {
	t       *testing.T
	ws      *websocket.Conn
	out, in *sealer
	id      int
}

func (c *client) send(meta M, payload []byte) {
	mj, _ := json.Marshal(meta)
	buf := make([]byte, 4+len(mj)+len(payload))
	binary.BigEndian.PutUint32(buf, uint32(len(mj)))
	copy(buf[4:], mj)
	copy(buf[4+len(mj):], payload)
	if err := c.ws.WriteMessage(websocket.BinaryMessage, c.out.seal(buf)); err != nil {
		c.t.Fatalf("write: %v", err)
	}
}

func (c *client) read() (M, []byte) {
	c.ws.SetReadDeadline(time.Now().Add(20 * time.Second))
	_, data, err := c.ws.ReadMessage()
	if err != nil {
		c.t.Fatalf("read: %v", err)
	}
	plain, err := c.in.open(data)
	if err != nil {
		c.t.Fatalf("decrypt: %v", err)
	}
	ml := int(binary.BigEndian.Uint32(plain))
	var meta M
	json.Unmarshal(plain[4:4+ml], &meta)
	return meta, plain[4+ml:]
}

// until reads messages until one satisfies want.
func (c *client) until(want func(M) bool) (M, []byte) {
	for i := 0; i < 500; i++ {
		m, p := c.read()
		if want(m) {
			return m, p
		}
	}
	c.t.Fatal("expected message never arrived")
	return nil, nil
}

func (c *client) request(meta M, payload []byte) M {
	c.id++
	id := float64(c.id)
	meta["id"] = c.id
	c.send(meta, payload)
	m, _ := c.until(func(m M) bool { return m["re"] == id })
	if m["ok"] != true {
		c.t.Fatalf("request %v failed: %v", meta["t"], m["err"])
	}
	return m
}

func dial(t *testing.T, url, code string) *client {
	ws, _, err := websocket.DefaultDialer.Dial(url, nil)
	if err != nil {
		t.Fatalf("dial: %v", err)
	}
	var hello struct{ T, Nonce, Name string }
	if err := ws.ReadJSON(&hello); err != nil {
		t.Fatalf("hello: %v", err)
	}
	k := deriveKeys(code)
	cnonce := randHex(16)
	ws.WriteJSON(M{"t": "auth", "cnonce": cnonce, "mac": hex.EncodeToString(mac(k.auth, "c|"+hello.Nonce+"|"+cnonce))})
	var res struct{ T, Mac string }
	if err := ws.ReadJSON(&res); err != nil {
		t.Fatalf("auth reply: %v", err)
	}
	if res.T != "ok" {
		return nil
	}
	if res.Mac != hex.EncodeToString(mac(k.auth, "s|"+hello.Nonce+"|"+cnonce)) {
		t.Fatal("server proof mismatch")
	}
	sk := k.sessionKey(hello.Nonce, cnonce)
	return &client{t: t, ws: ws, out: newSealer(sk, 2), in: newSealer(sk, 1)}
}

// ask is request without failing the test when the answer is an error.
func (c *client) ask(meta M) M {
	c.id++
	id := float64(c.id)
	meta["id"] = c.id
	c.send(meta, nil)
	m, _ := c.until(func(m M) bool { return m["re"] == id })
	return m
}

// blob fetches data sent as dl.chunk messages (screenshots, files, recordings).
func (c *client) blob(req M) []byte {
	head := c.request(req, nil)
	var data []byte
	for {
		m, p := c.until(func(m M) bool { return m["t"] == "dl.chunk" && m["dl"] == head["dl"] })
		if e, _ := m["err"].(string); e != "" {
			c.t.Fatalf("blob error: %s", e)
		}
		data = append(data, p...)
		if m["last"] == true {
			return data
		}
		c.send(M{"t": "dl.ack", "dl": head["dl"]}, nil)
	}
}

// tryDial is dial for an address that may not be ready yet: nil instead of a failed test.
func tryDial(url, code string, t *testing.T) *client {
	ws, _, err := websocket.DefaultDialer.Dial(url, nil)
	if err != nil {
		return nil
	}
	ws.SetReadDeadline(time.Now().Add(10 * time.Second))
	var hello struct{ T, Nonce, Name string }
	if ws.ReadJSON(&hello) != nil || hello.T != "hello" {
		ws.Close()
		return nil
	}
	k := deriveKeys(code)
	cnonce := randHex(16)
	ws.WriteJSON(M{"t": "auth", "cnonce": cnonce, "mac": hex.EncodeToString(mac(k.auth, "c|"+hello.Nonce+"|"+cnonce))})
	var res struct{ T, Mac string }
	if ws.ReadJSON(&res) != nil || res.T != "ok" {
		ws.Close()
		return nil
	}
	sk := k.sessionKey(hello.Nonce, cnonce)
	return &client{t: t, ws: ws, out: newSealer(sk, 2), in: newSealer(sk, 1)}
}

func abs(a int) int {
	if a < 0 {
		return -a
	}
	return a
}
