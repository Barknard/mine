# MINE!

A touch-screen beach puzzle race for small children, from 9th Rivet. Walk to the mystery thing before the squawking seagulls do. Win three before the gulls win three in a row and you clear the beach.

- Six beaches, each with a new idea: sandcastle walls, a stream with a bridge, umbrellas, a garden gate, a windy day
- Gulls fly or land and walk, poop (you slip on it, or it lands in your eyes), get faster and more cunning beach by beach
- Little and Big modes, a hidden head start that keeps races fair, and a grown-up corner (hold two fingers top-left for 2 seconds)
- Plays in the browser, made for iPad and phones; install it to the home screen to play offline

Built with three.js. Sound credits are in CREDITS.md.

## Run it

Serve the folder with any static web server (for example `python3 -m http.server`) and open `index.html`.

## Build

The page loads `mine.js`, one file built from `src/` and three.js. After changing anything in `src/`, run `npm install` once and then `npm run build`, and commit the new `mine.js`.

## Versions

- `v1` branch: the first full version, kept as it was
- `main`: the latest

## License

Source available, not for profit: the game's code, art and Eddie's gull recordings are under the PolyForm Noncommercial License 1.0.0 (see `LICENSE`). Anyone may use, change and share them for noncommercial purposes; selling them or using them to make money is not allowed.

Some files keep their own terms: three.js is MIT (`vendor/three-LICENSE.txt`, and `mine.js.LEGAL.txt` / `genworker.js.LEGAL.txt` for the built files), and the other sound effects are CC0 1.0, each listed in `CREDITS.md`.
