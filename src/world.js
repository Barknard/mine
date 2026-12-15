// The beach: the island's sand (height, wet edges), the sea and streams (one water surface with foam where it is
// shallow), and every thing on the sand for the current level. Also answers the two questions the game keeps asking:
// can the kid stand here, and what tall things must a gull fly round.
import * as THREE from 'three';
import { toon, bakeable, bakedToon, bakeGroups, concatGeometries } from './toon.js';
import { rockModel, castleModel, umbrellaModel, palmModel, bridgeModel, fenceModel, gateModel, lifeguardModel, decoModel, boardwalkModel } from './models.js';

export const WATER_Y = 0;
export const KID_R = 0.26;
// How fast the kid walks on each kind of ground (1 is plain sand). Gulls are light and patter over all of it.
export const GROUND_SPEED = { wood: 1.6, sand: 1, soft: 0.62, water: 0.45, mud: 0.36 };
const WADE_DEEP = -0.09;    // how far below the surface the sand is in the shallows you can wade
const EXT = 11;
const DEEP_CUT = -0.62;   // sand lower than this is under solid water          // the sand mesh and the height texture cover -EXT..EXT
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function segDist(px, pz, ax, az, bx, bz) {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
  let t = l2 ? ((px - ax) * dx + (pz - az) * dz) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  const x = ax + dx * t, z = az + dz * t;
  return { d: Math.hypot(px - x, pz - z), t, x, z };
}

export class World {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.level = null;
    this.toggles = [];
    this.kidBlocks = [];      // circles the kid walks round: {x, z, r}
    this.gullBlocks = [];     // tall things the gulls fly round: {x, z, r, h, on()}
    this.sandMat = toon(0xffffff, { vertexColors: true });
    this.water = this.makeWater();
    scene.add(this.water);
  }

  // ---------------------------------------------------------------- shape of the land
  // (a mirrored beach flips the island with it: see vary.js)
  coast(x, z) {
    if (this.flip) { const t = x; x = z; z = t; }
    const r = Math.pow(x ** 4 + z ** 4, 0.25);
    const a = Math.atan2(z, x);
    return 7.05 + 0.32 * Math.sin(3 * a + 1) + 0.18 * Math.sin(5 * a + 2.3) - r;
  }
  baseHeight(x, z) {
    const c = this.coast(x, z);
    if (this.flip) { const t = x; x = z; z = t; }
    const n = 0.035 * Math.sin(x * 1.3 + z * 0.4) * Math.cos(z * 1.1 - x * 0.3) + 0.02 * Math.sin(x * 3.1 + 1) * Math.sin(z * 2.7);
    return -0.9 + 1.06 * smooth(-1.6, 0.6, c) + n * smooth(-0.5, 1, c);
  }
  heightAt(x, z) {
    let h = this.baseHeight(x, z);
    const L = this.level;
    // out at sea the sand is already at the bottom (-0.9), and a stream or pool can't take it lower: skip them
    const deep = h <= -0.9 + 1e-9;
    if (L && L.stream && !deep) {
      const d = this.streamDist(x, z).d, w = L.stream.w;
      h = Math.min(h, -0.38 + (h + 0.38) * smooth(w * 0.42, w * 1.08, d));
    }
    if (L && L.pools && !deep) for (const p of L.pools) {
      const d = Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz);
      h = Math.min(h, -0.3 + (h + 0.3) * smooth(0.55, 1.15, d));
    }
    if (L && L.soft) h += 0.16 * (1 - smooth(0.25, 1.15, this.patch(L.soft, x, z)));
    if (L && L.mud) h -= 0.025 * (1 - smooth(0.7, 1.05, this.patch(L.mud, x, z)));
    // shallows: the sand dips (or a stream bed rises) to just under the water, so you can wade across
    if (L && L.shallows) { const k = smooth(0.8, 1.2, this.patch(L.shallows, x, z)); h = WADE_DEEP + (h - WADE_DEEP) * k; }
    return h;
  }
  // how far (x, z) is into the nearest patch of a list of soft blobs: under 1 is inside. Each blob is an ellipse
  // { x, z, rx, rz, a } with a gently wobbly edge so it looks like it formed there
  patch(list, x, z) {
    // every caller stops caring past about 1.2, and the wobble only changes the distance by 11% at most, so a blob
    // that is clearly further than that (or than a nearer blob) is skipped before the costly wobble
    let best = 9;
    for (const p of list) {
      const a = p.a || 0, c = Math.cos(a), s = Math.sin(a), dx = x - p.x, dz = z - p.z;
      const u = (dx * c + dz * s) / p.rx, v = (-dx * s + dz * c) / p.rz;
      const lim = Math.min(best, 1.3) / 0.89;
      if (u * u + v * v >= lim * lim) continue;
      const d = Math.hypot(u, v) * (1 + 0.07 * Math.sin(3 * Math.atan2(v, u) + p.x * 2.1) + 0.04 * Math.sin(5 * Math.atan2(v, u) + p.z));
      if (d < best) best = d;
    }
    return best;
  }
  // standing on a boardwalk (pad: a little more or less than its edge)
  onWalk(x, z, pad = 0) {
    const L = this.level;
    if (!L || !L.walks) return false;
    for (const w of L.walks) for (let i = 0; i < w.pts.length - 1; i++) {
      const s = segDist(x, z, w.pts[i][0], w.pts[i][1], w.pts[i + 1][0], w.pts[i + 1][1]);
      if (s.d < (w.w || 0.8) / 2 + pad) return true;
    }
    return false;
  }
  // in the shallows, where the kid can wade
  wading(x, z) {
    const L = this.level;
    return !!(L && L.shallows) && this.patch(L.shallows, x, z) < 1.12 && this.heightAt(x, z) > WADE_DEEP - 0.07;
  }
  // what the kid is walking on here: wood, water, mud, soft or sand
  groundKind(x, z) {
    for (const t of this.toggles) if (t.kind === 'bridge' && t.v > 0.98 && this.onDeck(t, x, z, 0)) return 'wood';
    const L = this.level;
    if (!L) return 'sand';
    if (this.onWalk(x, z)) return 'wood';
    if (L.shallows && this.patch(L.shallows, x, z) < 1.0 && this.heightAt(x, z) < 0.02) return 'water';
    if (L.mud && this.patch(L.mud, x, z) < 1.0) return 'mud';
    if (L.soft && this.patch(L.soft, x, z) < 0.95) return 'soft';
    return 'sand';
  }
  // how fast the kid walks here (1 on plain sand), easing across the edges between kinds of ground
  speedAt(x, z) {
    for (const t of this.toggles) if (t.kind === 'bridge' && t.v > 0.98 && this.onDeck(t, x, z, 0)) return 1;
    return this.speedBase(x, z);
  }
  // the ground a walker stands on: the bridge deck counts when it is down
  groundAt(x, z) {
    const h = this.heightAt(x, z);
    for (const t of this.toggles) if (t.kind === 'bridge' && t.v > 0.98 && this.onDeck(t, x, z, 0)) return Math.max(h, t.y + 0.16);
    if (this.level && this.level.walks && this.onWalk(x, z, 0.05)) return Math.max(h, 0.02) + 0.07;
    return h;
  }
  streamDist(x, z) {
    const p = this.level.stream.pts;
    let best = { d: 1e9 };
    for (let i = 0; i < p.length - 1; i++) {
      const r = segDist(x, z, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1]);
      if (r.d < best.d) { best = r; best.i = i; }
    }
    return best;
  }
  onDeck(t, x, z, pad) {
    const dx = x - t.x, dz = z - t.z;
    const along = dx * t.dir[0] + dz * t.dir[1], side = dx * -t.dir[1] + dz * t.dir[0];
    return along > -0.2 - pad && along < t.len + 0.2 + pad && Math.abs(side) < t.width / 2 + pad;
  }
  inside(x, z, m = 0) { return this.coast(x, z) > m; }

  // can the kid stand at (x, z)? (with the kid's own size taken into account). In three parts, so the path grid can
  // work out the slow part (sand, water, things) once per beach and only redo the cheap part (bridges and the gate)
  // when one of them moves.
  walkable(x, z) {
    if (this.onBridge(x, z)) return true;
    return this.walkableBase(x, z) && this.passFence(x, z);
  }
  // on a lowered bridge's deck
  onBridge(x, z, all = false) {
    for (const t of this.toggles) if (t.kind === 'bridge' && (all || t.v > 0.98) && this.onDeck(t, x, z, -0.12)) return true;
    return false;
  }
  // the island, the water and the things on the sand (none of which ever move)
  walkableBase(x, z) {
    if (this.coast(x, z) < 0.25) return false;
    const r = KID_R * 0.7, L = this.level;
    const wet = (px, pz, lim) => this.heightAt(px, pz) < lim && !(L.shallows && this.wading(px, pz));
    if (!(L.walks && this.onWalk(x, z, -0.1)) &&
      (wet(x, z, 0.045) || wet(x + r, z, 0.03) || wet(x - r, z, 0.03) || wet(x, z + r, 0.03) || wet(x, z - r, 0.03))) return false;
    for (const b of this.kidBlocks) if ((x - b.x) ** 2 + (z - b.z) ** 2 < (b.r + KID_R) ** 2) return false;
    return true;
  }
  // not stopped by the fence (open: count the gate as open)
  passFence(x, z, open = false) {
    const f = this.fence;
    if (!f) return true;
    const s = segDist(x, z, f.a[0], f.a[1], f.b[0], f.b[1]);
    if (s.d >= 0.1 + KID_R) return true;
    const inGap = Math.abs(s.t - f.gate) * f.len < f.gw / 2 - 0.12 - KID_R * 0.4;
    return inGap && (open || this.gate.v > 0.9);
  }
  // how fast the kid walks here, leaving out the bridges
  speedBase(x, z) {
    const L = this.level;
    if (!L) return 1;
    if (L.walks && this.onWalk(x, z)) return GROUND_SPEED.wood;
    let s = 1;
    if (L.shallows) s = Math.min(s, GROUND_SPEED.water + (1 - GROUND_SPEED.water) * smooth(0.85, 1.12, this.patch(L.shallows, x, z)));
    if (L.mud) s = Math.min(s, GROUND_SPEED.mud + (1 - GROUND_SPEED.mud) * smooth(0.9, 1.08, this.patch(L.mud, x, z)));
    if (L.soft) s = Math.min(s, GROUND_SPEED.soft + (1 - GROUND_SPEED.soft) * smooth(0.8, 1.05, this.patch(L.soft, x, z)));
    return s;
  }

  // ---------------------------------------------------------------- building a level
  load(level) {
    this.level = level;
    this.flip = !!level.mirrored;
    for (const c of [...this.group.children]) { this.group.remove(c); c.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    this.toggles = []; this.kidBlocks = []; this.gullBlocks = []; this.fence = null; this.gate = null;
    this.group.add(this.makeSand());
    this.updateHeightTexture();
    for (const th of level.things) this.addThing(th);
    if (level.fence) this.addFence(level.fence);
    if (level.walks) for (const w of level.walks) this.addWalk(w);
    // grass tufts along the top of the beach, out of the way
    this.addTufts();
    this.addGrit();
    this.batchStatics();
  }

  // Everything on the beach that never moves (rocks, castles, palms, the fence, shells, grass) is folded into one
  // colored mesh and one outline mesh per kind of surface: a handful of draw calls for the whole beach instead of ~80.
  batchStatics() {
    const skip = new Set();
    for (const t of this.toggles) (t.obj.root || t.obj).traverse((o) => skip.add(o));
    this.group.updateMatrixWorld(true);
    const inv = new THREE.Matrix4().copy(this.group.matrixWorld).invert();
    const bins = new Map(), victims = [], m4 = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3();
    this.group.traverse((o) => {
      if (!o.isMesh || skip.has(o) || o.isInstancedMesh) return;
      const mat = o.material;
      let key, target, kind;
      if (mat === bakedToon(mat.side)) { kind = 'color'; target = mat; }
      else if (bakeable(mat)) { kind = 'plain'; target = bakedToon(mat.side); }
      else if (mat.side === THREE.BackSide && o.geometry.attributes.oNormal) { kind = 'outline'; target = mat; }
      else return;
      key = (kind === 'outline' ? 'o' : 'c') + target.uuid;
      if (!bins.has(key)) bins.set(key, { target, outline: kind === 'outline', geos: [], cast: false, recv: false });
      const b = bins.get(key);
      m4.multiplyMatrices(inv, o.matrixWorld);
      let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      if (kind === 'plain') g = bakeGroups([[mat, [{ geo: g, matrix: null }]]]);
      g.applyMatrix4(m4);
      if (kind === 'outline') {
        nm.getNormalMatrix(m4);
        const on = g.attributes.oNormal;
        for (let i = 0; i < on.count; i++) { v.fromBufferAttribute(on, i).applyMatrix3(nm).normalize(); on.setXYZ(i, v.x, v.y, v.z); }
      }
      for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color', 'oNormal'].includes(k)) g.deleteAttribute(k);
      b.geos.push(g);
      b.cast = b.cast || o.castShadow; b.recv = b.recv || o.receiveShadow || kind !== 'outline';
      victims.push(o);
    });
    for (const o of victims) { o.parent.remove(o); o.geometry.dispose(); }
    for (const b of bins.values()) {
      const geo = concatGeometries(b.geos);
      for (const g of b.geos) g.dispose();
      const mesh = new THREE.Mesh(geo, b.target);
      mesh.castShadow = b.cast; mesh.receiveShadow = !b.outline && b.recv;
      if (b.outline) mesh.renderOrder = -1;
      mesh.name = 'statics';
      this.group.add(mesh);
    }
  }

  // how big a thing is to the kid's feet (the circle it walks round), by kind
  static footprint(th) {
    switch (th.t) {
      case 'rock': return th.r * 0.95;
      case 'castle': return 0.48;
      case 'palm': return 0.2;
      case 'lifeguard': return 0.7;
      case 'umbrella': return 0.08;
      case 'deco': return th.k === 'bucket' ? 0.18 : 0;
      default: return 0;
    }
  }
  // where a bridge sits: across the stream, hinged on the kid's (near) bank
  bridgeAt(th) {
    const s = this.streamDist(th.x, th.z);
    const p = this.level.stream.pts, i = s.i;
    let tx = p[i + 1][0] - p[i][0], tz = p[i + 1][1] - p[i][1];
    const tl = Math.hypot(tx, tz); tx /= tl; tz /= tl;
    let nx = -tz, nz = tx;
    if (nx + nz > 0) { nx = -nx; nz = -nz; }   // point toward the far side
    const len = th.len || 2.6, width = 1.0;
    const hx = s.x - nx * len / 2, hz = s.z - nz * len / 2;
    const by = Math.max(this.heightAt(hx, hz), this.heightAt(hx + nx * len, hz + nz * len), 0.06) - 0.02;
    return { kind: 'bridge', x: hx, z: hz, y: by, dir: [nx, nz], len, width, on: !!th.down, v: th.down ? 1 : 0, tapR: 1.4, tapY: 0.3, tapX: s.x, tapZ: s.z };
  }
  // the fence line and where its gate is
  fenceAt(f) {
    const [ax, az] = f.a, [bx, bz] = f.b;
    const len = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / len, dz = (bz - az) / len;
    this.fence = { a: f.a, b: f.b, gate: f.gate, gw: f.gw, len };
    const gx = ax + dx * f.gate * len, gz = az + dz * f.gate * len;
    this.gate = { kind: 'gate', x: gx, z: gz, y: this.heightAt(gx, gz), on: false, v: 0, tapR: 1.1, tapY: 0.4 };
    this.toggles.push(this.gate);
    return { len, dx, dz, ang: Math.atan2(-dz, dx) };
  }

  addThing(th) {
    const y = this.heightAt(th.x, th.z);
    const r = World.footprint(th);
    if (r) this.kidBlocks.push({ x: th.x, z: th.z, r });
    let o = null;
    switch (th.t) {
      case 'rock': o = rockModel(th.r, Math.round(th.x * 7 + th.z * 3)); break;
      case 'castle': o = castleModel(); o.rotation.y = Math.atan2(1, 1); break;
      case 'palm': {
        o = palmModel(th.seed || 0);
        const a = (th.seed || 0) * 1.7 + 0.8; o.rotation.y = a;
        // the top leans over: x in the palm's own frame is sin(1.2) * lean * 2.4
        const lean = 0.18 + ((th.seed || 0) % 3) * 0.06, off = Math.sin(1.2) * lean * 2.4;
        const cx = th.x + Math.cos(a) * off, cz = th.z - Math.sin(a) * off;
        this.gullBlocks.push({ x: cx, z: cz, r: 1.15, h: 3.4, on: () => true });
        break;
      }
      case 'lifeguard': o = lifeguardModel(); o.rotation.y = Math.PI / 4; this.gullBlocks.push({ x: th.x, z: th.z, r: 0.9, h: 3.5, on: () => true }); break;
      case 'deco': o = decoModel(th.k, th.x * 3 + th.z); break;
      case 'umbrella': {
        const u = umbrellaModel(th.c || 0); o = u.root;
        const t = { kind: 'umbrella', x: th.x, z: th.z, y, obj: u, on: !!th.open, v: th.open ? 1 : 0, tapR: 1.1, tapY: 1.6 };
        u.set(t.v);
        this.toggles.push(t);
        this.gullBlocks.push({ x: th.x, z: th.z, r: 1.35, h: 2.7, on: () => t.v > 0.5, soft: () => t.v });
        break;
      }
      case 'bridge': {
        const t = this.bridgeAt(th);
        const b = bridgeModel(t.len, t.width);
        t.obj = b;
        o = b.root;
        o.position.set(t.x, t.y, t.z);
        o.rotation.y = Math.atan2(t.dir[0], t.dir[1]);
        b.set(t.v);
        this.toggles.push(t);
        this.group.add(o);
        return;
      }
    }
    if (!o) return;
    o.position.set(th.x, y, th.z);
    this.group.add(o);
  }

  addFence(f) {
    const [ax, az] = f.a;
    const { len, dx, dz, ang } = this.fenceAt(f);
    const g0 = f.gate * len - f.gw / 2, g1 = f.gate * len + f.gw / 2;
    for (const [s0, s1] of [[0, g0], [g1, len]]) {
      if (s1 - s0 < 0.2) continue;
      const m = (s0 + s1) / 2, part = fenceModel(s1 - s0);
      const x = ax + dx * m, z = az + dz * m;
      part.position.set(x, this.heightAt(x, z), z);
      part.rotation.y = ang;
      this.group.add(part);
    }
    const t = this.gate, gm = t.obj = gateModel(f.gw);
    gm.root.position.set(t.x, t.y, t.z);
    gm.root.rotation.y = ang;
    this.group.add(gm.root);
    gm.set(0);
  }

  // a boardwalk: planks every 0.24 along its line, each at the height of the sand (or water) under it
  addWalk(w) {
    const planks = [];
    for (let i = 0; i < w.pts.length - 1; i++) {
      const [ax, az] = w.pts[i], [bx, bz] = w.pts[i + 1];
      const len = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(len / 0.24)), a = Math.atan2(bx - ax, bz - az);
      for (let k = i ? 1 : 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
        planks.push({ x, z, a, y: Math.max(this.heightAt(x, z), 0.02) + 0.04 });
      }
    }
    const o = boardwalkModel(planks, w.w || 0.8);
    o.traverse((m) => { if (m.isMesh) m.castShadow = false; });
    this.group.add(o);
  }

  addTufts() {
    const mat = toon(0x8cc665, { side: THREE.DoubleSide }), dark = toon(0x5e9a4a, { side: THREE.DoubleSide });
    const blade = new THREE.ConeGeometry(0.05, 0.4, 3).translate(0, 0.2, 0);
    let s = 11;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    const geoA = [], geoB = [];
    for (let k = 0; k < 60; k++) {
      const a = rnd() * Math.PI * 2;
      // only on the far half of the coast, so they never hide the kid
      const x = Math.cos(a) * 6.3, z = Math.sin(a) * 6.3;
      if (x + z > 1) continue;
      let r = 0;
      while (this.coast(x * (1 + r), z * (1 + r)) > 0.9 && r < 0.4) r += 0.02;
      const px = x * (1 + r), pz = z * (1 + r);
      if (this.heightAt(px, pz) < 0.1) continue;
      for (let b = 0; b < 4; b++) {
        const g = blade.clone().rotateZ((rnd() - 0.5) * 0.7).rotateY(rnd() * 6).translate(px + (rnd() - 0.5) * 0.25, this.heightAt(px, pz) - 0.02, pz + (rnd() - 0.5) * 0.25);
        (b % 2 ? geoA : geoB).push(g);
      }
    }
    for (const [list, m] of [[geoA, mat], [geoB, dark]]) {
      if (!list.length) continue;
      const merged = mergeSimple(list);
      const mesh = new THREE.Mesh(merged, m); mesh.castShadow = true;
      this.group.add(mesh);
    }
  }

  // little pebbles and bits of broken shell sprinkled on the plain sand (never in mud, soft sand or water, and kept off
  // the boardwalks and away from where the kid starts), too small to look like anything to walk round
  addGrit() {
    const L = this.level;
    if (!GRIT) GRIT = [toon(0xb9b1a6), toon(0xcfb48c), toon(0xffe2d4), toon(0x9c958c)];
    const pebble = new THREE.IcosahedronGeometry(0.03, 0), bit = new THREE.ConeGeometry(0.035, 0.018, 6);
    let placed = 0;
    for (let k = 0; k < 90 && placed < 34; k++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 6.6;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (this.groundKind(x, z) !== 'sand' || this.coast(x, z) < 0.3) continue;
      const h = this.heightAt(x, z);
      if (h < 0.03 || h > 0.4) continue;
      if (Math.hypot(x - L.kid.x, z - L.kid.z) < 1.2) continue;
      if (this.kidBlocks.some((b) => Math.hypot(x - b.x, z - b.z) < b.r + 0.3)) continue;
      if (L.walks && this.onWalk(x, z, 0.3)) continue;
      const kind = placed % 4, small = 0.6 + Math.random() * 0.7;
      const g = (kind === 2 ? bit : pebble).clone().scale(small * (1 + Math.random() * 0.4), small * (kind === 2 ? 1 : 0.55), small);
      const m = new THREE.Mesh(g, GRIT[kind]);
      m.position.set(x, h + (kind === 2 ? 0.004 : 0.008), z);
      m.rotation.set((Math.random() - 0.5) * 0.3, Math.random() * 6.28, (Math.random() - 0.5) * 0.3);
      m.receiveShadow = true;
      this.group.add(m);
      placed++;
    }
  }

  makeSand() {
    const seg = 176;
    const geo = new THREE.PlaneGeometry(EXT * 2, EXT * 2, seg, seg).rotateX(-Math.PI / 2);
    const p = geo.attributes.position;
    const col = new Float32Array(p.count * 3);
    const dry = new THREE.Color(0xe9cf96), damp = new THREE.Color(0xd2b47a), wet = new THREE.Color(0xb9965e),
      under = new THREE.Color(0xc9b07a), c = new THREE.Color(), tmp = new THREE.Color(),
      mud = new THREE.Color(0x6e4c2e), mudEdge = new THREE.Color(0x977048), mudWet = new THREE.Color(0x8b7560),
      soft = new THREE.Color(0xf6e3b4), softDark = new THREE.Color(0xe2c78c);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const h = this.heightAt(x, z);
      p.setY(i, h);
      if (h > 0.16) c.copy(dry);
      else if (h > 0.05) c.copy(damp).lerp(dry, (h - 0.05) / 0.11);
      else if (h > 0) c.copy(wet).lerp(damp, h / 0.05);
      else c.copy(under).lerp(wet, Math.max(0, 1 + h / 0.25));
      const L = this.level;
      if (L.soft) {
        // pale, dry, wind-rippled dune sand
        const k = 1 - smooth(0.7, 1.05, this.patch(L.soft, x, z));
        if (k > 0) { tmp.copy(soft).lerp(softDark, Math.sin(x * 7 + z * 5 + Math.sin(z * 3) * 1.5) > 0.55 ? 1 : 0); c.lerp(tmp, k); }
      }
      if (L.mud) {
        // brown mud, darker and wetter in the middle, with a few shiny puddles
        const d = this.patch(L.mud, x, z);
        if (d < 1.06) {
          tmp.copy(mudEdge).lerp(mud, smooth(0.95, 0.55, d));
          const pud = Math.sin(x * 4.1 + 1.3) * Math.sin(z * 3.7 - 0.4);
          if (d < 0.8 && pud > 0.72) tmp.copy(mudWet);
          c.lerp(tmp, 1 - smooth(0.97, 1.06, d));
        }
      }
      // a few darker speckles so the sand is not flat
      const sp = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
      const f = 1 - (sp - Math.floor(sp)) * 0.05;
      col[i * 3] = c.r * f; col[i * 3 + 1] = c.g * f; col[i * 3 + 2] = c.b * f;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    // sand deep under the sea can't be seen (the water is solid there), so those triangles are dropped: more than half
    // of the mesh on most beaches
    const idx = geo.index.array, keep = [];
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t], b = idx[t + 1], c3 = idx[t + 2];
      if (p.getY(a) > DEEP_CUT || p.getY(b) > DEEP_CUT || p.getY(c3) > DEEP_CUT) keep.push(a, b, c3);
    }
    geo.setIndex(keep);
    const m = new THREE.Mesh(geo, this.sandMat);
    m.receiveShadow = true;
    return m;
  }

  // ---------------------------------------------------------------- water
  makeWater() {
    const N = 256;
    this.hData = new Uint8Array(N * N * 4);
    this.hTex = new THREE.DataTexture(this.hData, N, N, THREE.RGBAFormat);
    this.hTex.magFilter = this.hTex.minFilter = THREE.LinearFilter;
    this.hTex.needsUpdate = true;
    this.waterUniforms = {
      uTime: { value: 0 }, uH: { value: this.hTex }, uExt: { value: EXT }, uTint: { value: new THREE.Color(1, 1, 1) },
      uDeep: { value: new THREE.Color(0x3f9fd0) }, uShallow: { value: new THREE.Color(0x7fd6e6) }, uFoam: { value: new THREE.Color(0xfdfcf6) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms, transparent: true, depthWrite: false,
      vertexShader: `varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `
        uniform float uTime, uExt; uniform sampler2D uH; uniform vec3 uTint, uDeep, uShallow, uFoam; varying vec3 vW;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec2 uv = (vW.xz + uExt) / (2.0 * uExt);
          float h = -1.0;
          if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) h = texture2D(uH, uv).r * 1.6 - 1.1;
          float depth = -h;                    // how far below the surface the sand is
          if (depth < -0.02) discard;
          float k = smoothstep(0.02, 0.55, depth);
          vec3 c = mix(uShallow, uDeep, k);
          // banded like the toon shading: snap the mix into three steps
          c = mix(uShallow, uDeep, floor(k * 3.0 + 0.5) / 3.0);
          // foam where it is shallow, breathing in and out like little waves
          float wob = sin(vW.x * 2.3 + uTime * 1.3) * 0.5 + sin(vW.z * 2.9 - uTime * 1.1) * 0.5;
          float edge = 0.07 + 0.035 * sin(uTime * 1.4 + wob * 1.5);
          float foam = 1.0 - smoothstep(edge - 0.02, edge, depth);
          float ring = smoothstep(0.012, 0.0, abs(depth - (0.13 + 0.05 * sin(uTime * 1.4 - 1.3 + wob)))) * 0.75 * (1.0 - k);
          c = mix(c, uFoam, max(foam, ring));
          // a few drifting sparkles on the open water
          vec2 g = floor(vW.xz * 3.0 + vec2(uTime * 0.15, uTime * 0.07));
          float s = step(0.985, hash(g)) * (0.5 + 0.5 * sin(uTime * 3.0 + hash(g + 1.0) * 6.28)) * k;
          c = mix(c, vec3(1.0), s * 0.8);
          float a = mix(0.62, 0.95, k);
          a = mix(a, 1.0, smoothstep(0.42, 0.58, depth));   // solid where it is deep: the sand under there is not drawn
          a = max(a, foam);
          gl_FragColor = vec4(c * uTint, a);
        }`,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), mat);
    m.position.y = WATER_Y;
    m.renderOrder = 2;
    return m;
  }
  updateHeightTexture() {
    const N = 256, d = this.hData;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const x = -EXT + (i + 0.5) / N * 2 * EXT, z = -EXT + (j + 0.5) / N * 2 * EXT;
      const h = this.heightAt(x, z);
      const v = Math.max(0, Math.min(255, Math.round((h + 1.1) / 1.6 * 255)));
      const o = (j * N + i) * 4;
      d[o] = d[o + 1] = d[o + 2] = v; d[o + 3] = 255;
    }
    this.hTex.needsUpdate = true;
  }

  // ---------------------------------------------------------------- the things you tap
  // returns true while anything is still moving
  update(dt, time, tint) {
    this.waterUniforms.uTime.value = time;
    this.waterUniforms.uTint.value.copy(tint);
    let busy = false;
    for (const t of this.toggles) {
      const want = t.on ? 1 : 0;
      if (Math.abs(t.v - want) > 1e-3) {
        const speed = t.kind === 'umbrella' ? (t.on ? 3.2 : 2.2) : t.kind === 'bridge' ? 1.6 : 2.2;
        t.v += Math.sign(want - t.v) * Math.min(Math.abs(want - t.v), dt * speed);
        let v = t.v;
        if (t.kind === 'umbrella' && t.on) v = Math.min(1.08, v * 1.08 - (v > 0.9 ? (v - 0.9) * 0.8 : 0));  // a little pop at the end
        t.obj.set(v);
        busy = true;
        if (Math.abs(t.v - want) <= 1e-3) { t.v = want; t.obj.set(want); t.settled = true; }
      }
    }
    return busy;
  }
}

let GRIT = null;   // the grit's few colors, made once

function mergeSimple(list) {
  let n = 0;
  for (const g of list) n += (g.index ? g.toNonIndexed() : g).attributes.position.count;
  const pos = new Float32Array(n * 3), nrm = new Float32Array(n * 3);
  let o = 0;
  for (let g of list) {
    if (g.index) g = g.toNonIndexed();
    g.computeVertexNormals();
    pos.set(g.attributes.position.array, o * 3); nrm.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nrm, 3));
  return out;
}

// The parts of a beach that matter for walking, with nothing to draw: the level maker checks a new beach with this
// (and a Grid of its own) before the real one is built.
export function planWorld(level) {
  const w = Object.create(World.prototype);
  w.level = level; w.flip = !!level.mirrored;
  w.toggles = []; w.kidBlocks = []; w.gullBlocks = []; w.fence = null; w.gate = null;
  for (const th of level.things) {
    const r = World.footprint(th);
    if (r) w.kidBlocks.push({ x: th.x, z: th.z, r });
    if (th.t === 'bridge') w.toggles.push(w.bridgeAt(th));
  }
  if (level.fence) w.fenceAt(level.fence);
  return w;
}
