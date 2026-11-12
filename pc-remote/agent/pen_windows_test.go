//go:build smoke && windows

package main

import (
	"testing"
	"unsafe"
)

// The pen structures must match the layout Windows expects.
func TestPenLayout(t *testing.T) {
	if s := unsafe.Sizeof(pointerInfo{}); s != 96 {
		t.Errorf("POINTER_INFO is %d bytes, want 96", s)
	}
	if s := unsafe.Sizeof(pointerPenInfo{}); s != 120 {
		t.Errorf("POINTER_PEN_INFO is %d bytes, want 120", s)
	}
	if s := unsafe.Sizeof(pointerTypeInfo{}); s != 152 {
		t.Errorf("POINTER_TYPE_INFO is %d bytes, want 152", s)
	}
}
