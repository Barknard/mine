// Helpers: things the kid carries in a little bag and throws onto the sand, one of each per beach. A new one joins
// the bag every few levels, with its own first-time tip, so the child gets new tricks as the gulls get cleverer.
//
//   pinwheel  (from level 3)  stuck in the sand, it spins. The first time a gull comes near it, it whirrs, and every
//                             gull close by gets a fright and tumbles off (losing a moment). Then it is used up.
//   umbrella  (from level 5)  the kid's own beach umbrella, open where it lands for 30 seconds: flying and diving
//                             gulls have to go round it and poop bounces off it, like the beach umbrellas.
//   chips     (from level 8)  a bag of chips: the nearest gulls (3 in Big mode, 4 in Little) go for the chips and
//                             squabble over them for a few seconds before they remember the prize.
//
// How to use one: tap its button (down the left side, below the grown-up corner and clear of the tip line), then tap the sand where it should go. The kid throws it there (only
// so far: a tap further away lands it as far as the kid can throw on that line). Tap the button again to put it away.
// Each one buys time in one race per beach, never a new route, so the gulls' hidden head start (game.js) still sets
// how close the races are; the level maker asks a little more of made-up beaches once the bag is full (levelgen.js).
import * as THREE from 'three';
import { built, sph, cyl, box, mats, umbrellaModel, blobShadow } from './models.js';

// from which level (counted from 0; the badge shows one more) each helper is in the bag
export const HELPERS = [
  { id: 'pinwheel', from: 2 },
  { id: 'brolly', from: 4 },
  { id: 'chips', from: 7 },
];
export const helpersAt = (n) => HELPERS.filter((h) => n >= h.from).length;

const RANGE = { big: 5.5, little: 8 };   // how far the kid can throw (Little mode: nearly anywhere)
const SCARE_NEAR = 1.7, SCARE_R = 2.8, SCARE_DELAY = 1.5;
const BROLLY_T = 30;
const CHIPS_R = 9, CHIPS_MAX = { big: 3, little: 4 }, CHIPS_T = { big: 3.2, little: 4.5 };

const ICON = {
  pinwheel: `<svg viewBox="0 0 48 48"><path d="M24 24 V44" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <g stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"><path d="M24 24 L24 6 L34 14 Z" fill="#ff6f61"/><path d="M24 24 L42 24 L34 34 Z" fill="#5fb8f0"/>
    <path d="M24 24 L24 42 L14 34 Z" fill="#ffc21a"/><path d="M24 24 L6 24 L14 14 Z" fill="#72c04c"/></g><circle cx="24" cy="24" r="3" fill="#fff" stroke="#2a2118" stroke-width="2"/></svg>`,
  brolly: `<svg viewBox="0 0 48 48"><path d="M24 12 V40 q0 4 -4 4 q-3 0 -3 -3" fill="none" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M4 24 Q24 -4 44 24 Q39 20 34 24 Q29 20 24 24 Q19 20 14 24 Q9 20 4 24 Z" fill="#ff6f61" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 9 Q18 14 14 24 M24 9 Q30 14 34 24" fill="none" stroke="#fff3d6" stroke-width="2.5"/></svg>`,
  chips: `<svg viewBox="0 0 48 48"><path d="M12 8 L36 8 L38 42 L10 42 Z" fill="#e94b3c" stroke="#2a2118" stroke-width="3" stroke-linejoin="round"/>
    <path d="M11 20 H37 V30 H11 Z" fill="#ffd23f" stroke="#2a2118" stroke-width="2"/><path d="M12 8 l3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3" fill="none" stroke="#2a2118" stroke-width="2"/>
    <circle cx="19" cy="25" r="2.2" fill="#e09a2a"/><circle cx="27" cy="24" r="2.2" fill="#e09a2a"/><circle cx="31" cy="27" r="1.6" fill="#e09a2a"/></svg>`,
};

const CSS = `
#bag{position:fixed;left:calc(env(safe-area-inset-left,0px) + 12px);top:calc(50% - 55px);z-index:7;display:flex;flex-direction:column;gap:8px;pointer-events:none}
#bag button{pointer-events:auto;width:clamp(50px,10vmin,70px);height:clamp(50px,10vmin,70px);border-radius:50%;background:#fff8ec;border:3px solid #2a2118;
  box-shadow:0 4px 0 #2a2118;padding:6px;display:none;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;transition:transform .15s}
#bag button.have{display:block}
#bag button svg{width:100%;height:100%;display:block}
#bag button.used{opacity:.35;box-shadow:none;transform:translateY(4px)}
#bag button.armed{background:#ffd23f;transform:scale(1.12);animation:bag-arm .9s ease-in-out infinite}
#bag button.new{animation:bag-new 1s cubic-bezier(.3,1.7,.5,1)}
@keyframes bag-arm{50%{transform:scale(1.2)}}
@keyframes bag-new{0%{transform:scale(.3) rotate(-30deg)}60%{transform:scale(1.3) rotate(8deg)}100%{transform:scale(1)}}
`;

function pinwheelModel() {
  const root = new THREE.Group();
  root.add(built((pb, m) => { pb.add(cyl(0.022, 0.022, 0.75, 8), m.stick, 0, 0.375, 0); }, 0.012));
  const blades = new THREE.Group(); blades.position.set(0, 0.78, 0.04); root.add(blades);
  blades.add(built((pb, m) => {
    const cols = [m.umbA, m.umbC, m.umbD, m.leaf];
    for (let k = 0; k < 4; k++) {
      const g = new THREE.BufferGeometry();
      // a curled triangle: from the hub out along one arm, back in to the next
      const v = [0, 0, 0, 0, 0.24, 0, 0.17, 0.1, 0.03];
      g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
      pb.add(g, cols[k], 0, 0, 0, 0, 0, -k * Math.PI / 2, false);   // (these colors are two-sided)
    }
  }, 0));
  blades.add(built((pb, m) => { pb.add(sph(0.035), m.white, 0, 0, 0.02); }, 0.01));
  return { root, blades };
}

function chipsModel() {
  const root = new THREE.Group();
  root.add(built((pb, m) => {
    pb.add(box(0.24, 0.3, 0.09), m.red, 0, 0.13, 0, -0.5, 0, 0.2);
    pb.add(box(0.245, 0.09, 0.095), m.hat, 0, 0.13, 0, -0.5, 0, 0.2, false);
    for (let k = 0; k < 6; k++) {
      const a = k * 1.1 + 0.4, r = 0.2 + (k % 3) * 0.07;
      pb.add(sph(0.035, 1.2, 0.4, 1), m.spade, Math.cos(a) * r, 0.015, Math.sin(a) * r, 0, 0, 0, false);
    }
  }, 0.014));
  return { root };
}

export class Helpers {
  constructor(game) {
    this.game = game;
    this.group = new THREE.Group(); game.scene.add(this.group);
    this.kit = {};            // id -> how many left on this beach
    this.armed = null;        // the id waiting for a tap on the sand
    this.flying = [];         // thrown and still in the air
    this.placed = [];         // on the sand: { id, x, z, obj, t, state }
    this.buttons = {};
    this.used = 0;            // thrown this beach (for the sims)
    if (typeof document === 'undefined') return;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const bag = document.createElement('div'); bag.id = 'bag';
    for (const h of HELPERS) {
      const b = document.createElement('button');
      b.innerHTML = ICON[h.id];
      b.setAttribute && b.setAttribute('aria-label', h.id);
      b.addEventListener('pointerdown', (e) => { e.preventDefault && e.preventDefault(); e.stopPropagation && e.stopPropagation(); this.press(h.id); });
      bag.appendChild(b);
      this.buttons[h.id] = b;
    }
    document.body.appendChild(bag);
    this.bag = bag;
  }

  get little() { return this.game.mode === 'little'; }
  unlocked(n) { return HELPERS.filter((h) => n >= h.from).map((h) => h.id); }

  // a new beach: an empty sand, a full bag
  reset(n) {
    for (const p of this.placed) this.remove(p);
    for (const f of this.flying) this.group.remove(f.obj.root);
    this.placed = []; this.flying = []; this.armed = null; this.used = 0;
    const have = this.unlocked(n);
    this.kit = {};
    for (const id of have) this.kit[id] = 1;
    for (const h of HELPERS) {
      const b = this.buttons[h.id]; if (!b || !b.classList) continue;
      b.classList.toggle('have', have.includes(h.id));
      b.classList.remove('used', 'armed');
    }
    this.newOnes = have.filter((id) => !this.game.tut.done.has(id));
  }

  // where on the screen a button is (for the coach's spotlight)
  screenOf(id) {
    const b = this.buttons[id];
    if (!b || !b.getBoundingClientRect) return null;
    const r = b.getBoundingClientRect();
    return r.width ? { sx: r.left + r.width / 2, sy: r.top + r.height / 2 } : null;
  }

  press(id) {
    const g = this.game;
    if (!this.kit[id]) return;
    if (g.tut.step && g.tut.step.id === id) g.learned(id);       // the tip was waiting for this tap
    else if (g.paused) return;
    this.armed = this.armed === id ? null : id;
    for (const h of HELPERS) { const b = this.buttons[h.id]; b && b.classList && b.classList.toggle('armed', this.armed === h.id); }
    g.audio.tap();
  }

  // a tap on the sand while a helper is ready: throw it there. Returns true if it was thrown.
  throwAt(x, z) {
    const g = this.game, id = this.armed;
    if (!id || !this.kit[id] || g.paused) return false;
    const kid = g.kid.pos, R = RANGE[g.mode] || 5.5;
    let dx = x - kid.x, dz = z - kid.z, d = Math.hypot(dx, dz);
    if (d > R) { x = kid.x + dx / d * R; z = kid.z + dz / d * R; d = R; }
    // it has to land on sand the kid could stand on: step back toward the kid until it does
    let ok = false;
    for (let k = 0; k <= 10; k++) {
      const f = 1 - k / 10, px = kid.x + (x - kid.x) * f, pz = kid.z + (z - kid.z) * f;
      if (g.grid.free(px, pz) && g.world.heightAt(px, pz) > -0.02) { x = px; z = pz; ok = true; break; }
    }
    if (!ok) return false;
    this.kit[id]--; this.used++;
    this.armed = null;
    const b = this.buttons[id];
    if (b && b.classList) { b.classList.remove('armed'); if (!this.kit[id]) b.classList.add('used'); }
    const obj = id === 'pinwheel' ? pinwheelModel() : id === 'brolly' ? umbrellaModel(1) : chipsModel();
    if (id === 'brolly') { obj.set(0); obj.root.scale.setScalar(0.55); }
    const from = new THREE.Vector3(kid.x, kid.y + 0.9, kid.z);
    obj.root.position.copy(from);
    this.group.add(obj.root);
    const T = 0.35 + Math.min(0.35, d * 0.05);
    this.flying.push({ id, obj, from, x, z, t: 0, T });
    g.kid.heading = Math.atan2(x - kid.x, z - kid.z);
    g.kid.setMood('throw', 0.45);
    g.audio.flap(0.35, 0);
    return true;
  }

  remove(p) {
    this.group.remove(p.obj.root);
    if (p.shadow) this.group.remove(p.shadow);
    if (p.block) { const i = this.game.world.gullBlocks.indexOf(p.block); if (i >= 0) this.game.world.gullBlocks.splice(i, 1); }
    if (p.id === 'chips') for (const gl of this.game.gulls) if (gl.snack === p.lure) gl.endSnack && gl.endSnack();
  }

  land(f) {
    const g = this.game, w = g.world;
    const y = w.groundAt(f.x, f.z);
    const p = { id: f.id, x: f.x, z: f.z, y, obj: f.obj, t: 0, state: 'on' };
    f.obj.root.position.set(f.x, y, f.z);
    f.obj.root.rotation.set(0, Math.random() * Math.PI * 2, 0);
    if (f.id === 'brolly') {
      f.obj.root.scale.setScalar(1); f.obj.root.rotation.y = 0;
      p.v = 0;
      p.block = { x: f.x, z: f.z, r: 1.35, h: 2.7, on: () => p.v > 0.5, soft: () => p.v };
      w.gullBlocks.push(p.block);
    } else if (f.id === 'chips') {
      p.lure = { x: f.x, z: f.z, t: 0, max: CHIPS_T[g.mode] || 3.2, on: () => p.state === 'on' };
      // every gull close by that isn't already off with a prize goes for the chips
      // the nearest few gulls that aren't already off with a prize go for the chips (Big: 3, so the rest still race)
      const near = g.gulls.filter((gl) => !gl.carrying && gl.state !== 'away' && gl.state !== 'cheer' && gl.state !== 'snack' &&
        Math.hypot(gl.pos.x - f.x, gl.pos.z - f.z) < CHIPS_R)
        .sort((a, b) => Math.hypot(a.pos.x - f.x, a.pos.z - f.z) - Math.hypot(b.pos.x - f.x, b.pos.z - f.z))
        .slice(0, CHIPS_MAX[g.mode] || 3);
      near.forEach((gl, n) => gl.goSnack(p.lure, n));
      p.n = near.length; this.lured = (this.lured || 0) + near.length;
    }
    p.shadow = blobShadow(0.25, 0.25); p.shadow.position.set(f.x, y + 0.013, f.z); this.group.add(p.shadow);
    this.placed.push(p);
    g.fx.burst(f.x, y + 0.2, f.z, 6);
    g.audio.tap();
  }

  update(dt, time) {
    const g = this.game;
    for (let i = this.flying.length - 1; i >= 0; i--) {
      const f = this.flying[i];
      f.t += dt;
      const k = Math.min(1, f.t / f.T), y0 = g.world.groundAt(f.x, f.z);
      const o = f.obj.root;
      o.position.set(f.from.x + (f.x - f.from.x) * k, f.from.y + (y0 - f.from.y) * k + Math.sin(k * Math.PI) * 1.3, f.from.z + (f.z - f.from.z) * k);
      o.rotation.x = k * 6;
      if (k >= 1) { this.flying.splice(i, 1); o.rotation.x = 0; this.land(f); }
    }
    for (let i = this.placed.length - 1; i >= 0; i--) {
      const p = this.placed[i];
      p.t += dt;
      if (p.id === 'pinwheel') {
        p.spin = (p.spin || 0.6) + (p.state === 'whirr' ? dt * 30 : 0);
        p.obj.blades.rotation.z -= dt * p.spin;
        if (p.state === 'on') {
          const near = g.gulls.find((gl) => this.scary(gl, p) && Math.hypot(gl.pos.x - p.x, gl.pos.z - p.z) < SCARE_NEAR);
          if (near) {
            p.state = 'whirr'; p.t = 0;
            for (const gl of g.gulls) {
              if (!this.scary(gl, p) || Math.hypot(gl.pos.x - p.x, gl.pos.z - p.z) > SCARE_R) continue;
              if (gl.state === 'block') { gl.state = 'roam'; gl.roamWalkT = 0.5; }
              if (gl.spinOut(gl.pos.x - p.x, gl.pos.z - p.z, 'scare')) { g.delayGull(gl, SCARE_DELAY); this.scared = (this.scared || 0) + 1; }
            }
            g.audio.bonk(0); g.fx.burst(p.x, p.y + 0.8, p.z, 12);
          }
        } else if (p.t > 1.2) {
          // used up: it droops and sinks into the sand
          const k = Math.min(1, (p.t - 1.2) / 0.6);
          p.obj.root.rotation.z = k * 1.2; p.obj.root.position.y = p.y - k * 0.5;
          if (k >= 1) { this.remove(p); this.placed.splice(i, 1); }
        }
      } else if (p.id === 'brolly') {
        const open = p.t < BROLLY_T;
        p.v += ((open ? 1 : 0) - p.v) * Math.min(1, dt * 6);
        p.obj.set(p.v);
        if (!open && p.v < 0.05) {
          const k = Math.min(1, (p.t - BROLLY_T - 0.6) / 0.5);
          if (k > 0) p.obj.root.scale.setScalar(Math.max(0.01, 1 - k));
          if (k >= 1) { this.remove(p); this.placed.splice(i, 1); }
        }
      } else if (p.id === 'chips') {
        if (p.state === 'on' && p.t > p.lure.max + 2.5) p.state = 'gone';
        if (p.state === 'gone') {
          const k = Math.min(1, (p.t - p.lure.max - 2.5) / 0.5);
          p.obj.root.scale.setScalar(Math.max(0.01, 1 - k));
          if (k >= 1) { this.remove(p); this.placed.splice(i, 1); }
        }
      }
    }
  }
  // a gull a pinwheel can frighten: low enough to notice it, and not busy with a prize already
  scary(gl, p) {
    if (gl.spinT > 0 || gl.carrying || gl.state === 'away' || gl.state === 'cheer' || gl.state === 'snack') return false;
    return gl.pos.y - p.y < 2.4;
  }
}
