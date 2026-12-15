# Credits

## Code

- **three.js** r186.1 (https://threejs.org), MIT licence, copyright the three.js authors. Bundled in `vendor/three.min.js`; licence text in `vendor/three-LICENSE.txt`.
- Shared cartoon look (`src/toon.js`) comes from Excavate (same author).

## Sounds

The gull voices are Eddie's own recordings. Everything else is CC0 1.0 (public domain; no credit needed, listed anyway).

Everything was converted to mono MP3 and made quieter for small ears (loudness normalised, about -18 to -26 LUFS). Silence at the ends was trimmed; nothing else changed. Freesound, OpenGameArt and kenney.nl can't be reached from the build machine, so each file was taken from a public GitHub project that keeps an unchanged copy and records its CC0 licence. Both the original and the copy are listed.

| File | Use | Original | Author | Licence | Copy taken from |
|---|---|---|---|---|---|
| `sfx/squawk-1.mp3` to `squawk-7.mp3` | every gull call and the "MINE!" squawk. Each gull has its own voice: squawk-1/2 (1a, 1b), squawk-3/6 (2a, 2c), squawk-4/5/7 (4a, 4b, 4c) | Eddie's own recordings (gull_squawk_1a, 1b, 2a, 4a, 4b, then 2c and 4c), sent Dec 14 2026 | Eddie | his own files | sent directly in the project chat |
| `sfx/step-sand-1..5.mp3` | the kid's steps on sand | Kenney "Impact Sounds" (footstep_snow_000 to 004), https://kenney.nl/assets/impact-sounds | Kenney | CC0 1.0 | github.com/8bitprodigy/WestMonster_FPS_Base (audio/sfx/footsteps) |
| `sfx/step-wood-1..5.mp3` | steps on the bridge | Kenney "Impact Sounds" (footstep_wood_000 to 004) | Kenney | CC0 1.0 | same as above |
| `sfx/bridge-thump.mp3` | bridge lands | Kenney "Impact Sounds" (impactSoft_medium_001) | Kenney | CC0 1.0 | github.com/Gyrth/SketchyRenderer (Sounds) |
| `sfx/waves.mp3` | the sea, looped | "fiji_beach", https://freesound.org/people/c97059890/sounds/21754/ | c97059890 | CC0 1.0 | github.com/minetest-technic/technic_game (mods/ambience/sounds/fiji_beach.ogg; its SoundLicenses.txt lists it as CC0) |
| `sfx/beach-won.mp3` | you cleared the beach | Kenney "Music Jingles" (jingles_STEEL02), https://kenney.nl/assets/music-jingles | Kenney | CC0 1.0 | github.com/iree-gd/iree.gd (sample/assets/audio/steel_jingles) |
| `sfx/catch.mp3` | you got the item | Kenney "Music Jingles" (jingles_STEEL10) | Kenney | CC0 1.0 | same as above |
| `sfx/beach-lost.mp3` | the gulls got 3 in a row | Kenney "Music Jingles" (jingles_STEEL05) | Kenney | CC0 1.0 | same as above |
| `sfx/item-pop.mp3`, `tap.mp3` | the item appears, a tap on the sand | Kenney "Interface Sounds" (pluck_001, drop_002), https://kenney.nl/assets/interface-sounds | Kenney | CC0 1.0 | github.com/Calinou/kenney-interface-sounds |
| `sfx/umbrella-open.mp3`, `umbrella-fold.mp3`, `gate.mp3` | umbrellas and the gate | Kenney "Interface Sounds" (maximize_006, minimize_006, switch_002) | Kenney | CC0 1.0 | same as above |

Made in code (no recording): wing flaps, the wind on the windy beach, and a fallback for every sound if a file fails to load.
