# Second Space — One UI–style private virtual phone

A full-screen "second phone" inside one Android app: its own Home screen, App drawer, Quick panel,
navigation bar, and five private apps (Gallery vault, My Files, Internet, Notes, Settings).
Everything is stored in the app's private storage, so it never shows up in the real Gallery or My Files.

### v2 — One UI 9 design
- **Icons:** Samsung's real One UI glyphs (886 icons from [OneUIProject/oneui-icons](https://github.com/OneUIProject/oneui-icons), MIT), including the two-tone Settings category icons and My Files file-type icons. The launcher icons are drawn in the One UI 8.5/9 3D squircle style.
- **Colors** sampled from real One UI 8 (SESL8) dark screens: background `#010102`, cards `#17171a`, secondary text `#a2a2a3`.
- **Quick panel** laid out like One UI 9: Wi-Fi/Bluetooth pills, media card, thick vertical brightness and volume sliders, sound-mode segment, round toggles; floating glass over a strong blur. Notifications open from the left of the status bar, the Quick panel from the right.
- **Lock screen** with big clock, Now Bar pill and fingerprint indicator → Samsung-style PIN pad.
- **Recents** shrinks the live app windows into cards (swipe sideways, swipe up to close).
- **Apps** rebuilt on a One UI component kit (`src/ui/oui/`): expandable app bars, rounded list groups, SESL-style switches and radios, popup menus, bottom action bars, Gallery's One UI 9 selection tray.

**Stack:** React 18 + TypeScript + Tailwind + Framer Motion, packaged with **Capacitor 7**, plus two
custom native Java plugins.

### Why Capacitor and not React Native
For this app Capacitor is the better choice: the whole OS shell is animated layered UI (springs, blur,
gestures), and React + Framer Motion handles that easily. The few native things it needs (FLAG_SECURE,
immersive mode, biometrics, real WebViews for the browser) are small Java plugins. React Native would only
help with very heavy native lists, and this app doesn't have those.

---

## Folder structure

```
second-space/
├─ .github/workflows/build-apk.yml   ← GitHub builds the APK (no PC needed)
├─ capacitor.config.ts               ← appId com.rakib.secondspace, WebView debugging OFF
├─ index.html                        ← strict CSP (only Open-Meteo weather allowed to fetch)
├─ keystore/debug.keystore           ← fixed signing key → updates install over the old app
├─ scripts/patch-android.mjs         ← copies native/ overrides into the generated android/ project
├─ native/android/app/src/main/
│  ├─ AndroidManifest.xml            ← excludeFromRecents, no backup, portrait, own task
│  ├─ java/com/rakib/secondspace/
│  │  ├─ MainActivity.java           ← FLAG_SECURE, immersive sticky, auto-kill on leave, keyboard insets
│  │  ├─ StealthPlugin.java          ← biometric, brightness, volume, battery/network, panic exit
│  │  └─ PrivateBrowserPlugin.java   ← one real Android WebView per browser tab
│  └─ res/                           ← black launch theme, app icon, data-extraction rules
└─ src/
   ├─ main.tsx
   ├─ os/                            ← THE VIRTUAL OS
   │  ├─ store.ts                    ← Window & state manager (zustand): windows, focus, back stack, overlays
   │  ├─ Shell.tsx                   ← composes everything + host Back gesture → internal Back
   │  ├─ WindowManager.tsx           ← keeps apps mounted, icon zoom, live Recents cards
   │  ├─ HomeScreen.tsx  Weather.tsx ← clock + weather widget, home grid, 4-app dock
   │  ├─ AppDrawer.tsx               ← swipe up; search bar at the bottom
   │  ├─ QuickPanel.tsx              ← swipe down; toggles, brightness, volume, Panic Exit
   │  ├─ NotificationPanel.tsx  NavBar.tsx ← notifications; internal gesture bar or buttons
   │  ├─ LockScreen.tsx              ← PIN setup/unlock, fingerprint, brute-force cooldown
   │  └─ StatusBar.tsx  gestures.ts  apps.tsx  wallpapers.ts
   ├─ apps/  Gallery · Files · Browser (Samsung Internet) · Notes (Samsung Notes) · Settings
   ├─ lib/   db.ts (IndexedDB vault) · backup.ts (AES-256 .ssb) · crypto.ts · media.ts · native.ts
   └─ ui/    oui/ (One UI kit: icons, app icons, Page, Group/Row, Switch…) · Dialogs · Media
```

## Build the APK (from your phone)

1. Upload this folder to a GitHub repository (the `.github` folder must be at the repo root).
2. GitHub runs **Actions → Build Second Space APK** automatically on every push (you can also tap **Run workflow**).
3. When it finishes, open the run and download **SecondSpace-apk** → `app-debug.apk` → install it.

Each new build is signed with the same key in `keystore/`, so it installs as an **update** and keeps your vault.
(Uninstalling the app deletes the vault, so export a backup first.)

## Opening it like "a second phone"

**Android does not tell any app — or Samsung Routines — *which* finger unlocked the phone.**
Every enrolled fingerprint unlocks the phone the same way, so a "secret finger → open Second Space" routine
can't be built on any Samsung phone. Here are setups that do work:

- **Side button (recommended):** Settings → Advanced features → Side button → Double press → *Open app* → Second Space.
  Double-press → Second Space opens straight away → your fingerprint (or PIN) unlocks it.
- **Routines:** trigger "When the phone is unlocked" + a condition (a specific Wi-Fi, an NFC tag, a time) → *Open app*.
- **Hide the icon:** Home screen settings → *Hide apps on Home and Apps screens*. The side button and Routines can still open it.

## Security behaviour

| What | How |
|---|---|
| No screenshots / screen recording / Recents preview | `FLAG_SECURE` + `setRecentsScreenshotEnabled(false)` |
| Never listed in Recent apps | `excludeFromRecents`, `autoRemoveFromRecents`, `taskAffinity=""` |
| Auto-kill | `onStop` (Home gesture, app switch, screen off) → `finishAndRemoveTask()` + process killed → always starts at the lock screen |
| File picker exception | `suspendKill()` is called just before the system picker opens, so importing doesn't trigger the auto-kill |
| Not in Google backup / Smart Switch | `allowBackup=false` + `data_extraction_rules.xml` |
| Data location | IndexedDB in `/data/data/com.rakib.secondspace/` (MediaStore never scans it) |
| PINs | PBKDF2-SHA256 (150k rounds) + salt; 5 wrong tries → 30 s cooldown that grows |
| Backups | AES-256-GCM, PBKDF2 250k, streamed in 4 MB encrypted frames (big videos are fine) |
| Browser | Real WebViews; intent:/market: links blocked; downloads ignored (they'd land in public Downloads); "Clear session" wipes cookies/cache/storage of visited sites only |

## Run in a desktop browser (for UI tweaks)

```
npm install
npm run dev
```
Native-only features (fingerprint, real brightness, native browser tabs) use stand-ins on desktop;
the browser falls back to an iframe there.
