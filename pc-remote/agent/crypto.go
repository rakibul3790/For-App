package main

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"errors"
	"strings"
)

// Pairing codes use an alphabet without look-alike characters (no I, L, O, U, 0, 1).
const codeAlphabet = "ABCDEFGHJKMNPQRSTVWXYZ23456789"

func newCode() string {
	b := make([]byte, 16)
	rand.Read(b)
	var sb strings.Builder
	for i, v := range b {
		if i > 0 && i%4 == 0 {
			sb.WriteByte('-')
		}
		sb.WriteByte(codeAlphabet[int(v)%len(codeAlphabet)])
	}
	return sb.String()
}

func normalizeCode(c string) string {
	c = strings.ToUpper(c)
	var sb strings.Builder
	for _, r := range c {
		if strings.ContainsRune(codeAlphabet, r) {
			sb.WriteRune(r)
		}
	}
	return sb.String()
}

func mac(key []byte, msg string) []byte {
	h := hmac.New(sha256.New, key)
	h.Write([]byte(msg))
	return h.Sum(nil)
}

// keys holds everything derived from the pairing code. The phone derives the
// same values, so the code itself never travels over the network.
type keys struct {
	auth     []byte
	announce []byte
	master   []byte
	relay    []byte // lets this PC's other devices use it as a relay
	room     string // this device's own room name on a relay
	topic    string
}

func deriveKeys(code string) keys {
	m := sha256.Sum256([]byte("pcremote-v1|" + normalizeCode(code)))
	master := m[:]
	return keys{
		master:   master,
		auth:     mac(master, "auth"),
		announce: mac(master, "announce"),
		relay:    mac(master, "relay"),
		room:     hex.EncodeToString(mac(master, "room"))[:32],
		topic:    "pcr-" + hex.EncodeToString(mac(master, "topic"))[:32],
	}
}

func (k keys) sessionKey(nonce, cnonce string) []byte {
	return mac(k.master, "session|"+nonce+"|"+cnonce)
}

func randHex(n int) string {
	b := make([]byte, n)
	rand.Read(b)
	return hex.EncodeToString(b)
}

// sealAnnounce encrypts a presence message for the rendezvous channel.
func sealAnnounce(key, plain []byte) (string, error) {
	block, err := aes.NewCipher(key)
	if err != nil {
		return "", err
	}
	g, err := cipher.NewGCM(block)
	if err != nil {
		return "", err
	}
	nonce := make([]byte, 12)
	rand.Read(nonce)
	return base64.StdEncoding.EncodeToString(g.Seal(nonce, nonce, plain, nil)), nil
}

func openAnnounce(key []byte, b64 string) ([]byte, error) {
	raw, err := base64.StdEncoding.DecodeString(strings.TrimSpace(b64))
	if err != nil || len(raw) < 13 {
		return nil, errors.New("bad announce")
	}
	block, _ := aes.NewCipher(key)
	g, _ := cipher.NewGCM(block)
	return g.Open(nil, raw[:12], raw[12:], nil)
}

// sealer encrypts one direction of a session. Nonce = 4-byte direction tag + 8-byte counter.
type sealer struct {
	g   cipher.AEAD
	dir uint32
	ctr uint64
}

func newSealer(key []byte, dir uint32) *sealer {
	block, _ := aes.NewCipher(key)
	g, _ := cipher.NewGCM(block)
	return &sealer{g: g, dir: dir}
}

func (s *sealer) nonce() []byte {
	n := make([]byte, 12)
	binary.BigEndian.PutUint32(n, s.dir)
	binary.BigEndian.PutUint64(n[4:], s.ctr)
	s.ctr++
	return n
}

func (s *sealer) seal(plain []byte) []byte { return s.g.Seal(nil, s.nonce(), plain, nil) }
func (s *sealer) open(ct []byte) ([]byte, error) {
	return s.g.Open(nil, s.nonce(), ct, nil)
}
