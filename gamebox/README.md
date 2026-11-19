# Game Box (Android)

Mini-game box for recording gameplay videos — 59 games (territory, races, battles, satisfying sims, funny-sound games, squeeze-and-double games that burst when full, turbine split, trap multiplier, flood escape maze race, Free For All weapons battle, Water Sort, Domino Cascade, Stack Duel, Hoops Shootout, Neon Pinball, Planet Wars, Laser Dodge, Fill Race, Gravity Maze, Penalty Shootout, Thumb Beat rhythm video, and a Merge Games category with Pick Your Duck, Feast, Kitty, Puppy and Ducky merge), a big "Pick your color" intro card on race games, light & dark mode, and a + button to import your own game files (see `GAME_TEMPLATE.js`).
Every round is randomized. Tap **● Record** — the game starts, records itself (video + sound) and saves to
`Movies/GameBox` on the phone when the match ends.

- The games live in `app/src/main/assets/index.html` (one file). New games register with `GameBox.register({...})`.
- The APK is built by GitHub Actions (`.github/workflows/gamebox-android.yml`) on every push to `gamebox/`
  and published under **Releases** as `game-box.apk` (release "Game Box (latest build)").
