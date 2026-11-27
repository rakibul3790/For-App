package main

import (
	"encoding/json"
	"errors"
	"os"
	"path/filepath"
	"sort"
	"sync"
	"time"
)

// Which phones may control this PC, and a log of who connected when.
// A phone that is not known yet must be allowed on the PC itself (a Yes/No
// question on the screen); "view only" phones can watch but not control.

type trustedPhone struct {
	ID    string `json:"id"`
	Name  string `json:"name"`
	View  bool   `json:"view"`  // view only
	Added int64  `json:"added"` // unix ms
	Last  int64  `json:"last"`
}

type histEntry struct {
	At     int64  `json:"at"` // unix ms
	Name   string `json:"name"`
	ID     string `json:"id,omitempty"`
	Via    string `json:"via"`
	Result string `json:"result"` // allowed | denied | no answer | view only
	Secs   int64  `json:"secs"`
	Live   bool   `json:"live,omitempty"`
}

type trustFile struct {
	AskOff  bool           `json:"askOff"` // allow every phone that knows the code, without asking
	Phones  []trustedPhone `json:"phones"`
	History []histEntry    `json:"history"`
}

var trust struct {
	sync.Mutex
	f      trustFile
	loaded bool
	nextID int64
}

func trustPath() string { return filepath.Join(dataDir(), "phones.json") }

func trustLoadLocked() {
	if trust.loaded {
		return
	}
	trust.loaded = true
	if b, err := os.ReadFile(trustPath()); err == nil {
		json.Unmarshal(b, &trust.f)
	}
	for i := range trust.f.History {
		trust.f.History[i].Live = false
	}
}

func trustSaveLocked() {
	if len(trust.f.History) > 200 {
		trust.f.History = trust.f.History[len(trust.f.History)-200:]
	}
	b, _ := json.MarshalIndent(trust.f, "", "  ")
	os.WriteFile(trustPath(), b, 0o600)
}

func findPhoneLocked(id string) *trustedPhone {
	if id == "" {
		return nil
	}
	for i := range trust.f.Phones {
		if trust.f.Phones[i].ID == id {
			return &trust.f.Phones[i]
		}
	}
	return nil
}

// connLogAdd records a connection attempt and returns its position for connLogEnd.
func connLogAdd(e histEntry) int {
	trust.Lock()
	defer trust.Unlock()
	trustLoadLocked()
	trust.f.History = append(trust.f.History, e)
	trustSaveLocked()
	return len(trust.f.History) - 1
}

// connLogEnd stores how long a connection lasted.
func connLogEnd(at int64, id string, secs int64) {
	trust.Lock()
	defer trust.Unlock()
	trustLoadLocked()
	for i := len(trust.f.History) - 1; i >= 0; i-- {
		h := &trust.f.History[i]
		if h.At == at && h.ID == id {
			h.Secs, h.Live = secs, false
			break
		}
	}
	trustSaveLocked()
}

func historyList() []histEntry {
	trust.Lock()
	defer trust.Unlock()
	trustLoadLocked()
	out := make([]histEntry, len(trust.f.History))
	copy(out, trust.f.History)
	for i, j := 0, len(out)-1; i < j; i, j = i+1, j-1 { // newest first
		out[i], out[j] = out[j], out[i]
	}
	return out
}

func phonesState() M {
	trust.Lock()
	defer trust.Unlock()
	trustLoadLocked()
	ph := append([]trustedPhone{}, trust.f.Phones...) // never null: an empty list
	sort.Slice(ph, func(i, j int) bool { return ph[i].Last > ph[j].Last })
	return M{"ask": !trust.f.AskOff, "phones": ph}
}

func setAsk(on bool) {
	trust.Lock()
	trustLoadLocked()
	trust.f.AskOff = !on
	trustSaveLocked()
	trust.Unlock()
}

// phoneChange sets view-only, renames or forgets a phone. Sessions of a
// forgotten or changed phone are closed so the change applies at once.
func phoneChange(id string, view *bool, remove bool) error {
	trust.Lock()
	trustLoadLocked()
	p := findPhoneLocked(id)
	if p == nil {
		trust.Unlock()
		return errors.New("not found")
	}
	if remove {
		for i := range trust.f.Phones {
			if trust.f.Phones[i].ID == id {
				trust.f.Phones = append(trust.f.Phones[:i], trust.f.Phones[i+1:]...)
				break
			}
		}
	} else if view != nil {
		p.View = *view
	}
	trustSaveLocked()
	trust.Unlock()
	sessMu.Lock()
	for s := range sessions {
		if s.clientID == id {
			if remove {
				go s.close()
			} else if view != nil {
				s.viewOnly.Store(*view)
				s.send(M{"t": "view", "on": *view}, nil)
			}
		}
	}
	sessMu.Unlock()
	return nil
}

// admit decides whether the phone on this session may continue. It is called
// with the first message; "hi" carries the phone's id and name.
func (s *session) admit(m M) bool {
	s.started = time.Now()
	if str(m, "t") == "hi" {
		s.clientID, s.clientName = str(m, "client"), str(m, "name")
	}
	if s.clientName == "" {
		s.clientName = "A phone with an older PC Remote app"
	}
	if deviceKind() != "pc" { // a phone being controlled answers for itself
		return true
	}
	via := map[string]string{"lan": "Wi-Fi", "remote": "internet", "relay": "relay"}[s.via]
	entry := histEntry{At: s.started.UnixMilli(), Name: s.clientName, ID: s.clientID, Via: via}

	trust.Lock()
	trustLoadLocked()
	p := findPhoneLocked(s.clientID)
	askOff := trust.f.AskOff
	if p != nil {
		p.Last = time.Now().UnixMilli()
		if s.clientName != "" && str(m, "name") != "" {
			p.Name = s.clientName
		}
		s.viewOnly.Store(p.View)
		trustSaveLocked()
	}
	trust.Unlock()

	allowed := p != nil || askOff
	if !allowed {
		if str(m, "t") == "hi" && boolv(m, "quiet") { // a background check (the devices overview): never ask
			return false
		}
		s.send(M{"t": "approval"}, nil)
		ans := approvalAnswer(s.clientName, via)
		switch ans {
		case "allow":
			allowed = true
			if s.clientID != "" {
				trust.Lock()
				trustLoadLocked()
				if findPhoneLocked(s.clientID) == nil {
					now := time.Now().UnixMilli()
					trust.f.Phones = append(trust.f.Phones, trustedPhone{ID: s.clientID, Name: s.clientName, Added: now, Last: now})
				}
				trustSaveLocked()
				trust.Unlock()
			}
		case "timeout":
			entry.Result = "no answer"
		default:
			entry.Result = "denied"
		}
	}
	if allowed {
		entry.Result = "allowed"
		if s.viewOnly.Load() {
			entry.Result = "view only"
		}
		entry.Live = true
		s.histAt = entry.At
	}
	connLogAdd(entry)
	return allowed
}

// approvalAnswer asks on the screen; PCR_APPROVE (allow | no | wait) answers instead, for tests.
func approvalAnswer(name, via string) string {
	switch os.Getenv("PCR_APPROVE") {
	case "":
		return askApproval(name, via)
	case "no":
		return "deny"
	case "wait":
		time.Sleep(1500 * time.Millisecond)
	}
	return "allow"
}

func (s *session) histClose() {
	if s.histAt != 0 {
		connLogEnd(s.histAt, s.clientID, int64(time.Since(s.started).Seconds()))
	}
}

// Requests a view-only phone may still make: watching, listing and saving to the phone.
var viewOnlyOK = map[string]bool{
	"ping": true, "info": true, "screen": true, "ack": true, "shot": true, "snip": true, "clip.list": true, "clip.img": true,
	"sel.list": true, "qa.profiles": true, "qa.apps": true, "qa.icon": true, "qa.favicon": true, "qa.detect": true,
	"thumbs": true, "known": true, "fs.find": true, "recent": true, "aud": true, "rec.start": true, "rec.stop": true,
	"ps": true, "ls": true, "tab.info": true, "sched.list": true, "dl": true, "dl.ack": true, "hist": true, "hi": true, "snap": true,
}
