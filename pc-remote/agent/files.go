package main

import (
	"bytes"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"
)

type fileEntry struct {
	Name  string `json:"name"`
	Path  string `json:"path"`
	Dir   bool   `json:"dir"`
	Size  int64  `json:"size"`
	Mtime int64  `json:"mtime"`
	Kind  string `json:"kind,omitempty"` // for roots: drive | folder
}

const chunkSize = 256 << 10

func listDir(path string) (M, error) {
	if path == "" {
		return M{"path": "", "parent": nil, "entries": fileRoots()}, nil
	}
	path = filepath.Clean(path)
	des, err := os.ReadDir(path)
	if err != nil {
		return nil, friendlyFsErr(err)
	}
	entries := make([]fileEntry, 0, len(des))
	for _, de := range des {
		fi, err := de.Info()
		if err != nil {
			continue
		}
		if isHidden(de.Name(), fi) {
			continue
		}
		dir := fi.IsDir()
		if fi.Mode()&os.ModeSymlink != 0 {
			if t, err := os.Stat(filepath.Join(path, de.Name())); err == nil {
				dir = t.IsDir()
			}
		}
		e := fileEntry{Name: de.Name(), Path: filepath.Join(path, de.Name()), Dir: dir, Mtime: fi.ModTime().UnixMilli()}
		if !dir {
			e.Size = fi.Size()
		}
		entries = append(entries, e)
	}
	sort.Slice(entries, func(i, j int) bool {
		if entries[i].Dir != entries[j].Dir {
			return entries[i].Dir
		}
		return strings.ToLower(entries[i].Name) < strings.ToLower(entries[j].Name)
	})
	parent := filepath.Dir(path)
	var p any = parent
	if parent == path {
		p = ""
	}
	return M{"path": path, "parent": p, "entries": entries}, nil
}

func friendlyFsErr(err error) error {
	switch {
	case errors.Is(err, os.ErrPermission):
		return errors.New("access denied")
	case errors.Is(err, os.ErrNotExist):
		return errors.New("not found")
	}
	return err
}

// download streams a file to the phone in chunks; the phone confirms each chunk.
func (s *session) download(m M) {
	path := filepath.Clean(str(m, "path"))
	f, err := os.Open(path)
	if err != nil {
		s.reply(m, nil, friendlyFsErr(err))
		return
	}
	fi, err := f.Stat()
	if err != nil || fi.IsDir() {
		f.Close()
		s.reply(m, nil, errors.New("not a file"))
		return
	}
	var after func(ok bool)
	if boolv(m, "temp") && strings.HasPrefix(path, tempDir()+string(filepath.Separator)) {
		after = func(ok bool) {
			if ok {
				os.Remove(path)
			}
		}
	}
	s.sendStream(m, fi.Name(), f, fi.Size(), func(ok bool) {
		f.Close()
		if after != nil {
			after(ok)
		}
	})
}

// sendBlob sends bytes made on the spot (a screenshot, a clipboard picture) the same way as a file.
func (s *session) sendBlob(m M, name string, data []byte) {
	s.sendStream(m, name, bytes.NewReader(data), int64(len(data)), nil)
}

// sendStream answers request m with {dl, size, name} and then sends the data as
// dl.chunk messages; after each chunk it waits for the phone to confirm it.
func (s *session) sendStream(m M, name string, r io.Reader, size int64, done func(ok bool)) {
	ok := false
	defer func() {
		if done != nil {
			done(ok)
		}
	}()
	id := randHex(6)
	ackc := make(chan bool, 4)
	s.dlMu.Lock()
	s.dls[id] = ackc
	s.dlMu.Unlock()
	defer func() { s.dlMu.Lock(); delete(s.dls, id); s.dlMu.Unlock() }()
	s.reply(m, M{"dl": id, "size": size, "name": name}, nil)

	buf := make([]byte, chunkSize)
	var off int64
	for {
		n, rerr := io.ReadFull(r, buf)
		last := rerr != nil
		if rerr != nil && rerr != io.EOF && rerr != io.ErrUnexpectedEOF {
			s.send(M{"t": "dl.chunk", "dl": id, "err": rerr.Error()}, nil)
			return
		}
		if s.send(M{"t": "dl.chunk", "dl": id, "off": off, "last": last}, buf[:n]) != nil {
			return
		}
		off += int64(n)
		if last {
			ok = true
			return
		}
		select {
		case good := <-ackc:
			if !good {
				return
			}
		case <-s.done:
			return
		}
	}
}

// tempDir holds files made for the phone (recordings) until they have been sent.
func tempDir() string {
	d := filepath.Join(dataDir(), "temp")
	os.MkdirAll(d, 0o755)
	return d
}

// bundle lists every file inside the given paths (folders are walked), with the
// path each should get on the phone, so the phone can fetch them one by one.
func bundle(paths []string) (M, error) {
	type item struct {
		Path string `json:"path"`
		Rel  string `json:"rel"`
		Size int64  `json:"size"`
	}
	var items []item
	var total int64
	dirs := 0
	for _, p := range paths {
		p = filepath.Clean(p)
		fi, err := os.Stat(p)
		if err != nil {
			continue
		}
		if !fi.IsDir() {
			items = append(items, item{p, fi.Name(), fi.Size()})
			total += fi.Size()
			continue
		}
		dirs++
		base := filepath.Dir(p)
		filepath.WalkDir(p, func(path string, d os.DirEntry, err error) error {
			if err != nil || d.IsDir() || len(items) >= 20000 {
				return nil
			}
			info, err := d.Info()
			if err != nil || !info.Mode().IsRegular() || isHidden(d.Name(), info) {
				return nil
			}
			rel, _ := filepath.Rel(base, path)
			items = append(items, item{path, filepath.ToSlash(rel), info.Size()})
			total += info.Size()
			return nil
		})
	}
	if len(items) == 0 {
		return nil, errors.New("nothing to send")
	}
	names := make([]string, 0, len(paths))
	for _, p := range paths {
		names = append(names, filepath.Base(p))
	}
	return M{"items": items, "total": total, "folders": dirs, "names": names}, nil
}

type upload struct {
	f     *os.File
	tmp   string
	final string
	size  int64
	got   int64
}

func (u *upload) abort() { u.f.Close(); os.Remove(u.tmp) }

func freeName(dir, name string) string {
	p := filepath.Join(dir, name)
	if _, err := os.Stat(p); err != nil {
		return p
	}
	ext := filepath.Ext(name)
	base := strings.TrimSuffix(name, ext)
	for i := 1; ; i++ {
		p = filepath.Join(dir, fmt.Sprintf("%s (%d)%s", base, i, ext))
		if _, err := os.Stat(p); err != nil {
			return p
		}
	}
}

func (s *session) uploadStart(m M) error {
	dir := filepath.Clean(resolveDir(str(m, "dir")))
	name := filepath.Base(strings.ReplaceAll(str(m, "name"), "\\", "/"))
	if name == "" || name == "." || name == ".." || strings.ContainsAny(name, `<>:"/\|?*`) {
		return errors.New("bad file name")
	}
	if fi, err := os.Stat(dir); err != nil || !fi.IsDir() {
		return errors.New("folder not found")
	}
	final := freeName(dir, name)
	tmp := final + ".part"
	f, err := os.Create(tmp)
	if err != nil {
		return friendlyFsErr(err)
	}
	s.upMu.Lock()
	s.uploads[str(m, "ul")] = &upload{f: f, tmp: tmp, final: final, size: int64(num(m, "size"))}
	s.upMu.Unlock()
	return nil
}

func (s *session) uploadChunk(m M, data []byte) error {
	s.upMu.Lock()
	u := s.uploads[str(m, "ul")]
	s.upMu.Unlock()
	if u == nil {
		return errors.New("upload not found")
	}
	if _, err := u.f.Write(data); err != nil {
		s.uploadCancel(str(m, "ul"))
		return err
	}
	u.got += int64(len(data))
	if boolv(m, "last") {
		s.upMu.Lock()
		delete(s.uploads, str(m, "ul"))
		s.upMu.Unlock()
		if err := u.f.Close(); err != nil {
			os.Remove(u.tmp)
			return err
		}
		return os.Rename(u.tmp, u.final)
	}
	return nil
}

func (s *session) uploadCancel(id string) {
	s.upMu.Lock()
	if u := s.uploads[id]; u != nil {
		u.abort()
		delete(s.uploads, id)
	}
	s.upMu.Unlock()
}
