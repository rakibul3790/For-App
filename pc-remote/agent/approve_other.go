//go:build !windows

package main

import "os"

// askApproval (stand-in): there is no screen to ask on; tests steer it with PCR_APPROVE.
func askApproval(name, via string) string { return "allow" }

// confirmCountdown (stand-in): goes ahead unless PCR_TIMER_CANCEL is set.
func confirmCountdown(text string, secs int) bool { return os.Getenv("PCR_TIMER_CANCEL") == "" }
