package main

import (
	"bytes"
	"encoding/base64"
	"errors"
	"image"
	_ "image/gif"
	"image/jpeg"
	_ "image/png"
	"os"
	"path/filepath"
	"strings"
	"sync"
	"time"

	"golang.org/x/image/draw"
)

// File management from the phone: rename, delete (to the Recycle Bin on a PC),
// new folder, search, and small previews of pictures and videos.

func validName(name string) bool {
	return name != "" && name != "." && name != ".." && !strings.ContainsAny(name, `<>:"/\|?*`) && strings.TrimSpace(name) == name
}

func fsRename(path, name string) (string, error) {
	if !validName(name) {
		return "", errors.New("that name cannot be used")
	}
	path = filepath.Clean(path)
	target := filepath.Join(filepath.Dir(path), name)
	if _, err := os.Stat(target); err == nil {
		return "", errors.New("something with that name already exists")
	}
	if err := os.Rename(path, target); err != nil {
		return "", friendlyFsErr(err)
	}
	return target, nil
}

func fsMkdir(dir, name string) (string, error) {
	if !validName(name) {
		return "", errors.New("that name cannot be used")
	}
	p := freeName(filepath.Clean(dir), name)
	if err := os.Mkdir(p, 0o755); err != nil {
		return "", friendlyFsErr(err)
	}
	return p, nil
}

// fsFind looks for names containing q in dir and below (bounded in time and results).
func fsFind(dir, q string) []fileEntry {
	q = strings.ToLower(strings.TrimSpace(q))
	out := []fileEntry{}
	if q == "" {
		return out
	}
	deadline := time.Now().Add(8 * time.Second)
	seen := 0
	filepath.WalkDir(filepath.Clean(dir), func(p string, d os.DirEntry, err error) error {
		if err != nil {
			if d != nil && d.IsDir() {
				return filepath.SkipDir
			}
			return nil
		}
		seen++
		if len(out) >= 200 || seen > 60000 || time.Now().After(deadline) {
			return filepath.SkipAll
		}
		fi, ierr := d.Info()
		if ierr != nil {
			return nil
		}
		if p != dir && isHidden(d.Name(), fi) {
			if d.IsDir() {
				return filepath.SkipDir
			}
			return nil
		}
		if p != dir && strings.Contains(strings.ToLower(d.Name()), q) {
			e := fileEntry{Name: d.Name(), Path: p, Dir: d.IsDir(), Mtime: fi.ModTime().UnixMilli()}
			if !e.Dir {
				e.Size = fi.Size()
			}
			out = append(out, e)
		}
		return nil
	})
	return out
}

/* ── previews ── */

var thumbFileCache sync.Map // path|mtime|size -> data URL

// thumbOf returns a small JPEG preview of a picture, video or document, or "".
func thumbOf(path string, size int) string {
	fi, err := os.Stat(path)
	if err != nil || fi.IsDir() {
		return ""
	}
	key := path + "|" + fi.ModTime().String() + "|" + string(rune(size))
	if v, ok := thumbFileCache.Load(key); ok {
		return v.(string)
	}
	img := platformThumb(path, size) // the PC's own previews (videos, PDFs, design files…)
	if img == nil && fi.Size() < 60<<20 {
		if f, err := os.Open(path); err == nil {
			img, _, _ = image.Decode(f)
			f.Close()
		}
	}
	if img == nil {
		return ""
	}
	b := img.Bounds()
	k := float64(size) / float64(max(b.Dx(), b.Dy()))
	if k < 1 {
		dst := image.NewRGBA(image.Rect(0, 0, max(1, int(float64(b.Dx())*k)), max(1, int(float64(b.Dy())*k))))
		draw.ApproxBiLinear.Scale(dst, dst.Bounds(), img, b, draw.Src, nil)
		img = dst
	}
	var buf bytes.Buffer
	if jpeg.Encode(&buf, img, &jpeg.Options{Quality: 72}) != nil {
		return ""
	}
	out := "data:image/jpeg;base64," + base64.StdEncoding.EncodeToString(buf.Bytes())
	thumbFileCache.Store(key, out)
	return out
}

func thumbsOf(paths []string, size int) M {
	if size < 32 || size > 1600 {
		size = 160
	}
	out := M{}
	var mu sync.Mutex
	var wg sync.WaitGroup
	sem := make(chan struct{}, 4)
	for _, p := range paths {
		if len(out) > 80 {
			break
		}
		wg.Add(1)
		sem <- struct{}{}
		go func(p string) {
			defer wg.Done()
			defer func() { <-sem }()
			if t := thumbOf(p, size); t != "" {
				mu.Lock()
				out[p] = t
				mu.Unlock()
			}
		}(p)
	}
	wg.Wait()
	return out
}

// resolveDir turns "~desktop" and friends into real folders (used when sending files from the phone).
func resolveDir(dir string) string {
	if strings.HasPrefix(dir, "~") {
		if p := knownDir(strings.TrimPrefix(dir, "~")); p != "" {
			return p
		}
	}
	return dir
}

func (s *session) fileOp(m M) {
	switch str(m, "t") {
	case "fs.rename":
		p, err := fsRename(str(m, "path"), str(m, "name"))
		s.reply(m, M{"path": p}, err)
	case "fs.mkdir":
		p, err := fsMkdir(resolveDir(str(m, "dir")), str(m, "name"))
		s.reply(m, M{"path": p}, err)
	case "fs.delete":
		var failed []string
		for _, p := range strs(m, "paths") {
			if err := trashPath(filepath.Clean(p)); err != nil {
				failed = append(failed, filepath.Base(p))
			}
		}
		if len(failed) > 0 {
			s.reply(m, M{"failed": failed}, errors.New("could not delete "+strings.Join(failed, ", ")))
			return
		}
		s.reply(m, M{"recycled": recycles}, nil)
	case "fs.find":
		s.reply(m, M{"entries": fsFind(str(m, "dir"), str(m, "q"))}, nil)
	case "thumbs":
		s.reply(m, M{"thumbs": thumbsOf(strs(m, "paths"), int(num(m, "size")))}, nil)
	case "known":
		out := M{}
		for _, k := range []string{"desktop", "downloads", "documents", "pictures"} {
			out[k] = knownDir(k)
		}
		s.reply(m, M{"dirs": out}, nil)
	}
}
