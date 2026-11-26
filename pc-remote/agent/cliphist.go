package main

import (
	"bytes"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"image"
	"image/jpeg"
	_ "image/png"
	"log"
	"os"
	"path/filepath"
	"sync"
	"time"

	"golang.org/x/image/draw"
)

// Clipboard history: every text or picture copied on this PC is kept (the latest
// 50, also across restarts), so the phone can pick any of them, not only the last.
// Copies that password managers mark as private are never kept.

const clipMax = 50

type clipItem struct {
	ID    string `json:"id"`
	Kind  string `json:"kind"` // text | image
	Text  string `json:"text,omitempty"`
	W     int    `json:"w,omitempty"`
	H     int    `json:"h,omitempty"`
	Size  int    `json:"size,omitempty"`
	TS    int64  `json:"ts"`
	Thumb string `json:"thumb,omitempty"` // small JPEG, base64 — not stored in the index
	hash  string
}

// what the platform layer reports about the clipboard
type clipContent struct {
	kind string // text | image | files | other | private
	text string
	png  []byte
}

var hist struct {
	sync.Mutex
	items  []clipItem
	hashes map[string]string // id -> content hash
	loaded bool
}

func histDir() string {
	d := filepath.Join(dataDir(), "clipboard")
	os.MkdirAll(d, 0o700)
	return d
}

func histLoad() {
	hist.Lock()
	defer hist.Unlock()
	if hist.loaded {
		return
	}
	hist.loaded = true
	hist.hashes = map[string]string{}
	b, err := os.ReadFile(filepath.Join(histDir(), "index.json"))
	if err != nil {
		return
	}
	var saved []struct {
		clipItem
		Hash string `json:"hash"`
	}
	if json.Unmarshal(b, &saved) != nil {
		return
	}
	for _, it := range saved {
		it.clipItem.hash = it.Hash
		hist.items = append(hist.items, it.clipItem)
	}
}

func histSaveLocked() {
	type rec struct {
		clipItem
		Hash string `json:"hash"`
	}
	out := make([]rec, 0, len(hist.items))
	for _, it := range hist.items {
		it.Thumb = ""
		out = append(out, rec{it, it.hash})
	}
	b, _ := json.Marshal(out)
	tmp := filepath.Join(histDir(), "index.json.tmp")
	if os.WriteFile(tmp, b, 0o600) == nil {
		os.Rename(tmp, filepath.Join(histDir(), "index.json"))
	}
}

func contentHash(kind string, data []byte) string {
	h := sha256.Sum256(append([]byte(kind+"|"), data...))
	return hex.EncodeToString(h[:12])
}

// histAdd records a new copy; copying something already in the list moves it to the top.
func histAdd(c clipContent) {
	var data []byte
	switch c.kind {
	case "text":
		if c.text == "" || len(c.text) > 1<<20 {
			return
		}
		data = []byte(c.text)
	case "image":
		if len(c.png) == 0 || len(c.png) > 40<<20 {
			return
		}
		data = c.png
	default:
		return
	}
	hash := contentHash(c.kind, data)
	hist.Lock()
	defer hist.Unlock()
	for i, it := range hist.items {
		if it.hash == hash {
			it.TS = time.Now().UnixMilli()
			hist.items = append(hist.items[:i], hist.items[i+1:]...)
			hist.items = append([]clipItem{it}, hist.items...)
			histSaveLocked()
			return
		}
	}
	it := clipItem{ID: randHex(6), Kind: c.kind, TS: time.Now().UnixMilli(), hash: hash}
	if c.kind == "text" {
		it.Text = c.text
	} else {
		cfg, _, err := image.DecodeConfig(bytes.NewReader(c.png))
		if err != nil {
			return
		}
		it.W, it.H, it.Size = cfg.Width, cfg.Height, len(c.png)
		if os.WriteFile(filepath.Join(histDir(), it.ID+".png"), c.png, 0o600) != nil {
			return
		}
	}
	hist.items = append([]clipItem{it}, hist.items...)
	for len(hist.items) > clipMax {
		old := hist.items[len(hist.items)-1]
		hist.items = hist.items[:len(hist.items)-1]
		if old.Kind == "image" {
			os.Remove(filepath.Join(histDir(), old.ID+".png"))
		}
	}
	histSaveLocked()
}

func histGet(id string) (clipItem, bool) {
	hist.Lock()
	defer hist.Unlock()
	for _, it := range hist.items {
		if it.ID == id {
			return it, true
		}
	}
	return clipItem{}, false
}

func histImage(id string) ([]byte, error) {
	return os.ReadFile(filepath.Join(histDir(), filepath.Base(id)+".png"))
}

var thumbCache sync.Map // id -> base64 JPEG

func histThumb(id string) string {
	if v, ok := thumbCache.Load(id); ok {
		return v.(string)
	}
	b, err := histImage(id)
	if err != nil {
		return ""
	}
	img, _, err := image.Decode(bytes.NewReader(b))
	if err != nil {
		return ""
	}
	w, h := img.Bounds().Dx(), img.Bounds().Dy()
	k := 240.0 / float64(max(w, h))
	if k > 1 {
		k = 1
	}
	tw, th := max(1, int(float64(w)*k)), max(1, int(float64(h)*k))
	dst := image.NewRGBA(image.Rect(0, 0, tw, th))
	draw.ApproxBiLinear.Scale(dst, dst.Bounds(), img, img.Bounds(), draw.Src, nil)
	var buf bytes.Buffer
	jpeg.Encode(&buf, dst, &jpeg.Options{Quality: 70})
	t := "data:image/jpeg;base64," + b64std(buf.Bytes())
	thumbCache.Store(id, t)
	return t
}

func histList() []clipItem {
	hist.Lock()
	items := append([]clipItem(nil), hist.items...)
	hist.Unlock()
	for i := range items {
		if items[i].Kind == "image" {
			items[i].Thumb = histThumb(items[i].ID)
		} else if len(items[i].Text) > 4000 {
			items[i].Text = items[i].Text[:4000]
		}
	}
	return items
}

func histDelete(id string) {
	hist.Lock()
	defer hist.Unlock()
	for i, it := range hist.items {
		if it.ID == id {
			hist.items = append(hist.items[:i], hist.items[i+1:]...)
			if it.Kind == "image" {
				os.Remove(filepath.Join(histDir(), it.ID+".png"))
			}
			histSaveLocked()
			return
		}
	}
}

func histClear() {
	hist.Lock()
	defer hist.Unlock()
	for _, it := range hist.items {
		if it.Kind == "image" {
			os.Remove(filepath.Join(histDir(), it.ID+".png"))
		}
	}
	hist.items = nil
	histSaveLocked()
}

// histUse puts a remembered copy back on the PC's clipboard.
func histUse(id string) error {
	it, ok := histGet(id)
	if !ok {
		return errors.New("not found")
	}
	if it.Kind == "text" {
		return clipSet(it.Text)
	}
	b, err := histImage(id)
	if err != nil {
		return err
	}
	return clipSetImage(b)
}

// clipWatch notices every new copy.
func clipWatch() {
	histLoad()
	last := clipSeq()
	if c := clipRead(); c.kind == "text" || c.kind == "image" {
		histAdd(c)
	}
	for {
		time.Sleep(400 * time.Millisecond)
		seq := clipSeq()
		if seq == last {
			continue
		}
		last = seq
		time.Sleep(120 * time.Millisecond) // let the copying program finish writing
		c := clipRead()
		if c.kind == "private" {
			continue
		}
		func() {
			defer func() {
				if r := recover(); r != nil {
					log.Printf("clipboard: %v", r)
				}
			}()
			histAdd(c)
		}()
	}
}

func b64std(b []byte) string { return base64.StdEncoding.EncodeToString(b) }
