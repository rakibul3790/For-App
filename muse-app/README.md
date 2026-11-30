# Muse App — Animation Studio

A simple animation app, made by Muse for Rakib.

Pick a shape, pick a motion, press Play. That is the whole app — easy to run, no account, no internet needed.

## What it does
- 6 motions: Bounce, Spin, Pulse, Slide, Fade, Rainbow
- 4 shapes: Circle, Square, Star, Heart
- Speed and size sliders, colour picker, Play / Pause
- 3 ready scenes: Sunrise, Bouncing Ball, Dancing Star
- Works offline — the animation page lives inside the app

## Build the APK
Push to `main` and GitHub Actions builds a debug APK:
`.github/workflows/muse-app-android.yml`

The APK is uploaded as an artifact named `muse-app-apk` and also published as release `muse-app-latest`.

## Run on a phone without the APK
Open `app/src/main/assets/index.html` in any browser — it is the same animation studio.
