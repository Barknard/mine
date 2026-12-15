// Every model in MINE!, built in code from simple shapes in the Excavate cartoon look: banded toon shading and dark
// outlines. The kid, the gulls, the mystery item and the beach things (rocks, castles, umbrellas, palms, the bridge,
// the fence and gate, the lifeguard chair).
import * as THREE from 'three';
import { toon, PartBuilder, bakeGroups, bakedToon, concatGeometries } from './toon.js';

let M = null;
export function mats() {
  if (M) return M;
  M = {
    skin: toon(0xf1c19a), cheek: toon(0xff9e8a), hair: toon(0x7a4a22),
    hat: toon(0xffcc00), hatBand: toon(0xff6f61), suit: toon(0xff8a3d), suitDot: toon(0xfff3c4),
    black: toon(0x2a2118), white: toon(0xfbfaf4), offwhite: toon(0xeef0f2), orange: toon(0xff8a1f), red: toon(0xe94b3c),
    gullWing: toon(0xb9c3cc), gullBack: toon(0xa7b2bc), gullTip: toon(0x34383c), beak: toon(0xffc21a), beakSpot: toon(0xe2553a),
    rockGrey: toon(0xa3a7ab), rockDark: toon(0x858b91), rockTan: toon(0xc9b38f),
    castle: toon(0xd9b273), castleDark: toon(0xb48a50), flag: toon(0xe94b3c, { side: THREE.DoubleSide }), stick: toon(0xeadbb4),
    wood: toon(0xc98f52), woodDark: toon(0x8a5a30), rope: toon(0xe8d3a2),
    pole: toon(0xf6f3ee), umbA: toon(0xff6f61, { side: THREE.DoubleSide }), umbB: toon(0xfff3d6, { side: THREE.DoubleSide }),
    umbC: toon(0x5fb8f0, { side: THREE.DoubleSide }), umbD: toon(0xffc21a, { side: THREE.DoubleSide }),
    bark: toon(0x9a6a3c), barkDark: toon(0x7d5230), leaf: toon(0x72c04c, { side: THREE.DoubleSide }), leafDark: toon(0x4f9a35, { side: THREE.DoubleSide }),
    coco: toon(0x6b4a2a), fence: toon(0xf6efe0), fenceDark: toon(0xd8ccb4), chair: toon(0xe94b3c), chairWhite: toon(0xfbfaf4),
    shell: toon(0xffd8c8), shellDark: toon(0xe8a68e), star: toon(0xff9a4a), weed: toon(0x5e9a4a),
    bucket: toon(0x5fb8f0), spade: toon(0xffc21a),
  };
  return M;
}

export const sph = (r, sx = 1, sy = 1, sz = 1, w = 14, h = 10) => new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz);
export const box = (x, y, z) => new THREE.BoxGeometry(x, y, z);
export const cyl = (r0, r1, h, n = 12) => new THREE.CylinderGeometry(r0, r1, h, n);
export const cone = (r, h, n = 12) => new THREE.ConeGeometry(r, h, n);
// The kid and the gulls are the things the eye follows, and they cost little now (the gulls are drawn all at once):
// rounder heads and bodies for them only.
// (the detail follows the sphere's real size after scaling: a unit sphere squashed down to a tummy is small, and must
// not get the segments of a sphere a metre across)
const sphHi = (r, sx = 1, sy = 1, sz = 1, w = 22, h = 16) => {
  const R = r * Math.max(sx, sy, sz);
  return sph(r, sx, sy, sz, Math.max(w, Math.round(R * 120 + 8)), Math.max(h, Math.round(R * 90 + 6)));
};
const builtPart = (fn, thick) => built(fn, thick);
function proxyPart(fn, thick = 0.018) { const g = new THREE.Group(); g.userData.part = { fn, thick }; return g; }
export function built(fn, thick = 0.018) { const pb = new PartBuilder(); fn(pb, mats()); return pb.build(new THREE.Group(), { thickness: thick }); }

// a soft round shadow that sits on the sand under things that move (cheaper than real shadows for small, fast things)
let blobTex = null;
const blobGeos = new Map();
export function blobShadow(r = 0.4, opacity = 0.28) {
  if (!blobTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 31);
    gr.addColorStop(0, 'rgba(60,40,20,1)'); gr.addColorStop(0.55, 'rgba(60,40,20,0.6)'); gr.addColorStop(1, 'rgba(60,40,20,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    blobTex = new THREE.CanvasTexture(c);
  }
  // the square is shared by every shadow of the same size; each keeps its own see-through-ness
  if (!blobGeos.has(r)) blobGeos.set(r, new THREE.PlaneGeometry(r * 2, r * 2).rotateX(-Math.PI / 2));
  const m = new THREE.Mesh(blobGeos.get(r), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, opacity, depthWrite: false }));
  m.renderOrder = 1;
  return m;
}

// ------------------------------------------------------------------ the kid
// A toddler in a big yellow sun hat and an orange swimsuit. Parts hang off pivots so the walk can swing them.
export function kidModel() {
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  body.add(built((pb, m) => {
    pb.add(sphHi(1, 0.2, 0.22, 0.17, 30, 22), m.suit, 0, 0.42, 0);         // round tummy
    pb.add(new THREE.TorusGeometry(0.092, 0.014, 6, 24).rotateX(Math.PI / 2).scale(1, 1, 0.86), m.suitDot, 0, 0.615, 0, 0, 0, 0, false); // neckline trim
    pb.add(sph(0.035), m.suitDot, -0.07, 0.48, 0.15, 0, 0, 0, false);
    pb.add(sph(0.03), m.suitDot, 0.08, 0.38, 0.155, 0, 0, 0, false);
    pb.add(sph(0.028), m.suitDot, 0.02, 0.56, 0.12, 0, 0, 0, false);
  }));
  const head = new THREE.Group(); head.position.set(0, 0.74, 0); body.add(head);
  head.add(built((pb, m) => {
    pb.add(sphHi(0.2, 1, 0.95, 1), m.skin, 0, 0, 0);
    pb.add(sph(0.05, 1.1, 0.8, 0.8), m.skin, 0, -0.02, 0.19, 0, 0, 0, false);  // nose button
    for (const s of [-1, 1]) {
      pb.add(sph(0.032, 0.9, 1.2, 0.7), m.black, s * 0.075, 0.03, 0.175, 0, 0, 0, false);
      pb.add(sph(0.01), m.white, s * 0.075 + 0.01, 0.045, 0.2, 0, 0, 0, false);
      pb.add(sph(0.04, 1, 0.6, 0.4), m.cheek, s * 0.12, -0.04, 0.15, 0, 0, 0, false);
      pb.add(sph(0.045, 0.6, 1, 0.8), m.skin, s * 0.2, 0, 0, 0, 0, 0, false);  // ears
    }
    pb.add(new THREE.TorusGeometry(0.045, 0.012, 6, 12, Math.PI).rotateZ(Math.PI), m.black, 0, -0.07, 0.17, 0, 0, 0, false); // smile
    pb.add(sphHi(0.18, 1.08, 0.6, 1.05), m.hair, 0, 0.05, -0.05, 0, 0, 0, false);
    for (let i = 0; i < 7; i++) {   // curls peeking out under the hat brim, round the back
      const a = Math.PI * (0.35 + i * 0.217);
      pb.add(sph(0.038, 1, 1, 1, 10, 8), m.hair, Math.cos(a) * 0.175, 0.02 - (i % 2) * 0.025, -Math.sin(a) * 0.17, 0, 0, 0, false);
    }
  }));
  const hat = built((pb, m) => {
    pb.add(cyl(0.34, 0.34, 0.03, 20), m.hat, 0, 0, 0);
    pb.add(sphHi(0.2, 1, 0.75, 1, 16, 8), m.hat, 0, 0.06, 0);
    pb.add(cyl(0.205, 0.205, 0.05, 20), m.hatBand, 0, 0.04, 0, 0, 0, 0, false);
  });
  hat.position.set(0, 0.12, -0.01); hat.rotation.x = -0.12; head.add(hat);
  // Arms and legs are two pieces each, joined by a ball at every joint (shoulder, elbow, hip, knee), so a bent or
  // swung limb never shows a gap. The legs hang off the body, not the ground, so on a hop the whole kid leaves the
  // sand together (the walk keeps the feet planted by lowering the hips: see Kid.plant).
  const arms = [], legs = [], elbows = [], knees = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(s * 0.165, 0.565, 0); body.add(arm);
    arm.add(built((pb, m) => {
      pb.add(sph(0.058, 1, 1, 1, 16, 12), m.skin, 0, 0, 0);                       // shoulder ball, tucked into the suit
      pb.add(cyl(0.048, 0.044, 0.12, 14), m.skin, 0, -0.06, 0);                    // upper arm
    }, 0.014));
    const elbow = new THREE.Group(); elbow.position.set(0, -0.12, 0); arm.add(elbow);
    elbow.add(built((pb, m) => {
      pb.add(sph(0.046, 1, 1, 1, 14, 10), m.skin, 0, 0, 0);                       // elbow ball
      pb.add(cyl(0.044, 0.04, 0.1, 14), m.skin, 0, -0.05, 0);                      // forearm
      pb.add(sph(1, 0.056, 0.062, 0.046, 18, 12), m.skin, 0, -0.125, 0.004);             // mitten hand
      pb.add(sph(0.022, 1, 1.2, 1, 10, 8), m.skin, -s * 0.03, -0.11, 0.032, 0, 0, 0, false); // thumb
    }, 0.014));
    arm.rotation.z = s * 0.35;
    arms.push(arm); elbows.push(elbow);
    const leg = new THREE.Group(); leg.position.set(s * 0.085, 0.28, 0); body.add(leg);
    leg.add(built((pb, m) => {
      pb.add(sph(0.068, 1, 0.9, 1, 16, 12), m.suit, 0, 0.005, 0);                 // hip ball in the suit
      pb.add(new THREE.TorusGeometry(0.058, 0.012, 6, 18).rotateX(Math.PI / 2), m.suitDot, 0, -0.035, 0, 0, 0, 0, false); // leg-hole trim
      pb.add(cyl(0.058, 0.053, 0.11, 14), m.skin, 0, -0.06, 0);                    // thigh
    }, 0.014));
    const knee = new THREE.Group(); knee.position.set(0, -0.115, 0); leg.add(knee);
    knee.add(built((pb, m) => {
      pb.add(sph(0.054, 1, 1, 1, 14, 10), m.skin, 0, 0, 0);                       // knee ball
      pb.add(cyl(0.052, 0.046, 0.1, 14), m.skin, 0, -0.05, 0);                     // shin
      pb.add(sph(1, 0.062, 0.042, 0.088, 18, 12), m.skin, 0, -0.112, 0.03);             // foot
      pb.add(sph(1, 0.07, 0.022, 0.1, 18, 10), m.hatBand, 0, -0.142, 0.032);            // sandal sole
      pb.add(new THREE.TorusGeometry(0.05, 0.01, 5, 14, Math.PI).rotateX(-0.35), m.hatBand, 0, -0.125, 0.045, 0, 0, 0, false); // sandal strap
    }, 0.014));
    legs.push(leg); knees.push(knee);
  }
  const shadow = blobShadow(0.32, 0.3);
  shadow.position.y = 0.012;
  root.add(shadow);
  return { root, body, head, hat, arms, legs, elbows, knees, shadow };
}

// ------------------------------------------------------------------ the gull
// Bigger and chattier than the Excavate gull. Wings are two joints each so the flap curls at the tips.
// proxy: build only the jointed skeleton of empty groups; the flock (flock.js) draws every gull's parts in one go.
export function gullModel(proxy = false) {
  const built = proxy ? proxyPart : builtPart;
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);     // banks and pitches in flight
  body.add(built((pb, m) => {
    pb.add(sphHi(1, 0.17, 0.16, 0.36), m.white, 0, 0, 0);
    pb.add(sphHi(1, 0.15, 0.08, 0.3), m.gullBack, 0, 0.07, -0.04);
    pb.add(box(0.2, 0.03, 0.18), m.gullWing, 0, 0.02, -0.38, -0.12, 0, 0);   // tail
    pb.add(box(0.14, 0.032, 0.08), m.gullTip, 0, 0.02, -0.46, -0.12, 0, 0, false);
  }));
  const head = new THREE.Group(); head.position.set(0, 0.13, 0.28); body.add(head);
  head.add(built((pb, m) => {
    pb.add(sphHi(0.12, 1, 0.95, 1.05), m.white, 0, 0, 0);
    for (const s of [-1, 1]) {
      pb.add(sph(0.026), m.black, s * 0.075, 0.035, 0.06, 0, 0, 0, false);
      pb.add(sph(0.008), m.white, s * 0.08, 0.045, 0.08, 0, 0, 0, false);
      pb.add(box(0.05, 0.012, 0.012), m.black, s * 0.07, 0.07, 0.06, 0, 0, s * -0.35, false);  // cheeky brow
    }
  }));
  // the beak opens for the squawk: upper and lower halves
  const beakTop = built((pb, m) => { pb.add(cone(0.035, 0.17, 8).rotateX(Math.PI / 2).scale(1, 0.7, 1), m.beak, 0, 0, 0.08); }, 0.012);
  const beakBot = built((pb, m) => {
    pb.add(cone(0.03, 0.14, 8).rotateX(Math.PI / 2).scale(1, 0.5, 1), m.beak, 0, 0, 0.07);
    pb.add(sph(0.016), m.beakSpot, 0, -0.008, 0.11, 0, 0, 0, false);
  }, 0.012);
  beakTop.position.set(0, 0.005, 0.09); beakBot.position.set(0, -0.022, 0.09);
  head.add(beakTop, beakBot);
  const wings = [];
  for (const s of [-1, 1]) {
    const inner = new THREE.Group(); inner.position.set(s * 0.13, 0.05, 0.04); body.add(inner);
    inner.add(built((pb, m) => { pb.add(box(0.36, 0.03, 0.24), m.gullWing, s * 0.18, 0, 0); }));
    const outer = new THREE.Group(); outer.position.set(s * 0.36, 0, 0); inner.add(outer);
    outer.add(built((pb, m) => {
      pb.add(box(0.3, 0.026, 0.19), m.gullWing, s * 0.15, 0, -0.02);
      pb.add(box(0.13, 0.028, 0.15), m.gullTip, s * 0.32, 0, -0.04);
    }));
    wings.push({ inner, outer, s });
  }
  const legs = built((pb, m) => {
    for (const s of [-1, 1]) {
      pb.add(cyl(0.016, 0.016, 0.2, 5), m.orange, s * 0.06, -0.2, 0, 0, 0, 0, false);
      pb.add(box(0.08, 0.014, 0.09), m.orange, s * 0.06, -0.3, 0.03, 0, 0, 0, false);
    }
  });
  body.add(legs);
  const shadow = blobShadow(0.42, 0.22);
  return { root, body, head, beakTop, beakBot, wings, legs, shadow };
}

// ------------------------------------------------------------------ the item
// Never defined: a softly glowing, wobbling mystery shape that is different every round.
const ITEM_SHAPES = [
  () => new THREE.IcosahedronGeometry(0.22, 2),
  () => new THREE.TorusKnotGeometry(0.13, 0.05, 96, 12, 2, 3),
  () => new THREE.OctahedronGeometry(0.24, 0).scale(1, 1.35, 1),
  () => new THREE.DodecahedronGeometry(0.22, 0),
  () => new THREE.TorusGeometry(0.15, 0.07, 14, 32),
  () => new THREE.CapsuleGeometry(0.1, 0.18, 6, 12).rotateZ(0.6),
  () => {   // a lumpy blob
    const g = new THREE.IcosahedronGeometry(0.22, 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const k = 1 + 0.22 * Math.sin(x * 19 + y * 7) * Math.cos(z * 15 - y * 5);
      p.setXYZ(i, x * k, y * k, z * k);
    }
    g.computeVertexNormals();
    return g;
  },
  () => new THREE.TetrahedronGeometry(0.26, 0),
];
export const ITEM_SHAPE_COUNT = ITEM_SHAPES.length;
// The shapes are built once and shared; each round's item only gets its own color.
const itemGeos = new Map();
export function itemModel(shape = 0) {
  const k = shape % ITEM_SHAPES.length;
  if (!itemGeos.has(k)) {
    const pb = new PartBuilder();
    pb.add(ITEM_SHAPES[k](), toon(0xffd95a, { emissive: 0x6a4a10 }), 0, 0, 0);
    const tmp = pb.build(new THREE.Group(), { thickness: 0.02, shadows: false });
    itemGeos.set(k, tmp.children.map((c) => [c.geometry, c.material.isMeshToonMaterial ? null : c.material, c.renderOrder]));
  }
  const mat = toon(0xffd95a, { emissive: 0x6a4a10 });
  const root = new THREE.Group();
  const spin = new THREE.Group(); root.add(spin);
  for (const [geo, m, order] of itemGeos.get(k)) { const mesh = new THREE.Mesh(geo, m || mat); mesh.renderOrder = order; spin.add(mesh); }
  const shadow = blobShadow(0.3, 0.3);
  return { root, spin, mat, shadow, dispose() { mat.dispose(); shadow.material.dispose(); } };
}

// ------------------------------------------------------------------ beach things
export function rockModel(r = 0.5, seed = 1) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return built((pb, m) => {
    const main = new THREE.DodecahedronGeometry(r, 0).scale(1, 0.62, 0.9 + rnd() * 0.2);
    pb.add(main, rnd() < 0.5 ? m.rockGrey : m.rockTan, 0, r * 0.32, 0, 0, rnd() * 6, 0);
    pb.add(new THREE.DodecahedronGeometry(r * 0.45, 0).scale(1, 0.7, 1), m.rockDark, r * 0.62, r * 0.18, r * 0.25, 0, rnd() * 6, 0);
  }, 0.022);
}

export function castleModel(scale = 1) {
  return built((pb, m) => {
    pb.add(cyl(0.42, 0.5, 0.38, 14), m.castle, 0, 0.19, 0);
    pb.add(cyl(0.3, 0.34, 0.26, 12), m.castle, 0, 0.5, 0);
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2;
      pb.add(box(0.08, 0.08, 0.08), m.castle, Math.cos(a) * 0.27, 0.67, Math.sin(a) * 0.27, 0, -a, 0);
    }
    pb.add(cyl(0.01, 0.01, 0.42, 4), m.stick, 0, 0.82, 0, 0, 0, 0, false);
    pb.add(new THREE.PlaneGeometry(0.17, 0.11).translate(0.085, 0, 0), m.flag, 0.01, 0.97, 0, 0, 0, 0, false);
    pb.add(box(0.12, 0.16, 0.05), m.castleDark, 0, 0.1, 0.47, 0, 0, 0, false);  // little door
  }, 0.02 * scale);
}

// a beach umbrella that folds and pops open. Returns the canopy so the game can animate open (1) and folded (0).
export function umbrellaModel(colors = 0) {
  const root = new THREE.Group();
  root.add(built((pb, m) => {
    pb.add(cyl(0.035, 0.035, 2.5, 8), m.pole, 0, 1.25, 0);
    pb.add(sph(0.05), m.pole, 0, 2.52, 0);
  }, 0.016));
  const canopy = new THREE.Group(); canopy.position.y = 2.35; root.add(canopy);
  const m = mats();
  const pair = [[m.umbA, m.umbB], [m.umbC, m.umbB], [m.umbD, m.umbA], [m.umbC, m.umbD]][colors % 4];
  // Eight striped panels and their dark rims, each drawn as one mesh (2 draw calls, was 16). Opening and folding
  // re-poses the few hundred corners of those two meshes instead of moving 16 separate pieces.
  const N = 8, R = 1.35, half = Math.PI / N;
  const panelGeos = [], rimGeos = [];
  for (let k = 0; k < N; k++) {
    const geo = new THREE.BufferGeometry();
    const v = [0, 0, 0, Math.sin(-half) * R, 0, Math.cos(-half) * R, Math.sin(half) * R, 0, Math.cos(half) * R];
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    panelGeos.push(bakeGroups([[pair[k % 2], [{ geo, matrix: null }]]]));
    rimGeos.push(new THREE.CylinderGeometry(0.018, 0.018, 2 * Math.sin(half) * R, 5).rotateZ(Math.PI / 2)
      .translate(0, 0, Math.cos(half) * R).toNonIndexed());
  }
  const panelsMesh = posable(panelGeos, bakedToon(THREE.DoubleSide));
  panelsMesh.castShadow = true; panelsMesh.receiveShadow = true;
  const rimMesh = posable(rimGeos, rimMat());
  canopy.add(panelsMesh, rimMesh);
  const tilt = [], q = new THREE.Matrix4(), ry = new THREE.Matrix4();
  for (let k = 0; k < N; k++) tilt.push(new THREE.Matrix4());
  return { root, canopy, set(open) {
    // open: panels slope gently down; folded: they hang nearly straight down along the pole
    const a = THREE.MathUtils.lerp(1.45, 0.38, open);
    q.makeRotationX(a);
    for (let k = 0; k < N; k++) tilt[k].multiplyMatrices(ry.makeRotationY(k / N * Math.PI * 2), q);
    panelsMesh.pose(tilt); rimMesh.pose(tilt);
    canopy.position.y = THREE.MathUtils.lerp(2.0, 2.35, open);
  } };
}

let rimM = null;
const rimMat = () => rimM || (rimM = new THREE.MeshBasicMaterial({ color: 0x2a2118 }));

// One mesh made of several pieces that can each be turned to a new pose (pose(matrices), one matrix per piece).
function posable(parts, mat) {
  const geo = concatGeometries(parts);
  const base = parts.map((g) => ({ p: g.attributes.position.array.slice(), n: g.attributes.normal.array.slice() }));
  for (const g of parts) g.dispose();
  const mesh = new THREE.Mesh(geo, mat);
  mesh.pose = (ms) => {
    const P = geo.attributes.position.array, Nn = geo.attributes.normal.array;
    let o = 0;
    for (let i = 0; i < base.length; i++) {
      const e = ms[i].elements, bp = base[i].p, bn = base[i].n;
      for (let j = 0; j < bp.length; j += 3) {
        const x = bp[j], y = bp[j + 1], z = bp[j + 2];
        P[o + j] = e[0] * x + e[4] * y + e[8] * z + e[12];
        P[o + j + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
        P[o + j + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
        const nx = bn[j], ny = bn[j + 1], nz = bn[j + 2];   // rotations only, so the same matrix turns the normals
        Nn[o + j] = e[0] * nx + e[4] * ny + e[8] * nz;
        Nn[o + j + 1] = e[1] * nx + e[5] * ny + e[9] * nz;
        Nn[o + j + 2] = e[2] * nx + e[6] * ny + e[10] * nz;
      }
      o += bp.length;
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.normal.needsUpdate = true;
    geo.computeBoundingSphere();
  };
  return mesh;
}

export function palmModel(seed = 0) {
  const root = new THREE.Group();
  const lean = 0.18 + (seed % 3) * 0.06;
  root.add(built((pb, m) => {
    // a curved trunk made of stacked rings
    for (let k = 0; k < 9; k++) {
      const t = k / 9;
      pb.add(cyl(0.13 - t * 0.04, 0.15 - t * 0.04, 0.36, 9), k % 2 ? m.bark : m.barkDark, Math.sin(t * 1.2) * lean * 2.4, 0.18 + k * 0.33, 0, 0, 0, -t * lean);
    }
    const tx = Math.sin(1.2) * lean * 2.4, ty = 3.1;
    for (let k = 0; k < 3; k++) pb.add(sph(0.09), m.coco, tx + Math.cos(k * 2.1) * 0.1, ty - 0.08, Math.sin(k * 2.1) * 0.1);
    for (let k = 0; k < 7; k++) {
      const a = k / 7 * Math.PI * 2 + seed;
      const leaf = new THREE.PlaneGeometry(0.42, 1.4, 1, 4);
      const p = leaf.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i) + 0.7;   // 0 at the stalk, 1.4 at the tip
        p.setX(i, p.getX(i) * (1 - y / 1.6));
        p.setZ(i, -y * y * 0.28);
      }
      leaf.rotateX(-Math.PI / 2 + 0.25).translate(0, 0, 0.7);
      pb.add(leaf, k % 2 ? m.leaf : m.leafDark, tx, ty, 0, 0, a, 0, false);
    }
  }, 0.02));
  return root;
}

// the plank bridge over the stream: a deck that swings up on a hinge (drawbridge) and down across the water
export function bridgeModel(length = 2.6, width = 1.0) {
  const root = new THREE.Group();
  // the near posts and rope stay put
  root.add(built((pb, m) => {
    for (const s of [-1, 1]) {
      pb.add(cyl(0.06, 0.07, 0.9, 8), m.woodDark, s * (width / 2 + 0.08), 0.3, 0);
      pb.add(cyl(0.06, 0.07, 0.6, 8), m.woodDark, s * (width / 2 + 0.08), 0.15, length);
    }
    pb.add(cyl(0.025, 0.025, width + 0.2, 6).rotateZ(Math.PI / 2), m.rope, 0, 0.7, 0);
  }));
  const deck = new THREE.Group(); root.add(deck);   // hinge at z = 0
  deck.add(built((pb, m) => {
    const n = 7;
    for (let k = 0; k < n; k++) {
      pb.add(box(width, 0.07, length / n - 0.04), k % 2 ? m.wood : m.woodDark, 0, 0.12, (k + 0.5) * length / n, 0, 0, (k % 3 - 1) * 0.015);
    }
    for (const s of [-1, 1]) pb.add(box(0.07, 0.09, length), m.woodDark, s * (width / 2 - 0.05), 0.07, length / 2);
  }));
  // a little rope from the deck's far end up to the post, so a drawn-up deck looks pulled
  return { root, deck, set(down) { deck.rotation.x = THREE.MathUtils.lerp(-1.25, 0, down); } };
}

// a white picket fence segment from a to b (local x along it), with posts and rails
export function fenceModel(len) {
  return built((pb, m) => {
    const n = Math.max(2, Math.round(len / 0.32));
    for (let k = 0; k <= n; k++) {
      const x = -len / 2 + k / n * len;
      pb.add(box(0.1, 0.62, 0.06), m.fence, x, 0.31, 0);
      pb.add(cone(0.072, 0.1, 4).rotateY(Math.PI / 4), m.fence, x, 0.66, 0, 0, 0, 0, false);
    }
    pb.add(box(len, 0.07, 0.05), m.fenceDark, 0, 0.22, -0.05);
    pb.add(box(len, 0.07, 0.05), m.fenceDark, 0, 0.48, -0.05);
  }, 0.016);
}
export function gateModel(width) {
  const root = new THREE.Group();
  root.add(built((pb, m) => {
    for (const s of [-1, 1]) {
      pb.add(box(0.14, 0.8, 0.14), m.fenceDark, s * width / 2, 0.4, 0);
      pb.add(sph(0.09), m.red, s * width / 2, 0.86, 0);
    }
  }));
  const leaf = new THREE.Group(); leaf.position.x = -width / 2 + 0.08; root.add(leaf);   // hinge on the left post
  leaf.add(built((pb, m) => {
    const w = width - 0.16;
    const n = 4;
    for (let k = 0; k <= n; k++) pb.add(box(0.09, 0.58, 0.05), m.fence, k / n * w, 0.33, 0);
    pb.add(box(w, 0.07, 0.05), m.fenceDark, w / 2, 0.2, -0.04);
    pb.add(box(w, 0.07, 0.05), m.fenceDark, w / 2, 0.5, -0.04);
    pb.add(box(Math.hypot(w, 0.3), 0.06, 0.04), m.fenceDark, w / 2, 0.35, -0.06, 0, 0, Math.atan2(0.3, w));
    pb.add(cyl(0.04, 0.04, 0.1, 8).rotateX(Math.PI / 2), m.red, w - 0.06, 0.4, 0.06, 0, 0, 0, false);  // latch knob
  }));
  return { root, leaf, set(open) { leaf.rotation.y = -open * 1.7; } };
}

export function lifeguardModel() {
  return built((pb, m) => {
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) pb.add(box(0.1, 2.0, 0.1), m.chairWhite, sx * 0.45, 1.0, sz * 0.45, sz * 0.08, 0, -sx * 0.08);
    pb.add(box(1.0, 0.1, 0.9), m.chair, 0, 1.95, 0);
    pb.add(box(1.0, 0.7, 0.1), m.chair, 0, 2.35, -0.42);
    for (let k = 0; k < 4; k++) pb.add(box(0.8, 0.06, 0.08), m.chairWhite, 0, 0.35 + k * 0.4, 0.5);
    pb.add(cyl(0.025, 0.025, 1.2, 6), m.chairWhite, 0.45, 2.9, -0.4);
    pb.add(new THREE.PlaneGeometry(0.4, 0.26).translate(0.2, 0, 0), m.flag, 0.47, 3.35, -0.4, 0, 0, 0, false);
  }, 0.02);
}

// little things scattered on the sand for life: shells, starfish, seaweed, a bucket and spade
export function decoModel(kind, seed = 0) {
  return built((pb, m) => {
    if (kind === 'shell') {
      pb.add(sph(1, 0.12, 0.05, 0.1), m.shell, 0, 0.02, 0, 0, seed, 0);
      for (let k = -2; k <= 2; k++) pb.add(box(0.012, 0.055, 0.16), m.shellDark, k * 0.04, 0.03, 0, 0, seed + k * 0.25, 0, false);
    } else if (kind === 'star') {
      for (let k = 0; k < 5; k++) {
        const a = k / 5 * Math.PI * 2 + seed;
        pb.add(cone(0.05, 0.2, 5).rotateZ(-Math.PI / 2).translate(0.1, 0, 0).scale(1, 0.5, 1), m.star, 0, 0.025, 0, 0, a, 0);
      }
      pb.add(sph(0.06, 1, 0.5, 1), m.star, 0, 0.025, 0);
    } else if (kind === 'weed') {
      for (let k = 0; k < 4; k++) pb.add(box(0.04, 0.02, 0.3), m.weed, 0, 0.01, 0, 0, seed + k * 0.9, 0, false);
    } else if (kind === 'bucket') {
      pb.add(cyl(0.15, 0.11, 0.24, 14), m.bucket, 0, 0.12, 0);
      pb.add(new THREE.TorusGeometry(0.15, 0.012, 5, 14, Math.PI), m.black, 0, 0.24, 0, 0, seed, 0, false);
      pb.add(box(0.06, 0.02, 0.45), m.spade, 0.25, 0.04, 0.05, 0, 0.5, 0);
      pb.add(box(0.14, 0.02, 0.16), m.spade, 0.35, 0.04, 0.24, 0, 0.5, 0);
    }
  }, 0.012);
}

// a boardwalk: wooden planks laid along a path across the sand (planks: [{ x, y, z, a }] in beach space, a = the walk's
// heading), with a short post at each side every few planks
export function boardwalkModel(planks, width = 0.8) {
  return built((pb, m) => {
    planks.forEach((p, k) => {
      pb.add(box(width, 0.06, 0.2), k % 2 ? m.wood : m.woodDark, p.x, p.y, p.z, 0, p.a, (k % 3 - 1) * 0.012);
      if (k % 6 === 0 || k === planks.length - 1) for (const s of [-1, 1]) {
        const ox = Math.cos(p.a) * s * (width / 2 + 0.04), oz = -Math.sin(p.a) * s * (width / 2 + 0.04);
        pb.add(cyl(0.045, 0.05, 0.22, 7), m.woodDark, p.x + ox, p.y + 0.02, p.z + oz);
      }
    });
  }, 0.014);
}
