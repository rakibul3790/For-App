package main

import "image"

// Everything OS-specific sits behind these functions. platform_windows.go has
// the real implementation; platform_other.go is a stand-in used for testing.

type displayInfo struct {
	Index int `json:"index"`
	X     int `json:"x"`
	Y     int `json:"y"`
	W     int `json:"w"`
	H     int `json:"h"`
}

type sysInfo struct {
	Host     string        `json:"host"`
	User     string        `json:"user"`
	OS       string        `json:"os"`
	UptimeS  int64         `json:"uptime"`
	CPU      int           `json:"cpu"`      // percent, -1 if unknown
	MemTotal uint64        `json:"memTotal"` // bytes
	MemUsed  uint64        `json:"memUsed"`
	Battery  int           `json:"battery"` // percent, -1 if none
	Charging bool          `json:"charging"`
	Displays []displayInfo `json:"displays"`
}

type procInfo struct {
	Name  string `json:"name"`
	PID   int    `json:"pid"`
	MemKB int64  `json:"mem"`
	Count int    `json:"count"`
}

var _ image.Image // capture() returns *image.RGBA
