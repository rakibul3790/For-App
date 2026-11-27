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
- **Drawing tablet on several monitors (3.5):** the tablet opens on the monitor where the program in front (Illustrator, Photoshop…) is, and picks its shortcuts; the *Monitor* button on the rail switches monitors (remembered). *Pen / Mouse* on the rail switches input; if Windows refuses pen input, it switches to mouse by itself. Two fingers move (Space + drag) and zoom (Alt + wheel) the canvas on the PC; a two-finger tap undoes, a three-finger tap redoes. (Options → Two fingers can zoom the phone's picture instead.)
- **Tablet buttons and sets (3.6):** the rail's buttons come from a set per program (Illustrator, Photoshop, Figma, CorelDRAW, Krita, General, or your own); the set switches by itself when that program comes in front. Rail → Buttons: reorder with ≡, add your own (tool, shortcut, held key, action, divider) with an icon, rename, remove.
- **Round menu (3.6):** hold two fingers still on the picture — the ★ buttons appear in a circle around them.
- **Pen feel (3.6):** pressure curve (soft ↔ firm), lightest line and smoothing, with a pad to try them.
- **Show only part of the screen (3.6):** the tablet can show just the program's window (follows it when it moves) or an area you choose — more detail on the phone; strokes map to that area.
- **Both monitors (3.6):** Monitor → Both side by side.
- **Faster video (3.6):** the PC's graphics card encodes the video (NVIDIA / Intel / AMD) when it can, else the processor; 30 or 60 fps (Settings → Frame rate); Settings → Show stream details.
- **Voice typing (3.6):** Voice typing button on the live screen: speak English or Bangla, the text is typed on the PC (or the other phone). Uses the phone's speech recognition.
- **Phone as the PC's microphone (3.6):** Mic to PC button (switch it on in Customize toolbar). Needs the free VB-Audio Virtual Cable on the PC; apps then use "CABLE Output" as the microphone.
- **Timers (3.6):** device page → Timers: shut down, restart, sleep, lock or display off in N minutes, at a time, or every day / chosen days. They run on the PC; a one-minute warning there can cancel them.
- **Toolbar order (3.5):** in Customize toolbar, hold the ≡ handle beside a button and drag it to its place.
- **Tapped names (phone):** when you tap something on a controlled phone, its name (a button's caption, a keyboard key, an icon's label) appears in the strip at the top.
- **Sound (3.2):** one Sound button — *Sound on PC* or *Sound on this phone*. On the phone, the PC's (or the other phone's) speakers are muted until the sound is given back; dropping the connection gives it back automatically.
- **Screenshots and recordings (3.2):** full screen, all monitors in one picture/video (when there is more than one), or a selected area — chosen on the phone, or with the PC's own mouse (Windows' area selection). Saved at full resolution into a folder chosen once on the phone. PC recordings are MP4 with the PC's sound; ffmpeg is fetched once, the first time.
- **Save to phone (3.2):** whatever is selected in File Explorer (or on the desktop) — files and whole folders — goes into a folder you pick on the phone. On a controlled phone you pick from its newest photos, videos and downloads.
- **Clipboard history (3.2):** the PC keeps its last 50 copies (texts and pictures, never password-manager copies); tap one for Copy / Paste on PC / Save / Delete. A controlled phone lists the texts copied while you control it.
- **Quick actions (3.2):** websites open in a chosen Chrome/Edge/Brave profile, apps are picked from the list of installed apps (Store apps too) and show their real logo; sites show their own icon. Hold a tile to edit, move or remove it. On the live screen, *Add action* saves whatever is open in front (the page in a browser, or the app). Works for controlled phones too (their apps and browsers).
- **Toolbar (3.2):** choose which buttons appear under the live screen and in which order (More → Customize toolbar); Refresh (F5, or the desktop) and Rotate are there too.
- **Open or share after saving (3.3):** a bar with *Open* and *Share* appears after a screenshot, recording or saved file.
- **Send to PC (3.3):** in any app's Share menu choose *PC Remote*; files go to the PC's Desktop, Downloads, Documents or Pictures (or a controlled phone's folders); shared text goes to the PC's clipboard and links can open on the PC.
- **Workspaces (3.3):** one quick-action tile runs several actions in order (for example Illustrator + a Chrome profile + the project folder). New action kind *Folder or file* opens it on the PC.
- **Home-screen shortcuts (3.3):** hold a quick-action tile → *Add to home screen*; tapping the icon connects and runs it.
- **Files page (3.3):** picture/video/PDF/design-file thumbnails, filter and *Search inside* (sub-folders), sort by name/date/size, hold to select several, download, rename, delete (PC: Recycle Bin), new folder, picture and video viewer, *Open it on the PC*.
- **Screenshot editor (3.3):** crop, draw, arrow, box, text, blur and undo before saving (Settings → Edit screenshots before saving).
- **Smooth video (3.4):** the screen comes as H.264 video (like a video call) instead of separate pictures — smoother and lighter on data. The PC uses ffmpeg (fetched once); a controlled phone uses its own video encoder. Falls back to pictures automatically. Settings → Smooth video.
- **New phones must be allowed (3.4):** the first time a phone connects, the PC asks Yes/No on its screen (also while pairing). The PC's PC Remote page lists allowed phones — set any of them to *View only* or remove it — and shows recent connections. *Ask before a new phone connects* can be turned off there.
- **View only (3.4):** watch without controlling — set by the PC for a phone, or chosen on the phone (live screen → More → View only).
- **Connection history (3.4):** device page → Connection history: which phones connected, when, how long, and denied attempts.
- **Presentation remote (3.4):** big Next / Back buttons, Start / From here / Black / End, a live picture of the slide; hold and move on it for a red laser pointer on the PC; a count-up or count-down timer that vibrates at 2 minutes left; the phone's volume buttons change slides.
- **All devices (3.4):** the grid button on the home screen shows every device at once with a live picture, battery and CPU, plus Open / Lock / Sleep buttons.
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
