// Every visit to a beach is a new version of it, so the quick way round has to be found again, not remembered.
//
// The six beaches in levels.js are the plans. Each time one loads (and each time it comes round again after a loss
// or a lap) it is reshuffled:
//   - mirrored left to right half the time (the whole island flips with it; the camera looks down the diagonal, so
//     a mirror swaps x and z)
//   - the mud and soft dunes shift, grow or shrink and turn a little
//   - rocks, shells, palms and umbrellas move a little
//   - extra patches of mud or soft dune appear, more of them beach by beach (Big mode) and on later laps, in places
//     that slow the straight way without closing anything off (mud only slows, it never blocks)
//   - on beaches whose plan names another place for a mud patch or a ford (mudAlt, shallowsAlt), it moves there half
//     the time, so a different gap is the muddy one, or the stream is waded somewhere else
// What stays put: the castle walls and their gaps, the stream, the fords, the bridges, the fence and gate, the
// boardwalks, so each beach keeps its own idea. First Beach is left alone while it is teaching.

const rand = (a, b) => a + Math.random() * (b - a);
// half the time, the blobs that alts names move to their other place
const alt = (list, alts) => (alts && Math.random() < 0.5 ? list.map((b, i) => ({ ...b, ...((alts.find((m) => m.from === i) || {}).to) })) : list);

// extra slow patches by beach (Big mode, first time round); Little mode gets a gentler list
const EXTRA_BIG = [1, 2, 2, 3, 3, 4], EXTRA_LITTLE = [0, 1, 1, 1, 1, 1];

function segDist(x, z, a, b) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L2));
  return Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t);
}
function lineDist(x, z, pts) {
  let d = 1e9;
  for (let i = 0; i < pts.length - 1; i++) d = Math.min(d, segDist(x, z, pts[i], pts[i + 1]));
  return d;
}

// a fresh copy of level L. coast(x, z) is the island's edge test for the (possibly mirrored) island: > 0 is land.
// the whole beach flipped left to right (the camera looks down the diagonal, so a mirror swaps x and z). alts: move
// the blobs that mudAlt / shallowsAlt name (half the time, when called from vary)
export function mirrorLevel(L, mirror = true, useAlt = false) {
  const P = mirror ? (p) => ({ ...p, x: p.z, z: p.x }) : (p) => ({ ...p });
  const pt = mirror ? (q) => [q[1], q[0]] : (q) => [q[0], q[1]];
  // an ellipse turned by a: mirrored, its long side points the other way round
  const blob = (b) => ({ ...P(b), a: mirror ? Math.PI / 2 - (b.a || 0) : (b.a || 0) });
  return {
    ...L,
    mirrored: mirror !== !!L.mirrored,
    kid: P(L.kid),
    gulls: L.gulls.map(P),
    things: L.things.map(P),
    stream: L.stream && { ...L.stream, pts: L.stream.pts.map(pt) },
    pools: L.pools && L.pools.map(P),
    fence: L.fence && { ...L.fence, a: pt(L.fence.a), b: pt(L.fence.b) },
    walks: L.walks && L.walks.map((w) => ({ ...w, pts: w.pts.map(pt) })),
    shallows: L.shallows && (useAlt ? alt(L.shallows, L.shallowsAlt) : L.shallows).map(blob),
    mud: L.mud && (useAlt ? alt(L.mud, L.mudAlt) : L.mud).map(blob),
    soft: L.soft && L.soft.map(blob),
    wind: L.wind && (mirror ? { ...L.wind, x: L.wind.z, z: L.wind.x } : { ...L.wind }),
    spawn: L.spawn && mirror && L.spawn.prefer ? { ...L.spawn, prefer: ((f) => (x, z) => f(z, x))(L.spawn.prefer) } : L.spawn,
  };
}

// a fresh copy of level L. coast(x, z) is the island's edge test for the (possibly mirrored) island: > 0 is land.
export function vary(L, { beach, lap = 0, little = false, teaching = false, coast }) {
  if (teaching) return { ...L, mirrored: false };
  const V = mirrorLevel(L, Math.random() < 0.5, true);
  const kid = V.kid;
  const nearWater = (x, z, pad) => (V.stream && lineDist(x, z, V.stream.pts) < V.stream.w + pad) ||
    (V.pools || []).some((p) => Math.hypot((x - p.x) / (p.rx + pad), (z - p.z) / (p.rz + pad)) < 1);
  const nearWalk = (x, z, pad) => (V.walks || []).some((w) => lineDist(x, z, w.pts) < w.w / 2 + pad);
  const nearFence = (x, z, pad) => V.fence && segDist(x, z, V.fence.a, V.fence.b) < pad;
  const nearThing = (x, z, pad, skip) => V.things.some((t) => t !== skip && t.t !== 'deco' && Math.hypot(x - t.x, z - t.z) < pad);

  // nudge the small things about (never into water, onto the kid's start or into each other)
  for (const t of V.things) {
    const r = { rock: 0.4, deco: 0.5, palm: 0.35, umbrella: 0.35 }[t.t];
    if (!r) continue;
    for (let k = 0; k < 6; k++) {
      const x = t.x + rand(-r, r), z = t.z + rand(-r, r);
      if (coast(x, z) < 1.2 || Math.hypot(x - kid.x, z - kid.z) < 1.4 || nearWater(x, z, 0.5) || nearFence(x, z, 0.6) ||
        nearWalk(x, z, 0.4) || nearThing(x, z, t.t === 'deco' ? 0.3 : 1.0, t)) continue;
      t.x = x; t.z = z;
      break;
    }
  }
  // the slow ground shifts, grows or shrinks and turns
  const grow = little ? [0.85, 1.1] : [0.9, 1.25];
  for (const b of [...(V.mud || []), ...(V.soft || [])]) {
    const x = b.x + rand(-0.45, 0.45), z = b.z + rand(-0.45, 0.45);
    if (Math.hypot(x - kid.x, z - kid.z) > 1.6) { b.x = x; b.z = z; }
    b.rx *= rand(grow[0], grow[1]); b.rz *= rand(grow[0], grow[1]);
    b.a += rand(-0.35, 0.35);
  }
  // and some new patches: where the straight way between the kid's corner and the far side tends to go
  let extra = (little ? EXTRA_LITTLE : EXTRA_BIG)[beach] + (little ? 0 : Math.min(2, lap));
  if (beach === 0 && !lap) extra = little ? 0 : 1;
  const mine = [...(V.mud || []), ...(V.soft || [])];
  for (let n = 0, tries = 0; n < extra && tries < 200; tries++) {
    // mostly in the middle band of the beach, between the kid and the gulls' side
    const u = rand(-5, 5), v = rand(-3.2, 2.6);
    const x = (u + v) / Math.SQRT2 * 0.95, z = (v - u) / Math.SQRT2 * 0.95;
    if (coast(x, z) < 1.4 || Math.hypot(x - kid.x, z - kid.z) < 2.2) continue;
    if (nearWater(x, z, 0.9) || nearWalk(x, z, 0.8) || nearFence(x, z, 0.9) || nearThing(x, z, 1.0)) continue;
    if (mine.some((b) => Math.hypot(x - b.x, z - b.z) < Math.max(b.rx, b.rz) + 0.9)) continue;
    const soft = Math.random() < (little ? 0.6 : 0.35);
    const b = { x, z, rx: rand(0.8, 1.35), rz: rand(0.6, 0.95), a: rand(0, Math.PI) };
    if (soft) (V.soft = V.soft || []).push(b); else (V.mud = V.mud || []).push(b);
    mine.push(b);
    n++;
  }
  return V;
}
