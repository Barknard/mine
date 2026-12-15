// The six beaches. Coordinates are on the sand, in world units; the island is about 14 across.
// The camera looks from the +x +z corner, so that corner is the bottom of the screen (where the kid starts) and the
// -x -z corner is the top (out over the water, where the gulls wait).
//
// things: rock, castle, palm, lifeguard, umbrella (tap to open/fold), bridge (tap to drop/raise), fence + gate (tap),
//         deco (shell, star, weed, bucket)
// stream: a channel of water across the sand (blocks the kid; bridges cross it)
// pools:  tide pools (block the kid)
// Slow and fast ground (the route puzzle): the kid's tap walks the shortest way, but the shortest way is not always the
// quickest. Each is a list of blobs { x, z, rx, rz, a } (a: turn in radians).
//   mud       sticky and very slow (less than half speed)
//   shallows  water just deep enough to splash through, slowly; a shallow ford can cross a stream without the bridge
//   soft      soft dune sand, a bit slow
//   walks     boardwalks [{ pts: [[x, z], ...], w }]: wooden paths, faster than sand
// spawn:  where the item likes to appear. far(x, z) is beyond the middle line, seen from the kid's corner.
// gulls:  where each gull circles while it waits (out over the water); always at least 3. Wind on the windy beach.
// First Beach is also the how-to: it has one umbrella so the coach can show tapping.

const far = (k = 0) => (x, z) => x + z < k;

export const LEVELS = [
  {
    name: 'First Beach',
    kid: { x: 4.2, z: 4.2 },
    gulls: [{ x: -9.5, z: -5.0 }, { x: -8.2, z: -8.2 }, { x: -5.0, z: -9.5 }],
    things: [
      { t: 'umbrella', x: -1.4, z: -2.2, open: false, c: 0 },
      { t: 'rock', x: 0.2, z: 1.6, r: 0.55 }, { t: 'rock', x: -2.6, z: -0.6, r: 0.45 }, { t: 'rock', x: 2.2, z: -3.1, r: 0.5 },
      { t: 'deco', k: 'bucket', x: 3.2, z: 1.2 }, { t: 'deco', k: 'star', x: -1.2, z: 3.6 }, { t: 'deco', k: 'shell', x: -4.2, z: 1.8 },
      { t: 'deco', k: 'shell', x: 1.4, z: -1.0 }, { t: 'deco', k: 'weed', x: -3.6, z: -4.0 },
    ],
    spawn: { near: 3.5, far: 8 },
  },
  {
    name: 'Castles',
    kid: { x: 4.4, z: 4.0 },
    gulls: [{ x: -9.6, z: -5.6 }, { x: -8.5, z: -9.0 }, { x: -5.4, z: -9.8 }],
    things: [
      // a broken wall of sandcastles across the middle, with two gaps to find
      { t: 'castle', x: -5.0, z: 3.6 }, { t: 'castle', x: -4.0, z: 2.7 }, { t: 'castle', x: -3.0, z: 1.8 },
      { t: 'castle', x: -0.6, z: -0.4 }, { t: 'castle', x: 0.4, z: -1.3 }, { t: 'castle', x: 1.4, z: -2.2 },
      { t: 'castle', x: 3.8, z: -4.4 }, { t: 'castle', x: 4.8, z: -5.3 },
      { t: 'palm', x: -2.2, z: -2.8 }, { t: 'palm', x: 2.6, z: 2.4, seed: 2 },
      { t: 'rock', x: -4.6, z: -1.4, r: 0.5 }, { t: 'rock', x: 0.8, z: -5.0, r: 0.45 },
      { t: 'deco', k: 'star', x: 1.8, z: 4.4 }, { t: 'deco', k: 'shell', x: -3.4, z: -4.6 }, { t: 'deco', k: 'bucket', x: -1.0, z: 2.0 },
    ],
    // the nearer gap in the wall is all mud; the far gap is clean sand
    mud: [{ x: -1.75, z: 0.75, rx: 1.5, rz: 1.0, a: 0.83 }, { x: 2.0, z: 0.5, rx: 1.4, rz: 0.95, a: 0.4 }, { x: -3.6, z: -2.6, rx: 1.2, rz: 0.85, a: -0.5 }],
    // half the time it is the far gap that is muddy and the near one that is clean
    mudAlt: [{ from: 0, to: { x: 2.6, z: -3.3 } }],
    spawn: { near: 4, far: 9, prefer: far(-0.5), preferChance: 0.75 },
  },
  {
    name: 'The Stream',
    kid: { x: 4.0, z: 4.4 },
    gulls: [{ x: -9.5, z: -6.5 }, { x: -7.6, z: -9.2 }, { x: -4.6, z: -9.8 }],
    stream: { pts: [[-9, 8.5], [-4.5, 4.6], [-1.6, 1.4], [1.4, -1.0], [4.4, -4.6], [9, -8.5]], w: 0.95 },
    things: [
      { t: 'bridge', x: 0.1, z: 0.25, len: 2.7 },
      { t: 'rock', x: 2.6, z: 1.6, r: 0.5 }, { t: 'rock', x: -3.6, z: -2.4, r: 0.55 }, { t: 'rock', x: -0.8, z: -4.6, r: 0.45 },
      { t: 'palm', x: 4.6, z: 0.6, seed: 1 },
      { t: 'deco', k: 'weed', x: -2.0, z: 3.0 }, { t: 'deco', k: 'star', x: -4.6, z: -0.6 }, { t: 'deco', k: 'shell', x: 2.0, z: -4.4 },
    ],
    // a shallow ford across the stream: no bridge to tap, but splashing across is slow
    shallows: [{ x: 2.95, z: -2.8, rx: 1.45, rz: 0.62, a: 0.69 }],
    // half the time the ford is up the other end of the stream
    shallowsAlt: [{ from: 0, to: { x: -3.05, z: 3.0 } }],
    mud: [{ x: -2.6, z: -1.2, rx: 1.4, rz: 0.95, a: 0.7 }, { x: 1.6, z: 2.4, rx: 1.0, rz: 0.75, a: -0.8 }],
    spawn: { near: 4, far: 9.5, prefer: far(-1.6), preferChance: 0.8 },
  },
  {
    name: 'Umbrellas',
    kid: { x: 4.4, z: 4.4 },
    gulls: [{ x: -9.5, z: -5.0 }, { x: -7.6, z: -7.6 }, { x: -5.0, z: -9.5 }],
    things: [
      { t: 'umbrella', x: -2.0, z: 0.4, open: false, c: 0 }, { t: 'umbrella', x: 0.6, z: -2.4, open: false, c: 1 },
      { t: 'umbrella', x: -3.4, z: -3.6, open: false, c: 2 },
      { t: 'rock', x: 1.6, z: 1.8, r: 0.5 }, { t: 'castle', x: -0.6, z: 3.2 }, { t: 'castle', x: 3.0, z: -0.8 },
      { t: 'deco', k: 'bucket', x: -0.7, z: -2.9 }, { t: 'deco', k: 'star', x: 2.6, z: -3.6 }, { t: 'deco', k: 'shell', x: -4.4, z: 1.2 },
    ],
    // a fast boardwalk up the middle, soft dunes on either side of it
    walks: [{ pts: [[3.7, 2.3], [0.6, -0.2], [-3.2, -1.6]], w: 0.8 }],
    soft: [{ x: -2.8, z: 2.2, rx: 1.6, rz: 1.0, a: -0.6 }, { x: 1.8, z: -3.9, rx: 1.5, rz: 0.95, a: -0.7 }],
    spawn: { near: 4, far: 9 },
  },
  {
    name: 'Garden Gate',
    kid: { x: 4.6, z: 4.6 },
    gulls: [{ x: -9.5, z: -4.5 }, { x: -7.4, z: -7.4 }, { x: -4.5, z: -9.5 }],
    stream: { pts: [[-9, 12.2], [-3.4, 6.4], [0.6, 2.6], [3.8, -0.4], [6.4, -3.0], [12, -8.5]], w: 0.85 },
    fence: { a: [-7.2, 3.4], b: [3.4, -7.2], gate: 0.5, gw: 1.5 },
    things: [
      { t: 'bridge', x: 1.95, z: 1.3, len: 2.5 },
      { t: 'lifeguard', x: -4.2, z: -4.4 }, { t: 'palm', x: -0.4, z: 4.6, seed: 2 },
      { t: 'rock', x: 0.4, z: -0.6, r: 0.45 }, { t: 'rock', x: -1.6, z: -3.8, r: 0.5 },
      { t: 'deco', k: 'shell', x: 4.8, z: 1.4 }, { t: 'deco', k: 'star', x: -2.6, z: -1.6 }, { t: 'deco', k: 'weed', x: 1.6, z: -4.4 },
    ],
    // a boardwalk from the bridge to the gate, with mud beside it and soft dunes beyond the fence
    walks: [{ pts: [[0.7, 0.2], [-1.4, -1.4]], w: 0.8 }],
    mud: [{ x: -1.9, z: 1.0, rx: 1.3, rz: 0.95, a: 0.8 }, { x: 1.0, z: -1.9, rx: 1.3, rz: 0.95, a: 0.8 }],
    soft: [{ x: -1.2, z: -5.6, rx: 1.7, rz: 1.0, a: 0.3 }, { x: -5.6, z: -1.4, rx: 1.0, rz: 1.6, a: 0.2 }],
    spawn: { near: 4, far: 10, prefer: far(-4.4), preferChance: 0.7 },
  },
  {
    name: 'Windy Day',
    kid: { x: 4.2, z: 4.4 },
    gulls: [{ x: -9.5, z: -7.5 }, { x: -7.5, z: -9.5 }, { x: -10, z: -2.5 }],
    wind: { x: 0.9, z: -0.9, strength: 1.5, gust: 0.8 },
    stream: { pts: [[-9, 8.2], [-4.2, 4.0], [-1.2, 1.4], [1.6, -1.6], [4.6, -4.2], [9, -8.6]], w: 0.9 },
    pools: [{ x: -3.8, z: -1.8, rx: 0.9, rz: 0.7 }],
    things: [
      { t: 'bridge', x: 0.35, z: -0.05, len: 2.7 },
      { t: 'umbrella', x: -1.8, z: -2.6, open: false, c: 3 }, { t: 'umbrella', x: -4.2, z: 0.6, open: false, c: 0 },
      { t: 'umbrella', x: 0.8, z: -4.6, open: false, c: 1 },
      { t: 'palm', x: 3.6, z: 0.6 }, { t: 'rock', x: 1.6, z: 3.2, r: 0.5 }, { t: 'castle', x: -2.6, z: -5.0 },
      { t: 'deco', k: 'star', x: 3.0, z: -2.0 }, { t: 'deco', k: 'shell', x: -5.0, z: -3.8 }, { t: 'deco', k: 'bucket', x: 2.6, z: 2.0 },
    ],
    // all of it: a ford, mud and soft dunes
    shallows: [{ x: -2.7, z: 2.7, rx: 1.4, rz: 0.6, a: 0.86 }],
    mud: [{ x: -0.3, z: -2.7, rx: 1.3, rz: 0.9, a: 0.5 }, { x: 2.6, z: -4.4, rx: 1.2, rz: 0.8, a: -0.6 }, { x: -5.0, z: 0.9, rx: 1.0, rz: 0.75, a: 0.9 }],
    soft: [{ x: -4.8, z: -3.4, rx: 1.3, rz: 0.9, a: 0.5 }],
    spawn: { near: 4, far: 10, prefer: far(-1.8), preferChance: 0.75 },
  },
];

// ---------------------------------------------------------------- the climb
// The gulls get tougher beach by beach, and the kid gets a new trick to answer each new gull trick. Each beach is a
// tier; after Windy Day come made-up levels (levelgen.js), each a step tougher (more poop, a little faster...).
//   gulls  how many gulls there are (extra ones start in EXTRA_GULLS)
//   speed  how much faster they fly and walk
//   poop   drops a minute for each gull (0: none yet)
//   aim    the share of drops a gull aims at the kid, leading a moving kid like a real cheeky gull
//   block  the chance that one gull lands right in the kid's way and stands there flapping
//   shoo   tapping a gull shoos it (it tumbles and loses a moment)
// New ideas each get a short how-to stop the first time they turn up: poop (Castles), shooing (The Stream),
// hiding under an umbrella (Umbrellas), a gull in the way (Garden Gate).
export const TIERS = [
  { gulls: 3, speed: 1.00, poop: 0, aim: 0, block: 0, shoo: false, dive: 0 },          // First Beach: the how-to
  { gulls: 3, speed: 1.03, poop: 4, aim: 0, block: 0, shoo: false, dive: 0.25 },       // Castles: poop starts, just random drops; some gulls dive
  { gulls: 4, speed: 1.06, poop: 4, aim: 0, block: 0, shoo: true, dive: 0.3 },         // The Stream: one more gull, and shooing
  { gulls: 4, speed: 1.09, poop: 5, aim: 0.45, block: 0, shoo: true, dive: 0.35 },     // Umbrellas: aimed poop, umbrellas shield you
  { gulls: 5, speed: 1.12, poop: 5, aim: 0.5, block: 0.5, shoo: true, dive: 0.4 },     // Garden Gate: a gull gets in your way
  { gulls: 5, speed: 1.15, poop: 6, aim: 0.6, block: 0.6, shoo: true, dive: 0.45 },    // Windy Day: all of it, in the wind
];
// Big mode climbs harder and sooner: a fourth gull on Castles, aimed poop from The Stream, a gull in the way from
// Umbrellas, more divers, and quicker gulls every beach. The new ideas still arrive in the same order with the same
// first-time tips; they just come on stronger. (Little mode keeps TIERS: a calm climb for a toddler.)
export const BIG_TIERS = [
  { gulls: 3, speed: 1.00, poop: 0, aim: 0, block: 0, shoo: false, dive: 0 },          // First Beach: the how-to
  { gulls: 4, speed: 1.07, poop: 5, aim: 0, block: 0, shoo: false, dive: 0.35 },       // Castles
  { gulls: 4, speed: 1.14, poop: 6, aim: 0.3, block: 0, shoo: true, dive: 0.45 },      // The Stream
  { gulls: 5, speed: 1.21, poop: 7, aim: 0.55, block: 0.35, shoo: true, dive: 0.5 },   // Umbrellas
  { gulls: 5, speed: 1.28, poop: 7, aim: 0.65, block: 0.6, shoo: true, dive: 0.55 },   // Garden Gate
  { gulls: 6, speed: 1.35, poop: 8, aim: 0.75, block: 0.7, shoo: true, dive: 0.6 },    // Windy Day
];
// level n (0-based): the six hand-made beaches use the lists above; every made-up level after them (see levelgen.js)
// is a small step tougher than the one before, until it levels off at about level 27 (Big) or 26 (Little)
export function tierFor(n, big = false) {
  if (n < LEVELS.length) return { ...(big ? BIG_TIERS : TIERS)[n], n };
  const k = n - LEVELS.length + 1;   // 1 at level 7
  if (big) {
    return { gulls: 6, speed: Math.min(1.6, 1.35 + 0.0125 * k), poop: Math.min(11, 8 + Math.floor(k / 4)), aim: Math.min(0.9, 0.75 + 0.0075 * k),
      block: Math.min(0.85, 0.7 + 0.0075 * k), shoo: true, dive: Math.min(0.75, 0.6 + 0.0075 * k), n };
  }
  return { gulls: k >= 6 ? 6 : 5, speed: Math.min(1.3, 1.15 + 0.0075 * k), poop: Math.min(9, 6 + Math.floor(k / 5)), aim: Math.min(0.8, 0.6 + 0.01 * k),
    block: Math.min(0.8, 0.6 + 0.01 * k), shoo: true, dive: Math.min(0.6, 0.45 + 0.0075 * k), n };
}
// where extra gulls first appear (they roam off anywhere from there), out over the water at the top of the screen
export const EXTRA_GULLS = [{ x: -7.0, z: -3.0 }, { x: -3.0, z: -7.0 }, { x: -6.6, z: -6.6 }];
