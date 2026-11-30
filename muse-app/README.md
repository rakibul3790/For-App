# Muse Agent — Autonomous Agent (Interface v1.1)

Liquid-glass redesign, clean card home, outline SVG navigation, animations.
Fixed in v1.1: MainActivity now hands every http(s) link and window.open()
to the phone browser via Intent, so Connect actually opens the official
sign-in page instead of failing inside the WebView.

Mobile-first autonomous agent app, in the style of Manus and OpenClaw:
plan first, show steps and tools, act only after approval, then report back.

## V1 — interface only
- Chat: Bengali / English commands, voice input when the phone supports it
- Plan card for every command, with Approve → adds steps to Tasks
- Tasks, Memory (saved on the phone, updates when you connect a service)
- Connect: one tap opens the official sign-in page for Drive, Gmail, Calendar, Docs, GitHub, Vercel, YouTube, Facebook, Instagram, Spotify — sign in there, come back and tap "I connected", status stays saved
- Settings: Light / Dark / System, text size 85–130%, language
- Works offline, no account needed inside the app, no password asked inside the app

Note: full OAuth token storage like Muse's own connectors needs a server with
client IDs — V1 opens the official provider page and saves the connected
status + memory on the phone. Real token-based work is the next step.

## Build
Android WebView wrapper (`com.rakib.museapp`, SDK 35, Java 17, Gradle 8.10.2)
loading `app/src/main/assets/index.html`.
GitHub Actions (`.github/workflows/muse-app-android.yml`) builds the debug APK
on every push to `muse-app/**` and publishes release `muse-app-latest`.

## Next steps (after Perez tests this install)
Real tools, real connections and real execution — one command at a time.
