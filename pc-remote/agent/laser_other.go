//go:build !windows

package main

import "sync"

// Stand-in laser pointer: remembers where it would be (used by tests).
var laserPos struct {
	sync.Mutex
	x, y    int
	visible bool
}

func laserMove(x, y int) {
	laserPos.Lock()
	laserPos.x, laserPos.y, laserPos.visible = x, y, true
	laserPos.Unlock()
}
func laserOff() { laserPos.Lock(); laserPos.visible = false; laserPos.Unlock() }
func laserState() (int, int, bool) {
	laserPos.Lock()
	defer laserPos.Unlock()
	return laserPos.x, laserPos.y, laserPos.visible
}
