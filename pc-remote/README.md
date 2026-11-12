# PC Remote

Control a Windows PC and other Android phones from one Android phone.

| Part | Folder | Runs on |
| --- | --- | --- |
| `pc-remote.exe` | [`agent/`](agent/) | the Windows PC (Go) |
| `pc-remote.apk` | [`app/`](app/) | the main phone, and any phone you want to control (Capacitor + Java) |

Both are published under **Releases → PC Remote (latest build)**.

## Set up a PC

1. Run `pc-remote.exe` on the PC. It installs itself to `%LOCALAPPDATA%\PCRemote`, starts with Windows and opens a page with a QR code.
2. Choose **Allow access** if Windows Firewall asks.
3. In the app: **Add a device → Windows PC → Scan QR code**.

## Set up a phone to be controlled

1. Install the same `pc-remote.apk` on that phone.
2. Open it and tap **Make this phone controllable**.
3. Step 1, **Allow control**: turn on *PC Remote* under Accessibility. If Android says "Restricted setting", choose that option in the app: it opens *App info*, where *⋮ → Allow restricted settings* unlocks it.
4. Step 2, **Start sharing the screen**: accept Android's prompt. A QR code appears.
5. On the main phone: **Add a device → Android phone → Scan QR code**.

Android stops screen sharing when the phone restarts, so sharing has to be started again on that phone after a reboot.

## What it does

- **PC:** live screen with touch or trackpad control, keyboard and shortcuts, lock / display off / sleep / restart / shut down, Wake-on-LAN, volume and media keys, your own quick actions (open a site, an app or press a shortcut), file browser with download and upload, clipboard, running apps, command line, and a notification when the PC turns on.
- **Phone:** live screen; touches are performed live (finger down there the moment it goes down here), pinches are replayed; Back / Home / Recents / notifications; typing into the focused field; send text to its clipboard; volume; lock and wake; optional file browser with download and upload.
- **Drawing tablet (PC):** the phone becomes a graphics tablet. One finger or a stylus draws — as real pen input with pressure (Windows Ink) where Windows allows it, otherwise as a mouse drag; two fingers zoom and move the view. A rail of tools sends the shortcuts of Illustrator, Photoshop or a general set (brush, eraser, undo, brush size, zoom, held Shift/Ctrl/Alt/Space…). Stylus hover, eraser and barrel button are passed on; finger pressure is derived from speed.
- **Tapped names (phone):** when you tap something on a controlled phone, its name (a button's caption, a keyboard key, an icon's label) appears in the strip at the top.
- **Both:** a strip above the remote screen shows what you type and which buttons you press; connection quality with automatic picture quality; full-screen mode; save a screenshot to the gallery.
- **App:** light and dark themes, accent colours, optional fingerprint / screen-lock protection, first-run introduction. The phone's Back button goes one page back and never closes the app.

## How devices connect

- **Same Wi-Fi:** direct connection (PC port 47600, phone port 47700).
- **PC from anywhere:** the PC opens a free Cloudflare quick tunnel (`cloudflared` is downloaded on first run), so no router setup or rented server is needed.
- **Phone from anywhere:** the controlled phone connects out to your PC (through that tunnel) and waits there; the main phone joins it. The PC only passes encrypted messages along. This needs a paired PC that is on; it is set up automatically the first time the main phone connects to the other phone over Wi-Fi.
- **Finding a device:** each device posts its current address, encrypted, to a private [ntfy.sh](https://ntfy.sh) channel named after its pairing code.
- **Security:** the pairing code never travels over the network. Both sides prove they know it (HMAC), then everything — screen, input, files — is encrypted with AES-256-GCM, so the Wi-Fi, Cloudflare, ntfy and the relaying PC cannot read it.

## Limits

- Reaching a controlled phone away from Wi-Fi needs your PC to be on.
- Typing on a controlled phone appends to the end of the focused field.
- Android blocks Accessibility for apps installed from a file until "Allow restricted settings" is chosen in App info; the app walks through this.
- Wake-on-LAN works only on the PC's own network and only if the PC's hardware and settings support it.
- On the PC: nothing runs before Windows sign-in; the lock screen, UAC prompts and windows of programs running as administrator cannot be controlled.

## Development

```bash
cd agent && go test -tags smoke -run Smoke -v .
```

```bash
cd app && npm ci && npm run build && npm run serve
```

On systems other than Windows the agent shows a generated test screen; `PCR_FAKE=android` makes it behave like a phone. CI tests the agent on Windows and drives the phone side on an Android emulator (`scripts/ci-host-test.sh`).
