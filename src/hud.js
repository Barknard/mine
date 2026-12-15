// What is on screen besides the beach: the score at the top (no words, the twins can't read yet), the level number
// in a round badge beside it (it pops up when a new level starts), a soft fade between beaches, and a few little effects in the world (the ring where the item pops up and
// the confetti when someone catches it).
import * as THREE from 'three';

const STAR = `<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>`;
const KID = `<svg viewBox="0 0 40 40"><ellipse cx="20" cy="14" rx="17" ry="5" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><path d="M10 14 q10 -14 20 0" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><circle cx="20" cy="24" r="11" fill="#f1c19a" stroke="#2a2118" stroke-width="2.5"/><circle cx="16" cy="23" r="1.8" fill="#2a2118"/><circle cx="24" cy="23" r="1.8" fill="#2a2118"/><path d="M16 28 q4 3 8 0" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>`;
const GULL = `<svg viewBox="0 0 40 40"><circle cx="19" cy="21" r="12" fill="#fbfaf4" stroke="#2a2118" stroke-width="2.5"/><path d="M28 20 l10 2 -10 5z" fill="#ffc21a" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="17" r="2" fill="#2a2118"/><path d="M19 13 l6 2" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>`;

const CSS = `
#hud{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:14px;
  background:rgba(255,248,236,.85);border:3px solid #2a2118;border-radius:22px;box-shadow:0 4px 0 #2a2118;padding:6px 14px;pointer-events:none}
#hud .side{display:flex;align-items:center;gap:6px}
#hud .face{width:38px;height:38px}
#hud .slot{width:32px;height:32px;border-radius:50%;border:3px dashed #b9a688;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:transform .25s}
#hud .slot svg{width:30px;height:30px;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.7,.5,1)}
#hud .slot.on{border-color:transparent}
#hud .slot.on svg{transform:scale(1)}
#hud .slot.gull.on{background:#ffe2d6;border:3px solid #e94b3c}
#hud .slot.gull svg{width:26px;height:26px}
#hud .mid{width:3px;height:34px;background:#2a2118;border-radius:2px;opacity:.25}
#hud .lvl{position:relative;width:40px;height:40px;border-radius:50%;background:#ffd23f;border:3px solid #2a2118;box-sizing:border-box;display:flex;
  align-items:center;justify-content:center;font:900 20px/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;color:#2a2118;
  margin-right:-4px}
#hud .lvl.wide{font-size:16px}#hud .lvl.wider{font-size:13px}
#hud .lvl.pop{animation:lv-pop .7s cubic-bezier(.3,1.7,.5,1)}
@keyframes lv-pop{0%{transform:scale(.4) rotate(-20deg)}60%{transform:scale(1.35) rotate(6deg)}100%{transform:scale(1)}}
#fade{position:fixed;inset:0;z-index:8;background:#fff3d6;opacity:0;pointer-events:none;transition:opacity .55s ease}
#fade.on{opacity:1}
@media (max-height:500px){#hud{padding:4px 10px;gap:9px;border-radius:18px}#hud .face{width:30px;height:30px}#hud .slot{width:26px;height:26px}
  #hud .slot svg{width:24px;height:24px}#hud .slot.gull svg{width:20px;height:20px}#hud .mid{height:26px}#hud .lvl{width:32px;height:32px;font-size:16px}}
`;

export class Hud {
  constructor() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const el = document.createElement('div'); el.id = 'hud';
    el.innerHTML = `<div class="lvl" aria-label="Level 1">1</div><div class="side"><div class="face">${KID}</div>${('<div class="slot kid">' + STAR + '</div>').repeat(3)}</div>
      <div class="mid"></div>
      <div class="side">${('<div class="slot gull">' + GULL + '</div>').repeat(3)}<div class="face">${GULL}</div></div>`;
    document.body.appendChild(el);
    this.kidSlots = [...el.querySelectorAll('.slot.kid')];
    this.gullSlots = [...el.querySelectorAll('.slot.gull')];
    this.lvl = el.querySelector('.lvl'); this.lvlN = 1;
    this.fadeEl = document.createElement('div'); this.fadeEl.id = 'fade'; document.body.appendChild(this.fadeEl);
  }
  score(kid, gulls) {
    this.kidSlots.forEach((s, i) => s.classList.toggle('on', i < kid));
    this.gullSlots.forEach((s, i) => s.classList.toggle('on', i < gulls));
  }
  // the level number (from 1); it pops when it goes up
  level(n) {
    const up = n > this.lvlN;
    this.lvlN = n;
    if (!this.lvl) return;
    this.lvl.textContent = String(n);
    this.lvl.setAttribute('aria-label', 'Level ' + n);
    this.lvl.classList.toggle('wide', n >= 10 && n < 100); this.lvl.classList.toggle('wider', n >= 100);
    if (up) { this.lvl.classList.remove('pop'); void this.lvl.offsetWidth; this.lvl.classList.add('pop'); }
  }
  // fade out, do the swap, fade back in
  fade(fn) {
    this.fadeEl.classList.add('on');
    setTimeout(() => { fn(); setTimeout(() => this.fadeEl.classList.remove('on'), 120); }, 600);
  }
}

// little effects in the world
export class Fx {
  constructor(scene) {
    this.scene = scene;
    this.rings = [];
    this.parts = [];
    const N = 300;
    this.N = N;
    this.geo = new THREE.BufferGeometry();
    this.p = new Float32Array(N * 3); this.c = new Float32Array(N * 3);
    this.v = new Float32Array(N * 3); this.life = new Float32Array(N);
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.c, 3));
    this.points = new THREE.Points(this.geo, new THREE.PointsMaterial({ size: 9, sizeAttenuation: false, vertexColors: true, transparent: true, depthWrite: false }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
    scene.add(this.points);
    this.next = 0;
    for (let i = 0; i < N; i++) this.p[i * 3 + 1] = -99;
    this.colors = [0xffd23f, 0xff6f61, 0x5fb8f0, 0x7fd18f, 0xb69cf0, 0xff8a3d].map((h) => new THREE.Color(h));
  }
  setSize(px) { this.points.material.size = px; }
  ring(x, y, z) {
    if (!this.ringGeo) this.ringGeo = new THREE.RingGeometry(0.3, 0.42, 40).rotateX(-Math.PI / 2);
    const m = new THREE.Mesh(this.ringGeo,
      new THREE.MeshBasicMaterial({ color: 0xfffbe8, transparent: true, opacity: 0.9, depthWrite: false }));
    m.position.set(x, y, z); m.renderOrder = 3;
    this.scene.add(m);
    this.rings.push({ m, t: 0 });
  }
  burst(x, y, z, n, color = null) {
    for (let k = 0; k < n; k++) {
      const i = this.next++ % this.N, a = Math.random() * Math.PI * 2, s = 1.2 + Math.random() * 2.2;
      this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z;
      this.v[i * 3] = Math.cos(a) * s * 0.6; this.v[i * 3 + 1] = 2.5 + Math.random() * 2.5; this.v[i * 3 + 2] = Math.sin(a) * s * 0.6;
      const c = color !== null ? (this._c || (this._c = new THREE.Color())).set(color) : this.colors[k % this.colors.length];
      this.c[i * 3] = c.r; this.c[i * 3 + 1] = c.g; this.c[i * 3 + 2] = c.b;
      this.life[i] = 1.1 + Math.random() * 0.6;
    }
  }
  // a small puff of sand from a footstep or a gull landing: a few grains that hop up a little and fall straight back
  dust(x, y, z, n, color) {
    const c = (this._d || (this._d = new THREE.Color())).set(color);
    for (let k = 0; k < n; k++) {
      const i = this.next++ % this.N, a = Math.random() * Math.PI * 2, s = 0.3 + Math.random() * 0.5;
      this.p[i * 3] = x; this.p[i * 3 + 1] = y; this.p[i * 3 + 2] = z;
      this.v[i * 3] = Math.cos(a) * s; this.v[i * 3 + 1] = 0.9 + Math.random() * 0.7; this.v[i * 3 + 2] = Math.sin(a) * s;
      this.c[i * 3] = c.r; this.c[i * 3 + 1] = c.g; this.c[i * 3 + 2] = c.b;
      this.life[i] = 0.28 + Math.random() * 0.12;
    }
  }
  update(dt) {
    for (let k = this.rings.length - 1; k >= 0; k--) {
      const r = this.rings[k]; r.t += dt;
      const s = 1 + r.t * 5;
      r.m.scale.set(s, 1, s); r.m.material.opacity = Math.max(0, 0.9 - r.t * 1.3);
      if (r.t > 0.7) { this.scene.remove(r.m); r.m.material.dispose(); this.rings.splice(k, 1); }
    }
    let any = false;
    for (let i = 0; i < this.N; i++) {
      if (this.life[i] <= 0) continue;
      any = true;
      this.life[i] -= dt;
      this.v[i * 3 + 1] -= 7 * dt;
      this.p[i * 3] += this.v[i * 3] * dt; this.p[i * 3 + 1] += this.v[i * 3 + 1] * dt; this.p[i * 3 + 2] += this.v[i * 3 + 2] * dt;
      if (this.life[i] <= 0) this.p[i * 3 + 1] = -99;
    }
    if (any || this.wasAny) { this.geo.attributes.position.needsUpdate = true; this.geo.attributes.color.needsUpdate = true; }
    this.wasAny = any;
  }
}
