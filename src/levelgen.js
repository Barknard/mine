// The level maker. After the six hand-made beaches, every level is made up fresh from a seed, then checked against a
// short list of level design rules before anyone plays it. A made-up beach that breaks a rule is thrown away and
// made again (with the knobs turned toward what it missed); the first one that passes every check is the level.
//
// The rules (each one is a check in check() below):
//   start    the kid starts on open sand with room round it
//   reach    every bit of sand can be reached (with bridges down and gates open): no walled-off corners
//   room     enough open sand to run about on: obstacles shape the race, they don't fill the beach
//   spots    plenty of places for the item on the far side of the beach's idea (across the wall, the stream...)
//   ways     at least two different ways across: block the quickest way and there is still another (a choice,
//            not a corridor)
//   route    the quick way beats the straight way by a clear margin (the route puzzle), more on later levels
//   fair     no item spot is so far away that the race is lost before it starts
//   clutter  nothing overlaps, and there is a limit to how many things stand on the sand
//   fresh    the main idea is not the same as the last level's
//   harder   the beach is measurably harder than the level before it, and within reach of the next: hardness
//            climbs level by level (Little mode climbs more slowly and levels off sooner)
// The gulls get tougher every level too (levels.js tierFor), so even a beach that sits at its hardness cap is a
// harder race than the one before.
import { World, planWorld } from './world.js';
import { Grid } from './grid.js';
import { LEVELS } from './levels.js';
import { KID_SPEED } from './kid.js';
import { mirrorLevel } from './vary.js';
import { helpersAt } from './helpers.js';

export const HANDMADE = LEVELS.length;

// ---------------------------------------------------------------- seeded random numbers
export function hash(...xs) {
  let h = 2166136261 >>> 0;
  for (const x of xs) { h ^= (x >>> 0) + 0x9e3779b9 + (h << 6) + (h >>> 2); h = Math.imul(h, 16777619) >>> 0; }
  return h >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.range = (lo, hi) => lo + f() * (hi - lo);
  f.int = (lo, hi) => Math.floor(lo + f() * (hi - lo + 1));
  f.pick = (list) => list[Math.floor(f() * list.length)];
  return f;
}

// ---------------------------------------------------------------- measuring a beach
const far = (k = 0) => (x, z) => x + z < k;
const cache = new Map();
function planGrid(L) {
  const w = planWorld(L), g = new Grid(w);
  g.rebuild();
  return { w, g };
}
// places the item could pop up, as the game picks them (see Game.pickSpot): open, dry, not in mud, the right
// distance from the kid, mostly on the far side
function sampleSpots(L, w, g, r, n = 28) {
  const s = L.spawn, kid = L.kid, out = [];
  for (let tries = 0; tries < 600 && out.length < n; tries++) {
    const x = r.range(-6.4, 6.4), z = r.range(-6.4, 6.4);
    if (!g.free(x, z, g.best) || w.coast(x, z) < 0.9) continue;
    if (s.prefer && !s.prefer(x, z) && tries < 450) continue;
    const d = Math.hypot(x - kid.x, z - kid.z);
    if (d < s.near || d > s.far) continue;
    if (w.speedAt(x, z) < 0.95) continue;
    if (w.toggles.some((t) => t.kind === 'umbrella' && Math.hypot(x - t.x, z - t.z) < 1.6)) continue;
    out.push([x, z]);
  }
  return out;
}
// everything the checks need, measured once
export function measure(L, seed = 1) {
  const { w, g } = planGrid(L);
  const r = rng(seed ^ 0x5bd1e995);
  const kid = L.kid, N = g.n;
  const m = { startOpen: g.free(kid.x, kid.z, g.best) && g.free(kid.x, kid.z, g.open) };
  let open = 0, land = 0;
  for (let k = 0; k < g.best.length; k++) {
    open += g.best[k];
    if (w.coast(g.wx(k % N), g.wx((k / N) | 0)) > 0.25) land++;
  }
  m.open = open; m.room = open / Math.max(1, land);
  const flood = g.flood(kid.x, kid.z, g.best), fast = g.flood(kid.x, kid.z, g.best, true), now = g.flood(kid.x, kid.z, g.open);
  let reach = 0; if (flood) for (let k = 0; k < flood.g.length; k++) if (flood.g[k] < 1e9) reach++;
  m.reach = reach / Math.max(1, open);
  const spots = m.startOpen ? sampleSpots(L, w, g, r) : [];
  m.spots = spots.length;
  let gap = 0, quick = 0, maxQuick = 0, big = 0, shut = 0;
  for (const [x, z] of spots) {
    const p = g.routeFrom(flood, x, z), q = g.routeFrom(fast, x, z);
    const tn = g.pathTime(kid.x, kid.z, p) / KID_SPEED, tq = g.pathTime(kid.x, kid.z, q) / KID_SPEED;
    if (!isFinite(tn) || !isFinite(tq)) { maxQuick = 1e9; continue; }
    gap += Math.max(0, tn - tq); quick += tq; maxQuick = Math.max(maxQuick, tq);
    if (tn - tq > 0.4) big++;
    if (!now || now.g[g.cx(z) * N + g.cx(x)] >= 1e9) shut++;   // needs a bridge or gate first
  }
  const k = Math.max(1, spots.length);
  m.gap = gap / k; m.gapShare = big / k; m.quick = quick / k; m.maxQuick = maxQuick; m.shut = shut / k;
  // two ways across: block a wide strip along the quickest way to the middle of the far spots and see how many of the
  // far spots can still be reached some other way
  m.ways = 0;
  if (spots.length >= 4) {
    const blocked = new Uint8Array(g.best);
    let ok = 0, tried = 0;
    const tgt = spots.slice().sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]))[Math.floor(spots.length / 2)];
    const q = g.routeFrom(fast, tgt[0], tgt[1]);
    if (q) {
      let ax = kid.x, az = kid.z;
      for (const p of q) {
        const n = Math.ceil(Math.hypot(p[0] - ax, p[1] - az) / 0.1);
        for (let s = 0; s <= n; s++) {
          const x = ax + (p[0] - ax) * s / n, z = az + (p[1] - az) * s / n;
          if (Math.hypot(x - kid.x, z - kid.z) < 1.3) continue;
          for (let dj = -4; dj <= 4; dj++) for (let di = -4; di <= 4; di++) {
            if (di * di + dj * dj > 16) continue;
            const i = g.cx(x) + di, j = g.cx(z) + dj;
            if (i >= 0 && j >= 0 && i < N && j < N) blocked[j * N + i] = 0;
          }
        }
        ax = p[0]; az = p[1];
      }
      const f2 = g.flood(kid.x, kid.z, blocked);
      for (const [x, z] of spots) {
        const kk = g.cx(z) * N + g.cx(x);
        if (!blocked[kk]) continue;
        tried++;
        if (f2 && f2.g[kk] < 1e9) ok++;
      }
      m.ways = tried ? ok / tried : 0;
    }
  }
  // clutter: things that stand on the sand, and whether any two overlap
  const solid = L.things.filter((t) => World.footprint(t) > 0.1);
  m.things = solid.length;
  m.overlap = 0;
  for (let a = 0; a < solid.length; a++) for (let b = a + 1; b < solid.length; b++) {
    const A = solid[a], B = solid[b];
    if (A.t === 'castle' && B.t === 'castle') continue;   // a castle wall is meant to touch
    if (Math.hypot(A.x - B.x, A.z - B.z) < World.footprint(A) + World.footprint(B) + 0.12) m.overlap++;
  }
  // the slow part of the path grid, handed to the game so it need not work it out again when this beach is built
  Object.defineProperty(m, 'grid', { value: { base: g.base, baseCost: g.baseCost, touch: g.touch, baseFor: g.baseFor }, enumerable: false });
  // hardness, in seconds a player who ignores the beach's idea loses (and a little for long races and needed taps)
  m.hard = m.gap + 0.06 * m.quick + 0.5 * m.shut + 0.4 * (1 - Math.min(1, m.room / 0.85));
  return m;
}

// ---------------------------------------------------------------- the rules, as numbers
// how hard (see measure) a made-up beach has to be at level n: a band that slides up a step every level, then stops
// at a cap (past the cap the gulls still get tougher every level). The floor of the band always rises, so no level
// can be easier than the floor of the one before it; the band is wide enough that the maker can hit it in a few tries.
const CURVE = {
  big: { from: 1.0, step: 0.04, cap: 1.8, width: 0.35, gap: [0.35, 0.02, 0.75], share: 0.3, kit: 0.06 },
  little: { from: 0.55, step: 0.03, cap: 0.9, width: 0.25, gap: [0.15, 0.01, 0.3], share: 0.12, kit: 0 },
};
// Each helper in the kid's bag (helpers.js) is worth a little time in one race per beach, so in Big mode the band
// asks that much more of the beach for each one (kit), up to the same cap. Little mode leaves the bag as a pure bonus.
export function hardBand(n, little) {
  const c = CURVE[little ? 'little' : 'big'], k = n - HANDMADE;
  const lo = Math.min(c.cap, c.from + c.step * k + c.kit * helpersAt(n));   // (the bump brings the cap sooner, never past it)
  return [lo, lo + c.width];
}
const RULES = {
  start: (m) => m.startOpen,
  reach: (m) => m.reach >= 0.97,
  room: (m) => m.room >= 0.66,
  spots: (m) => m.spots >= 20,
  ways: (m) => m.ways >= 0.5,
  route: (m, n, little) => { const g = CURVE[little ? 'little' : 'big'].gap; return m.gap >= Math.min(g[2], g[0] + g[1] * (n - HANDMADE)) && m.gapShare >= CURVE[little ? 'little' : 'big'].share; },
  fair: (m) => m.maxQuick <= 6.8,
  clutter: (m) => m.overlap === 0 && m.things <= 34,
  fresh: (m, n, little, L, prev) => L.theme !== prev,
  harder: (m, n, little) => { const [lo, hi] = hardBand(n, little); return m.hard >= lo && m.hard < hi; },
};
export const RULE_NAMES = Object.keys(RULES);
// a beach that breaks one of these is never played (the others only make it a little off the curve)
export const HARD_RULES = ['start', 'reach', 'room', 'spots', 'ways', 'clutter'];
export function check(L, m, n, little, prevTheme) {
  return RULE_NAMES.filter((k) => !RULES[k](m, n, little, L, prevTheme));
}

// ---------------------------------------------------------------- making a beach
// Positions on the beach in two numbers: u runs from the gulls' corner of the sea (-8) up to the kid's corner (+8),
// c runs across the beach. The ideas of a beach (a wall, a stream, a fence, a row of pools) run across it, at some u.
const S2 = Math.SQRT1_2;
const P = (u, c) => ({ x: (u + c) * S2, z: (u - c) * S2 });
const coast = (x, z) => World.prototype.coast.call({ flip: false }, x, z);
const ACROSS = Math.PI / 4;   // a blob turned this way has its long side pointing from the kid's corner to the sea
const NAMES = { wall: 'Castle Wall', stream: 'Bridge and Ford', fence: 'Long Fence', pools: 'Rock Pools', boardwalk: 'Boardwalk Dunes' };
export const THEMES = Object.keys(NAMES);

// the main idea of level n in run `run`: the five ideas in a shuffled order, a fresh shuffle every five levels, and
// never the same idea twice in a row
export function themeOf(run, n) {
  const k = n - HANDMADE;
  if (k < 0) return null;
  const order = (block) => {
    const r = rng(hash(run, 77, block)), o = THEMES.slice();
    for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    return o;
  };
  // (a swap only moves the first two, so the last of the block before is the same with or without its own swap)
  const b = Math.floor(k / 5), o = order(b);
  if (b > 0 && o[0] === order(b - 1)[4]) [o[0], o[1]] = [o[1], o[0]];
  return o[k % 5];
}

function streamDist(pts, x, z) {
  let d = 1e9;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return d;
}

// one made-up beach. f: how far up the climb (0 at level 7, 1 by about level 27). knob: more or less slow ground
// (the maker turns it when a try comes out too easy or too hard)
function build(n, run, a, little, knob) {
  const r = rng(hash(run, n, a));
  const theme = themeOf(run, n), f = Math.min(1, (n - HANDMADE) / 20);
  const ku = r.range(6.0, 6.35), kc = r.range(-0.35, 0.35);
  const L = {
    name: `${NAMES[theme]} (level ${n + 1})`, theme, made: { n, run, a },
    kid: P(ku, kc),
    gulls: r.pick(LEVELS).gulls.map((g) => ({ ...g })),
    things: [], mud: [], soft: [], shallows: [], pools: [], walks: [],
  };
  const kid = L.kid;
  // what is already on the sand, for keeping new things apart
  const taken = [];
  const clearOf = (x, z, pad) => {
    if (L.stream && streamDist(L.stream.pts, x, z) < L.stream.w + pad) return false;
    if (L.pools.some((p) => Math.hypot((x - p.x) / (p.rx + pad), (z - p.z) / (p.rz + pad)) < 1)) return false;
    if (L.fence && streamDist([L.fence.a, L.fence.b], x, z) < pad + 0.2) return false;
    if (L.walks.some((w) => streamDist(w.pts, x, z) < w.w / 2 + pad)) return false;
    return !taken.some((t) => Math.hypot(x - t.x, z - t.z) < t.r + pad);
  };
  const put = (th, r0) => { L.things.push(th); taken.push({ x: th.x, z: th.z, r: r0 }); };
  const place = (make, r0, pad, tries = 40, band = [-5.5, 4.2]) => {
    for (let k = 0; k < tries; k++) {
      const p = P(r.range(band[0], band[1]), r.range(-5.5, 5.5));
      if (coast(p.x, p.z) < 1.2 || Math.hypot(p.x - kid.x, p.z - kid.z) < 1.8 || !clearOf(p.x, p.z, r0 + pad)) continue;
      put(make(p), r0);
      return p;
    }
    return null;
  };
  taken.push({ x: kid.x, z: kid.z, r: 1.2 });

  // ---- the main idea, across the beach at line u0
  let line = r.range(-1.2, 1.0);
  const second = f > 0.25 && r() < 0.35 + 0.4 * f;   // later levels often have a second idea further up the beach
  if (second) line = r.range(0.6, 1.4);
  const ideas = [theme];
  if (second) ideas.push(r.pick(['wall', 'pools', 'stream'].filter((t) => t !== theme && !(theme === 'stream' && t === 'stream'))));
  ideas.forEach((idea, which) => {
    const u0 = which === 0 ? line : r.range(-3.9, -2.9);
    const gaps = [], ph = r.range(0, 6);
    const pickGaps = (k, lo, hi, apart) => {
      for (let t = 0; t < 60 && gaps.length < k; t++) { const c = r.range(lo, hi); if (gaps.every((g) => Math.abs(g - c) > apart)) gaps.push(c); }
      return gaps;
    };
    if (idea === 'wall') {
      // castles shoulder to shoulder, with two or three gaps; one gap is muddy
      pickGaps(f > 0.55 || which ? 2 : r.int(2, 3), -4.6, 4.6, 2.8);
      for (let c = -10; c <= 10; c += 1.3) {
        if (gaps.some((g) => Math.abs(c - g) < 1.05)) continue;
        const p = P(u0 + 0.3 * Math.sin(c * 0.6 + ph), c);
        if (coast(p.x, p.z) < -0.15) continue;
        put({ t: 'castle', ...p }, 0.48);
      }
      const g = r.pick(gaps), p = P(u0 + 0.3 * Math.sin(g * 0.6 + ph), g);
      L.mud.push({ ...p, rx: r.range(1.3, 1.6), rz: r.range(0.85, 1.05), a: ACROSS + r.range(-0.2, 0.2) });
    } else if (idea === 'pools') {
      // a row of tide pools with rocks between, and gaps to find
      pickGaps(f > 0.55 || which ? 2 : 3, -4.4, 4.4, 2.8);
      let c = -8;
      while (c < 8) {
        const w = r.range(1.6, 2.4), mid = c + w / 2;
        if (!gaps.some((g) => Math.abs(mid - g) < 1.1 + w / 2)) {
          const p = P(u0 + r.range(-0.3, 0.3), mid);
          if (coast(p.x, p.z) > 0.6) { L.pools.push({ ...p, rx: w * 0.42, rz: r.range(0.6, 0.85), a: 0 }); taken.push({ x: p.x, z: p.z, r: w * 0.45 }); }
          else if (coast(p.x, p.z) > -0.4) put({ t: 'rock', ...p, r: 0.55 }, 0.55);
        }
        c += w * 0.82;
      }
      // pools take x/z radii, not turned: make them round-ish along the row
      for (const p of L.pools) { const s = (p.rx + p.rz) / 2; p.rx = p.rz = s; }
    } else if (idea === 'stream') {
      const pts = [];
      for (let c = -13; c <= 13.01; c += 3.25) { const p = P(u0 + 0.55 * Math.sin(c * 0.33 + ph), c); pts.push([p.x, p.z]); }
      L.stream = { pts, w: r.range(0.85, 0.95) };
      const cb = r.range(-2.8, 2.8), b = P(u0 + 0.55 * Math.sin(cb * 0.33 + ph), cb);
      L.things.push({ t: 'bridge', x: b.x, z: b.z, len: 2.7 });
      taken.push({ x: b.x, z: b.z, r: 1.6 });
      // the ford, well along the stream from the bridge
      for (let t = 0; t < 30; t++) {
        const cf = r.range(-5, 5);
        if (Math.abs(cf - cb) < 3.4) continue;
        const p = P(u0 + 0.55 * Math.sin(cf * 0.33 + ph), cf);
        if (coast(p.x, p.z) < 1.6) continue;
        const slope = 0.55 * 0.33 * Math.cos(cf * 0.33 + ph);   // du/dc of the stream there
        L.shallows.push({ ...p, rx: r.range(1.4, 1.55), rz: r.range(0.58, 0.66), a: ACROSS - Math.atan(slope) });
        taken.push({ x: p.x, z: p.z, r: 1.5 });
        break;
      }
    } else if (idea === 'fence') {
      // a long fence with a gate; the far end stops short on the sand, so there is a long way round too
      const end = r.range(2.6, 4.2), side = r() < 0.5 ? 1 : -1;
      const A = P(u0, -12 * side), B = P(u0, end * side);
      const cg = r.range(-3.2, end - 2.0);
      L.fence = { a: [A.x, A.z], b: [B.x, B.z], gate: (cg + 12) / (end + 12), gw: 1.5 };
      const g = P(u0, cg * side);
      taken.push({ x: g.x, z: g.z, r: 1.2 });
      // mud on the near side of the gate or round the fence's end (one of them)
      const m = r() < 0.5 ? P(u0 + 1.0, cg * side) : P(u0 + 0.2, (end + 1.1) * side);
      if (coast(m.x, m.z) > 0.8) L.mud.push({ ...m, rx: r.range(1.1, 1.4), rz: r.range(0.8, 1.0), a: ACROSS + r.range(-0.3, 0.3) });
    } else if (idea === 'boardwalk') {
      // a zigzag boardwalk up the beach (fast), with soft dunes and mud over the straight way
      const s = r() < 0.5 ? 1 : -1, w = r.range(0.75, 0.85);
      const pts = [[ku - 1.6, kc], [ku - 4.0, 2.2 * s], [ku - 7.0, -1.6 * s], [ku - 9.6, 1.4 * s]].map(([u, c]) => { const p = P(u, c); return [p.x, p.z]; });
      L.walks.push({ pts, w });
      for (const [u, c] of [[2.6, -0.6 * s], [-0.6, 0.6 * s], [-3.4, 0]]) {
        const p = P(u + r.range(-0.3, 0.3), c);
        if (!clearOf(p.x, p.z, 0.4)) continue;
        (r() < 0.6 ? L.soft : L.mud).push({ ...p, rx: r.range(1.2, 1.6), rz: r.range(0.8, 1.05), a: -ACROSS + r.range(-0.3, 0.3) });
      }
    }
  });
  // the item mostly pops up beyond the first idea
  const beyond = theme === 'boardwalk' ? -1.5 : line - 0.7;
  L.spawn = { near: 4, far: 10, farK: beyond / S2, prefer: far(beyond / S2), preferChance: 0.75 };   // farK: so the worker can send it (x + z < k reads the same mirrored)

  // ---- more slow ground: more of it on later levels and when the last try was too easy
  const want = Math.max(0, Math.round((little ? 1 + f : 2 + 3.5 * f) * knob));
  const grow = little ? 1 : 1 + 0.25 * f;
  for (let k = 0, t = 0; k < want && t < 120; t++) {
    const p = P(r.range(-5, 3.6), r.range(-4.6, 4.6));
    if (coast(p.x, p.z) < 1.4 || Math.hypot(p.x - kid.x, p.z - kid.z) < 2.2 || !clearOf(p.x, p.z, 0.9)) continue;
    if ([...L.mud, ...L.soft, ...L.shallows].some((b) => Math.hypot(p.x - b.x, p.z - b.z) < Math.max(b.rx, b.rz) + 1.0)) continue;
    const b = { ...p, rx: r.range(0.8, 1.35) * grow * Math.min(1.25, Math.max(0.8, knob)), rz: r.range(0.6, 0.95) * grow, a: r.range(0, Math.PI) };
    (r() < (little ? 0.6 : 0.35) ? L.soft : L.mud).push(b);
    k++;
  }
  // turned right up: mud right across the straight way from the kid to the far side, where it costs a naive tap most
  for (let k = Math.round((knob - 1.1) * (little ? 1.5 : 3)), t = 0; k > 0 && t < 60; t++) {
    const p = P(r.range(Math.min(line, 0) - 3.5, 3.4), kc + r.range(-1.6, 1.6));
    if (coast(p.x, p.z) < 1.4 || Math.hypot(p.x - kid.x, p.z - kid.z) < 2.0 || !clearOf(p.x, p.z, 0.7)) continue;
    if ([...L.mud, ...L.soft, ...L.shallows].some((b) => Math.hypot(p.x - b.x, p.z - b.z) < Math.max(b.rx, b.rz) + 0.4)) continue;
    L.mud.push({ ...p, rx: r.range(1.0, 1.4), rz: r.range(0.7, 0.95), a: -ACROSS + r.range(-0.4, 0.4) });
    k--;
  }

  // ---- umbrellas (the gulls' side of things: shade from poop and divers), rocks, palms and odds and ends
  const umbrellas = r.int(theme === 'boardwalk' ? 2 : 1, 3);
  for (let k = 0; k < umbrellas; k++) place((p) => ({ t: 'umbrella', ...p, open: false, c: r.int(0, 3) }), 0.4, 0.9, 40, [-5, 2]);
  for (let k = r.int(1, 3); k > 0; k--) { const rr = r.range(0.4, 0.55); place((p) => ({ t: 'rock', ...p, r: rr }), rr, 0.35); }
  for (let k = r.int(0, 2); k > 0; k--) place((p) => ({ t: 'palm', ...p, seed: r.int(0, 2) }), 0.25, 0.6);
  if (r() < 0.25) place((p) => ({ t: 'lifeguard', ...p }), 0.75, 0.6, 30, [-5, -1.5]);
  for (let k = r.int(4, 7); k > 0; k--) place((p) => ({ t: 'deco', k: r.pick(['shell', 'star', 'weed', 'bucket', 'shell']), ...p }), 0.2, 0.15, 20, [-6, 5]);
  // later on, the wind blows (it pushes the flyers about)
  if (f > 0.15 && r() < 0.3) { const ang = r.range(0, Math.PI * 2); L.wind = { x: Math.cos(ang), z: Math.sin(ang), strength: r.range(1.1, 1.6), gust: r.range(0.5, 0.85) }; }

  for (const k of ['mud', 'soft', 'shallows', 'pools', 'walks']) if (!L[k].length) delete L[k];
  if (!L.things.length) delete L.things;
  L.things = L.things || [];
  return r() < 0.5 ? mirrorLevel(L) : { ...L, mirrored: false };
}

// The level for level number n (0-based; the first made-up one is HANDMADE). run: the save's own seed, so a saved
// game comes back to the same beaches. visit: how many times this level has been tried (a beach the gulls won comes
// back as a new beach of the same hardness). Tries up to MAX times; returns the first beach that passes every check,
// or failing that the try that broke the fewest rules (never one that breaks start, reach or spots).
const MAX = 20, BUDGET = 500;   // tries, and milliseconds after which a try that breaks only a soft rule will do
export function makeLevel(n, { run = 1, visit = 0, little = false } = {}) {
  const key = `${run}/${n}/${visit}/${little ? 'L' : 'B'}`;
  if (cache.has(key)) return cache.get(key);
  const prev = n - 1 >= HANDMADE ? themeOf(run, n - 1) : null;
  const [lo, hi] = hardBand(n, little);
  let knob = 1, best = null;
  const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
  let tries = 0;
  for (let a = 0; a < MAX; a++) {
    tries++;
    const L = build(n, run, hash(visit, a), little, knob);
    const m = measure(L, hash(run, n, a));
    const fails = check(L, m, n, little, prev);
    const score = fails.length * 10 + (fails.includes('harder') ? Math.abs(m.hard - (lo + hi) / 2) : 0) +
      (HARD_RULES.some((k) => fails.includes(k)) ? 1000 : 0);
    if (!best || score < best.score) best = { L, m, fails, score };
    if (!fails.length) break;
    if (t0 && performance.now() - t0 > BUDGET && best.score < 100) break;
    // too easy: more and bigger slow patches next try; too hard: fewer
    if (m.hard < lo || m.hard >= hi) knob = Math.max(0.3, Math.min(2.6, knob * Math.max(0.6, Math.min(1.8, ((lo + hi) / 2 / Math.max(0.2, m.hard)) ** 2))));
  }
  const out = { ...best, tries, ms: (typeof performance !== 'undefined' ? performance.now() : 0) - t0, band: [lo, hi] };
  out.L.check = { fails: out.fails, hard: +out.m.hard.toFixed(2), band: [+lo.toFixed(2), +hi.toFixed(2)], tries };
  out.grid = out.m.grid;
  if (cache.size > 6) cache.delete(cache.keys().next().value);
  cache.set(key, out);
  return out;
}

// A made-up level as plain data (the item spot test is a function, which can't be sent between threads), and back.
export function packLevel(L) { return { ...L, spawn: L.spawn && { ...L.spawn, prefer: undefined } }; }
export function unpackLevel(L) {
  if (L.spawn && L.spawn.farK != null) L.spawn.prefer = far(L.spawn.farK);
  return L;
}
