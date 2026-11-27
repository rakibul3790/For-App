//go:build !windows

package main

import "os"

// micOpen (stand-in): pretends a cable is installed unless PCR_NO_CABLE is set.
func micOpen(ms *micStream) (string, int, error) {
	if os.Getenv("PCR_NO_CABLE") != "" {
		return "", 0, errNoCable
	}
	return "CABLE Input (test)", 48000, nil
}
