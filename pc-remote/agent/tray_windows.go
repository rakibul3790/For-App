//go:build windows

package main

import (
	_ "embed"

	"github.com/getlantern/systray"
)

//go:embed icon.ico
var trayIcon []byte

// runTray shows the icon next to the clock and blocks until Quit is chosen.
func runTray(onOpen, onQuit func()) {
	systray.Run(func() {
		systray.SetIcon(trayIcon)
		systray.SetTooltip("PC Remote")
		open := systray.AddMenuItem("PC Remote খুলুন", "")
		systray.AddSeparator()
		quit := systray.AddMenuItem("বন্ধ করুন", "")
		go func() {
			for {
				select {
				case <-open.ClickedCh:
					onOpen()
				case <-quit.ClickedCh:
					systray.Quit()
					return
				}
			}
		}()
	}, onQuit)
}
