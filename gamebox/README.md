# Game Box (Android)

Mini-game box for recording gameplay videos: Territory Wars, Marble Race, Ring Escape, Rock Paper Scissors.
Every round is randomized. Tap **● Record** — the game starts, records itself (video + sound) and saves to
`Movies/GameBox` on the phone when the match ends.

- The games live in `app/src/main/assets/index.html` (one file). New games register with `GameBox.register({...})`.
- The APK is built by GitHub Actions (`.github/workflows/gamebox-android.yml`) on every push to `gamebox/`
  and published under **Releases** as `game-box.apk` (release "Game Box (latest build)").
