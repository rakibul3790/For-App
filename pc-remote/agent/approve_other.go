//go:build !windows

package main

// askApproval (stand-in): there is no screen to ask on; tests steer it with PCR_APPROVE.
func askApproval(name, via string) string { return "allow" }
