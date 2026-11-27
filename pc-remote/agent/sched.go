package main

import (
	"encoding/json"
	"errors"
	"log"
	"os"
	"path/filepath"
	"sort"
	"sync"
	"time"
)

// Timers and automation: "shut down in 1 hour", "sleep every night at 1:00". They run on
// the PC itself, so the phone does not need to stay connected. Before shutting down,
// restarting or sleeping, the PC shows a one-minute warning that can be cancelled there.

type schedTask struct {
	ID     string `json:"id"`
	Action string `json:"action"` // shutdown | restart | sleep | lock | screenoff
	Kind   string `json:"kind"`   // once | daily
	At     int64  `json:"at"`     // once: when (unix ms)
	Time   string `json:"time"`   // daily: "HH:MM" (the PC's local time)
	Days   []int  `json:"days"`   // daily: 0 = Sunday … 6 = Saturday; empty = every day
	On     bool   `json:"on"`
	Last   int64  `json:"last"` // when it last ran
}

var sched struct {
	sync.Mutex
	tasks  []schedTask
	loaded bool
}

var schedActions = map[string]bool{"shutdown": true, "restart": true, "sleep": true, "lock": true, "screenoff": true}

func schedPath() string { return filepath.Join(dataDir(), "schedule.json") }

func schedLoadLocked() {
	if sched.loaded {
		return
	}
	sched.loaded = true
	if b, err := os.ReadFile(schedPath()); err == nil {
		json.Unmarshal(b, &sched.tasks)
	}
	// a one-time timer whose moment passed while the PC was off is dropped, never run late
	now := time.Now().UnixMilli()
	keep := sched.tasks[:0]
	for _, t := range sched.tasks {
		if t.Kind == "once" && t.At < now-2*60*1000 {
			continue
		}
		keep = append(keep, t)
	}
	sched.tasks = keep
}

func schedSaveLocked() {
	b, _ := json.MarshalIndent(sched.tasks, "", "  ")
	os.WriteFile(schedPath(), b, 0o600)
}

func schedList() []schedTask {
	sched.Lock()
	defer sched.Unlock()
	schedLoadLocked()
	out := append([]schedTask{}, sched.tasks...) // never null: an empty list
	sort.Slice(out, func(i, j int) bool { return schedNext(out[i]) < schedNext(out[j]) })
	return out
}

// schedNext: the next time a task will run (unix ms), 0 if never.
func schedNext(t schedTask) int64 {
	if !t.On {
		return 1 << 62
	}
	if t.Kind == "once" {
		return t.At
	}
	hm, err := time.ParseInLocation("15:04", t.Time, time.Local)
	if err != nil {
		return 1 << 62
	}
	now := time.Now()
	for i := 0; i < 8; i++ {
		d := now.AddDate(0, 0, i)
		at := time.Date(d.Year(), d.Month(), d.Day(), hm.Hour(), hm.Minute(), 0, 0, time.Local)
		if at.Before(now) || !dayOK(t.Days, int(at.Weekday())) {
			continue
		}
		return at.UnixMilli()
	}
	return 1 << 62
}

func dayOK(days []int, wd int) bool {
	if len(days) == 0 {
		return true
	}
	for _, d := range days {
		if d == wd {
			return true
		}
	}
	return false
}

func schedSet(t schedTask) (schedTask, error) {
	if !schedActions[t.Action] {
		return t, errors.New("unknown action")
	}
	switch t.Kind {
	case "once":
		if t.At < time.Now().UnixMilli()-60000 {
			return t, errors.New("that time has passed")
		}
	case "daily":
		if _, err := time.Parse("15:04", t.Time); err != nil {
			return t, errors.New("time must be HH:MM")
		}
	default:
		return t, errors.New("unknown kind")
	}
	sched.Lock()
	defer sched.Unlock()
	schedLoadLocked()
	if t.ID == "" {
		t.ID = randHex(6)
	}
	for i := range sched.tasks {
		if sched.tasks[i].ID == t.ID {
			t.Last = sched.tasks[i].Last
			sched.tasks[i] = t
			schedSaveLocked()
			return t, nil
		}
	}
	sched.tasks = append(sched.tasks, t)
	schedSaveLocked()
	return t, nil
}

func schedDel(id string) {
	sched.Lock()
	defer sched.Unlock()
	schedLoadLocked()
	for i := range sched.tasks {
		if sched.tasks[i].ID == id {
			sched.tasks = append(sched.tasks[:i], sched.tasks[i+1:]...)
			break
		}
	}
	schedSaveLocked()
}

// schedLoop checks every few seconds whether something is due.
func schedLoop() {
	for {
		time.Sleep(5 * time.Second)
		schedTick(time.Now())
	}
}

func schedTick(now time.Time) {
	sched.Lock()
	schedLoadLocked()
	var due []schedTask
	keep := sched.tasks[:0]
	for _, t := range sched.tasks {
		if t.On {
			switch t.Kind {
			case "once":
				if now.UnixMilli() >= t.At {
					due = append(due, t)
					continue // a one-time timer is done once it fires
				}
			case "daily":
				if now.Format("15:04") == t.Time && dayOK(t.Days, int(now.Weekday())) && now.UnixMilli()-t.Last > 90*1000 {
					t.Last = now.UnixMilli()
					due = append(due, t)
				}
			}
		}
		keep = append(keep, t)
	}
	sched.tasks = keep
	if len(due) > 0 {
		schedSaveLocked()
	}
	sched.Unlock()
	for _, t := range due {
		go schedRun(t)
	}
}

var schedLabels = map[string]string{"shutdown": "shut down", "restart": "restart", "sleep": "go to sleep", "lock": "lock", "screenoff": "turn the display off"}

func schedRun(t schedTask) {
	log.Printf("timer %s: %s", t.ID, t.Action)
	if t.Action == "shutdown" || t.Action == "restart" || t.Action == "sleep" {
		if !confirmCountdown("This PC will "+schedLabels[t.Action]+" in 1 minute (a PC Remote timer).\n\nChoose Cancel to stop it.", 60) {
			log.Printf("timer %s cancelled at the PC", t.ID)
			return
		}
	}
	power(t.Action)
}
