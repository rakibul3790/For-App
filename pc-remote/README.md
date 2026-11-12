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
3. Step 1, **Allow control**: turn on *PC Remote* under Accessibility. If Android says the setting is restricted (apps installed from a file), open *App info → ⋮ → Allow restricted settings* first.
4. Step 2, **Start sharing the screen**: accept Android's prompt. A QR code appears.
5. On the main phone: **Add a device → Android phone → Scan QR code**.

Android stops screen sharing when the phone restarts, so sharing has to be started again on that phone after a reboot.

## What it does

- **PC:** live screen with touch or trackpad control, keyboard and shortcuts, lock / display off / sleep / restart / shut down, volume and media keys, file browser with download and upload, clipboard, running apps, command line, and a notification when the PC turns on.
- **Phone:** live screen; taps, swipes, long presses and pinches are replayed on it; Back / Home / Recents / notifications; typing into the focused field; volume; lock and wake.

## How devices connect

- **Same Wi-Fi:** direct connection (PC port 47600, phone port 47700).
- **PC from anywhere:** the PC opens a free Cloudflare quick tunnel (`cloudflared` is downloaded on first run), so no router setup or rented server is needed.
- **Finding a device:** each device posts its current address, encrypted, to a private [ntfy.sh](https://ntfy.sh) channel named after its pairing code.
- **Security:** the pairing code never travels over the network. Both sides prove they know it (HMAC), then everything — screen, input, files — is encrypted with AES-256-GCM, so the Wi-Fi, Cloudflare and ntfy cannot read it.

## Limits

- A controlled phone is reachable only on the same Wi-Fi as the main phone.
- Swipes on a controlled phone are replayed when the finger is lifted, not live.
- Typing on a controlled phone appends to the end of the focused field.
- On the PC: nothing runs before Windows sign-in; the lock screen, UAC prompts and windows of programs running as administrator cannot be controlled.
- A PC that is off or asleep cannot be woken.

## Development

```bash
cd agent && go test -tags smoke -run Smoke -v .
```

```bash
cd app && npm ci && npm run build && npm run serve
```

On systems other than Windows the agent shows a generated test screen; `PCR_FAKE=android` makes it behave like a phone. CI tests the agent on Windows and drives the phone side on an Android emulator (`scripts/ci-host-test.sh`).
