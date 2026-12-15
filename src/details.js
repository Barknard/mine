// Small things that make the beach feel real, all cheap to draw (a few instanced meshes, nothing per frame that
// grows with time):
//   footprints   the kid's sandals and the gulls' webbed feet press into the sand as they walk. Deeper and darker
//                in mud, softer in loose sand, none on the boardwalk. Near the sea the wet sand fills them in
//                quickly; elsewhere they fade after a few seconds, so the sand never gets cluttered.
//   ripples      rings spread out on the water round the kid's (and a gull's) feet when wading.
//   sand kicks   a little puff of sand from soft sand underfoot, and when a gull lands or takes off.
//   feathers     a gull that tumbles (bump, slip, shoo, umbrella) loses a feather that rocks down to the sand.
//   a crab       scuttles sideways near the water, and dashes into its hole when anyone comes close.
// Footprints stay faint and small so mud, water and the walk dots always read first.
import * as THREE from 'three';
import { built, sph, cyl } from './models.js';
import { toon } from './toon.js';

const KID_MAX = 90, GULL_MAX = 140, RIPPLE_MAX = 24, FEATHER_MAX = 8;
// how each kind of ground takes a print: color, how dark, how long it lasts, how big
const PRINT = {
  sand: { c: 0x8a6436, a: 0.2, life: 9, s: 1 },
  soft: { c: 0x9a7340, a: 0.16, life: 6, s: 1.25 },
  mud: { c: 0x2a1708, a: 0.34, life: 16, s: 1.12 },
};
const WET_LIFE = 2.6;     // prints on the wet sand by the sea fill in fast

// A material whose every instance has its own strength (aFade, 0..1), for prints and ripples.
function fadeMat() {
  const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aFade;\nvarying float vFade;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFade = aFade;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFade;')
      .replace('#include <alphamap_fragment>', '#include <alphamap_fragment>\ndiffuseColor.a *= vFade;\nif (diffuseColor.a < 0.004) discard;');
  };
  mat.customProgramCacheKey = () => 'fade';
  return mat;
}

// a pool of instances used round and round: the newest replaces the oldest
class Pool {
  constructor(scene, geo, max, order) {
    this.max = max;
    this.mesh = new THREE.InstancedMesh(geo, fadeMat(), max);
    this.fade = new Float32Array(max);
    this.mesh.geometry.setAttribute('aFade', new THREE.InstancedBufferAttribute(this.fade, 1).setUsage(THREE.DynamicDrawUsage));
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = order;
    this.mesh.count = 0;
    const c = new THREE.Color(0xffffff);
    for (let k = 0; k < max; k++) this.mesh.setColorAt(k, c);
    this.born = new Float32Array(max); this.life = new Float32Array(max); this.alpha = new Float32Array(max);
    this.next = 0; this.live = 0;
    scene.add(this.mesh);
  }
  add(m4, color, alpha, life, now) {
    const i = this.next; this.next = (this.next + 1) % this.max;
    this.mesh.setMatrixAt(i, m4);
    this.mesh.setColorAt(i, color);
    this.born[i] = now; this.life[i] = life; this.alpha[i] = alpha; this.fade[i] = alpha;
    this.mesh.count = Math.max(this.mesh.count, i + 1);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
    this.live = this.max;   // (look again next frame)
    return i;
  }
  // fade them out over their life: full for the first half, then gently away. scale(i, age) can grow an instance.
  update(now, grow) {
    if (!this.live) return;
    let live = 0;
    for (let i = 0; i < this.mesh.count; i++) {
      if (this.alpha[i] <= 0) continue;
      const age = (now - this.born[i]) / this.life[i];
      if (age >= 1) { this.alpha[i] = 0; this.fade[i] = 0; continue; }
      live++;
      this.fade[i] = this.alpha[i] * (age < 0.5 ? 1 : 1 - (age - 0.5) * 2);
      if (grow) grow(i, age);
    }
    this.live = live;
    this.mesh.geometry.attributes.aFade.needsUpdate = true;
    if (!live) this.mesh.count = 0;
  }
  clear() { this.alpha.fill(0); this.fade.fill(0); this.mesh.count = 0; this.live = 0; this.next = 0; }
}

// a toddler's sandal print: the ball of the foot and the heel (forward is +z)
function sandalGeo() {
  const s = new THREE.Shape();
  s.absellipse(0, 0.022, 0.034, 0.046, 0, Math.PI * 2);
  const h = new THREE.Shape();
  h.absellipse(0, -0.05, 0.026, 0.03, 0, Math.PI * 2);
  const g = new THREE.ShapeGeometry([s, h], 6);
  return g.rotateX(-Math.PI / 2).scale(1, 1, -1);
}
// a gull's webbed foot: three toes and the web between them, spread forward from the heel
function webGeo() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.012);
  s.lineTo(-0.046, 0.052); s.lineTo(-0.036, 0.056); s.lineTo(-0.018, 0.04);
  s.lineTo(0, 0.07); s.lineTo(0.018, 0.04);
  s.lineTo(0.036, 0.056); s.lineTo(0.046, 0.052);
  s.lineTo(0, -0.012);
  return new THREE.ShapeGeometry(s).rotateX(-Math.PI / 2).scale(1, 1, -1);
}

function crabModel() {
  const root = new THREE.Group();
  const body = built((pb, m) => {
    pb.add(sph(0.085, 1.25, 0.55, 0.95, 14, 8), m.red, 0, 0.05, 0);
    for (const s of [-1, 1]) {
      // claws held up in front, legs out to the side
      pb.add(sph(0.035, 1.2, 0.8, 1, 10, 6), m.red, s * 0.085, 0.07, 0.09);
      pb.add(cyl(0.012, 0.012, 0.07, 5).rotateZ(Math.PI / 2), m.red, s * 0.07, 0.06, 0.065, 0, s * -0.6, 0);
      for (let k = 0; k < 3; k++) pb.add(cyl(0.009, 0.007, 0.11, 4).rotateZ(Math.PI / 2 - s * 0.55), m.red, s * 0.12, 0.03, -0.03 + k * 0.035, 0, s * (k - 1) * 0.35, 0, false);
      pb.add(cyl(0.006, 0.006, 0.05, 4), m.black, s * 0.03, 0.1, 0.05, 0, 0, 0, false);
      pb.add(sph(0.014, 1, 1, 1, 8, 6), m.black, s * 0.03, 0.13, 0.05);
    }
  }, 0.01);
  root.add(body);
  // its hole in the sand: a dark ring it pops in and out of
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.075, 14).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0x6b4d26, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
  hole.renderOrder = 2;
  return { root, body, hole };
}

export class Details {
  constructor(scene, world, fx) {
    this.scene = scene; this.world = world; this.fx = fx;
    this.kidPrints = new Pool(scene, sandalGeo(), KID_MAX, 2);
    this.gullPrints = new Pool(scene, webGeo(), GULL_MAX, 2);
    this.ripples = new Pool(scene, new THREE.RingGeometry(0.86, 1, 28).rotateX(-Math.PI / 2), RIPPLE_MAX, 3);
    this.rippleAt = new Float32Array(RIPPLE_MAX * 3);
    // feathers: a little white quill with a grey tip, lit like everything else
    const fg = new THREE.ShapeGeometry((() => { const s = new THREE.Shape(); s.moveTo(0, -0.07); s.quadraticCurveTo(0.03, 0, 0, 0.08); s.quadraticCurveTo(-0.03, 0, 0, -0.07); return s; })(), 5);
    this.feathers = new THREE.InstancedMesh(fg, toon(0xf4f3ee, { side: THREE.DoubleSide }), FEATHER_MAX);
    this.feathers.count = 0; this.feathers.frustumCulled = false;
    this.feathers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(this.feathers);
    this.fl = [];   // falling or lying feathers: { x, y, z, vy, t, a, rest }
    this.crab = crabModel();
    scene.add(this.crab.root, this.crab.hole);
    this.crab.root.visible = this.crab.hole.visible = false;
    this.m4 = new THREE.Matrix4(); this.c = new THREE.Color(); this.q = new THREE.Quaternion();
    this.n = new THREE.Vector3(); this.f = new THREE.Vector3(); this.r = new THREE.Vector3(); this.v = new THREE.Vector3();
    this.now = 0;
    this.kidStep = null;
    this.gs = new Map();   // per gull: how far it has walked since its last print, which foot, was it on the sand
    this.prints = 0;       // (for the tests)
  }

  // a new beach: nothing left over from the last one
  reset() {
    this.kidPrints.clear(); this.gullPrints.clear(); this.ripples.clear();
    this.fl = []; this.feathers.count = 0;
    this.gs.clear(); this.kidStep = null;
    this.placeCrab();
  }

  // the ground's slope at (x, z), for laying a print flat on it
  normalAt(x, z) {
    const w = this.world, e = 0.08;
    const hx = w.heightAt(x + e, z) - w.heightAt(x - e, z), hz = w.heightAt(x, z + e) - w.heightAt(x, z - e);
    return this.n.set(-hx, 2 * e, -hz).normalize();
  }

  // press a print into the ground at (x, z), facing heading
  print(pool, x, z, heading, kind, scale = 1) {
    const w = this.world;
    const P = PRINT[kind];
    if (!P) return false;                         // nothing on wood or in the water
    const h = w.heightAt(x, z);
    const wet = h < 0.07 && kind === 'sand';
    const n = this.normalAt(x, z);
    const f = this.f.set(Math.sin(heading), 0, Math.cos(heading));
    f.addScaledVector(n, -f.dot(n)).normalize();
    const r = this.r.crossVectors(n, f);
    const s = P.s * scale;
    this.m4.makeBasis(r.multiplyScalar(s), this.v.copy(n).multiplyScalar(s), f.multiplyScalar(s)).setPosition(x, h + 0.012, z);
    pool.add(this.m4, this.c.setHex(wet ? 0x6e5030 : P.c), wet ? P.a * 1.3 : P.a, wet ? WET_LIFE : P.life, this.now);
    this.prints++;
    return true;
  }

  ripple(x, z, size = 1) {
    const i = this.ripples.next;
    this.m4.makeScale(0.1, 1, 0.1).setPosition(x, 0.018, z);
    this.ripples.add(this.m4, this.c.setHex(0xeef8ff), 0.55, 0.9, this.now);
    this.rippleAt[i * 3] = x; this.rippleAt[i * 3 + 1] = z; this.rippleAt[i * 3 + 2] = size;
  }

  // a gull lost a feather (a tumble)
  feather(x, y, z) {
    if (this.fl.length >= FEATHER_MAX) this.fl.shift();
    this.fl.push({ x, y, z, vy: 0, t: 0, a: Math.random() * 6.28, spin: (Math.random() - 0.5) * 3, rest: false, restT: 0, gy: this.world.groundAt(x, z) });
  }

  update(dt, kid, gulls) {
    this.now += dt;
    const w = this.world;
    // the kid: a print (or a ripple) on each step
    if (this.kidStep === null) this.kidStep = kid.lastStep;
    if (kid.lastStep !== this.kidStep && kid.slipT <= 0) {
      this.kidStep = kid.lastStep;
      const side = (kid.lastStep & 1) ? 1 : -1, h = kid.heading;
      const x = kid.pos.x + Math.cos(h) * 0.085 * side + Math.sin(h) * 0.06, z = kid.pos.z - Math.sin(h) * 0.085 * side + Math.cos(h) * 0.06;
      const kind = kid.ground;
      if (kind === 'water') this.ripple(x, z, 1.25);
      else if (kind !== 'wood') {
        this.print(this.kidPrints, x, z, h, kind);
        if (kind === 'soft' && this.fx.dust) this.fx.dust(x, w.heightAt(x, z) + 0.03, z, 2, 0xe3c68c);
      }
    }
    // the gulls: webbed prints as they waddle, a ripple when they wade, a puff of sand as they land or take off
    for (const g of gulls) {
      let s = this.gs.get(g);
      if (!s) { s = { x: g.pos.x, z: g.pos.z, d: 0, foot: 1, walking: g.walking }; this.gs.set(g, s); }
      if (g.walking !== s.walking) {
        s.walking = g.walking;
        const kind = w.groundKind(g.pos.x, g.pos.z);
        if (kind === 'water') this.ripple(g.pos.x, g.pos.z, 1.5);
        else if (kind !== 'wood' && this.fx.dust) this.fx.dust(g.pos.x, w.groundAt(g.pos.x, g.pos.z) + 0.04, g.pos.z, 4, 0xe3c68c);
      }
      const dx = g.pos.x - s.x, dz = g.pos.z - s.z;
      s.x = g.pos.x; s.z = g.pos.z;
      if (!g.walking || g.spinT > 0) { s.d = 0; continue; }
      s.d += Math.hypot(dx, dz);
      if (s.d < 0.12) continue;
      s.d = 0; s.foot = -s.foot;
      const h = g.heading, x = g.pos.x + Math.cos(h) * 0.04 * s.foot, z = g.pos.z - Math.sin(h) * 0.04 * s.foot;
      const kind = w.groundKind(x, z);
      if (kind === 'water') { if (s.foot > 0) this.ripple(x, z, 0.9); }
      else this.print(this.gullPrints, x, z, h, kind);
    }
    this.kidPrints.update(this.now);
    this.gullPrints.update(this.now);
    // ripples spread as they fade
    this.ripples.update(this.now, (i, age) => {
      const r = (0.1 + age * 0.5) * this.rippleAt[i * 3 + 2];
      this.m4.makeScale(r, 1, r).setPosition(this.rippleAt[i * 3], 0.018, this.rippleAt[i * 3 + 1]);
      this.ripples.mesh.setMatrixAt(i, this.m4);
      this.ripples.mesh.instanceMatrix.needsUpdate = true;
    });
    this.updateFeathers(dt);
    this.updateCrab(dt, kid, gulls);
  }

  updateFeathers(dt) {
    if (!this.fl.length && !this.feathers.count) return;
    let n = 0;
    for (let k = this.fl.length - 1; k >= 0; k--) {
      const p = this.fl[k];
      p.t += dt;
      if (!p.rest) {
        // rocking side to side as it drifts down
        p.vy = Math.max(-0.75, p.vy - dt * 3);
        p.y += p.vy * dt;
        p.x += Math.cos(p.t * 4) * 0.35 * dt; p.z += Math.sin(p.t * 3) * 0.2 * dt;
        p.a += p.spin * dt;
        if (p.y <= Math.max(p.gy, 0) + 0.015) { p.y = Math.max(p.gy, 0) + 0.015; p.rest = true; }
      } else p.restT += dt;
      if (p.restT > 6) { this.fl.splice(k, 1); continue; }
    }
    for (const p of this.fl) {
      const shrink = p.restT > 5.4 ? Math.max(0.01, (6 - p.restT) / 0.6) : 1;
      const tilt = p.rest ? -Math.PI / 2 : -Math.PI / 2 + Math.sin(p.t * 4) * 0.7;
      this.q.setFromEuler(new THREE.Euler(tilt, p.a, Math.sin(p.t * 3) * 0.4 * (p.rest ? 0 : 1), 'YXZ'));
      this.m4.compose(this.v.set(p.x, p.y, p.z), this.q, this.r.set(shrink, shrink, shrink));
      this.feathers.setMatrixAt(n++, this.m4);
    }
    this.feathers.count = n;
    this.feathers.instanceMatrix.needsUpdate = true;
  }

  // ---------------------------------------------------------------- the crab
  // a spot on the plain sand just up from the sea, away from where the kid starts and from everything on the beach
  placeCrab() {
    const w = this.world, L = w.level, cr = this.crab;
    cr.root.visible = cr.hole.visible = false;
    this.cs = null;
    if (!L) return;
    const kx = L.kid.x, kz = L.kid.z;
    for (let k = 0; k < 60; k++) {
      const a = Math.random() * Math.PI * 2;
      let r = 4.5, x = 0, z = 0;
      for (; r < 7.4; r += 0.08) { x = Math.cos(a) * r; z = Math.sin(a) * r; if (w.heightAt(x, z) < 0.09) break; }
      r -= 0.35; x = Math.cos(a) * r; z = Math.sin(a) * r;
      if (w.groundKind(x, z) !== 'sand' || w.heightAt(x, z) < 0.06 || !w.walkableBase(x, z)) continue;
      if (Math.hypot(x - kx, z - kz) < 3) continue;
      if (L.things.some((t) => Math.hypot(x - t.x, z - t.z) < 1.2)) continue;
      // it scuttles along the shore, so it needs a little room each side
      const tx = -Math.sin(a), tz = Math.cos(a);
      if (![-0.7, 0.7].every((o) => w.groundKind(x + tx * o, z + tz * o) === 'sand' && w.heightAt(x + tx * o, z + tz * o) > 0.04)) continue;
      this.cs = { hx: x, hz: z, tx, tz, face: a, off: 0, goal: 0.4, state: 'out', t: 0, wait: 1 + Math.random() * 2, sink: 0 };
      cr.hole.position.set(x, w.heightAt(x, z) + 0.01, z);
      cr.root.visible = cr.hole.visible = true;
      return;
    }
  }

  updateCrab(dt, kid, gulls) {
    const c = this.cs;
    if (!c) return;
    const w = this.world, cr = this.crab;
    c.t += dt;
    const x = c.hx + c.tx * c.off, z = c.hz + c.tz * c.off;
    // anyone close? the kid, or a gull low over the sand
    let scared = Math.hypot(kid.pos.x - x, kid.pos.z - z) < 1.7;
    for (const g of gulls) if (!scared && Math.hypot(g.pos.x - x, g.pos.z - z) < 1.3 && g.pos.y - w.groundAt(g.pos.x, g.pos.z) < 1.2) scared = true;
    let moving = 0;
    if (c.state === 'out') {
      if (scared) { c.state = 'run'; }
      else if (c.wait > 0) c.wait -= dt;
      else {
        const d = c.goal - c.off, step = Math.sign(d) * Math.min(Math.abs(d), dt * 0.7);
        c.off += step; moving = step;
        if (Math.abs(d) < 0.01) { c.wait = 0.6 + Math.random() * 2.2; c.goal = (Math.random() - 0.5) * 1.3; }
      }
    }
    if (c.state === 'run') {
      // sideways back to the hole, fast, then down it
      const step = Math.sign(-c.off) * Math.min(Math.abs(c.off), dt * 2.2);
      c.off += step; moving = step;
      if (Math.abs(c.off) < 0.01) { c.state = 'in'; c.t = 0; }
    }
    if (c.state === 'in') {
      c.sink = Math.min(1, c.sink + dt * 5);
      if (scared) c.t = 0;
      if (c.t > 3.5) c.state = 'up';
    } else if (c.state === 'up') {
      c.sink = Math.max(0, c.sink - dt * 1.5);
      if (scared) c.state = 'in';
      else if (c.sink <= 0) { c.state = 'out'; c.wait = 0.8; c.goal = (Math.random() - 0.5) * 1.3; }
    }
    const px = c.hx + c.tx * c.off, pz = c.hz + c.tz * c.off;
    const gy = w.heightAt(px, pz);
    cr.root.position.set(px, gy - c.sink * 0.13 + (moving ? Math.abs(Math.sin(this.now * 30)) * 0.012 : 0), pz);
    // it faces the sea and walks sideways along the shore; a little shuffle while it goes
    cr.root.rotation.set(0, Math.PI / 2 - c.face + Math.PI, moving ? Math.sin(this.now * 30) * 0.08 : 0);
    cr.root.visible = c.sink < 0.98;
  }
}
