//go:build windows

package main

import (
	"unsafe"

	"golang.org/x/sys/windows"
)

var pMessageBoxTimeoutW = user32.NewProc("MessageBoxTimeoutW")

// askApproval asks on the PC's screen whether a new phone may connect.
// Returns "allow", "deny" or "timeout" (nobody answered within a minute).
func askApproval(name, via string) string {
	title, _ := windows.UTF16PtrFromString("PC Remote — new phone")
	text, _ := windows.UTF16PtrFromString("“" + name + "” wants to control this PC (over " + via + ").\n\n" +
		"Allow it? It will be remembered, and you can remove it later in PC Remote.\n\n" +
		"If you did not just connect from your own phone, choose No and generate a new pairing code.")
	const flags = 0x00000004 | 0x00000020 | 0x00000100 | 0x00010000 | 0x00040000 // Yes/No, question icon, No is default, set foreground, topmost
	r, _, _ := pMessageBoxTimeoutW.Call(0, uintptr(unsafe.Pointer(text)), uintptr(unsafe.Pointer(title)), flags, 0, 60000)
	switch r {
	case 6: // IDYES
		return "allow"
	case 32000: // timed out
		return "timeout"
	}
	return "deny"
}

// confirmCountdown shows a warning that goes ahead by itself after secs unless Cancel is chosen.
func confirmCountdown(text string, secs int) bool {
	title, _ := windows.UTF16PtrFromString("PC Remote — timer")
	t, _ := windows.UTF16PtrFromString(text)
	const flags = 0x00000001 | 0x00000030 | 0x00010000 | 0x00040000 // OK/Cancel, warning icon, set foreground, topmost
	r, _, _ := pMessageBoxTimeoutW.Call(0, uintptr(unsafe.Pointer(t)), uintptr(unsafe.Pointer(title)), flags, 0, uintptr(secs*1000))
	return r != 2 // IDCANCEL
}
