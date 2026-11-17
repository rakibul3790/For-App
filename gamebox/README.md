# Game Box (Android)

Mini-game box for recording gameplay videos — 14 games: Territory Wars, Marble Race, Ring Escape, Rock Paper Scissors, Weapon Battle, Escape Multiplier, Growing Square, Elimination Wheel, Sumo Balls, Snake Arena, Plinko Duel, Color Sand Race, Horse Race, Tug of War.
Every round is randomized. Tap **● Record** — the game starts, records itself (video + sound) and saves to
`Movies/GameBox` on the phone when the match ends.

- The games live in `app/src/main/assets/index.html` (one file). New games register with `GameBox.register({...})`.
- The APK is built by GitHub Actions (`.github/workflows/gamebox-android.yml`) on every push to `gamebox/`
  and published under **Releases** as `game-box.apk` (release "Game Box (latest build)").
