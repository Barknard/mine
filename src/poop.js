// Gull poop: silly, quick and always fair. A gull about to let one go gives a little tail wiggle and a chirp first,
// then the drop falls with a whistle while its shadow grows on the sand where it will land, so a child who is
// watching can step out of the way. Three things can happen:
//   - it lands on the sand: a splat that stays a while. Walk through it and you slip and spin (so do walking gulls).
//   - it lands on the kid: a big splat on the screen for a moment while the kid wipes their eyes.
//   - it lands on an open umbrella (or a palm, or the lifeguard chair): nothing, it just plips off the top.
import * as THREE from 'three';
import { built, sph, blobShadow } from './models.js';

const G = 9;            // how fast drops fall
const LIFE = 16;        // seconds a splat stays on the sand
const MAX_SPLATS = 9;
const EYE_COOL = 25;     // at most one splat in the eyes this often (was 14: a slow Big player still got one every ~20s): the rest bounce off the hat

const CSS = `
#eyes{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#eyes.on{opacity:1;transition:opacity .08s}
#eyes.wipe{opacity:0;transition:opacity .7s ease-in;}
#eyes svg{position:absolute;filter:drop-shadow(0 3px 0 rgba(42,33,24,.35))}
#eyes.on svg{animation:eyes-in .18s ease-out}
#eyes.wipe svg{transform:translateY(14vmin) scaleY(1.25);transition:transform .7s ease-in}
@keyframes eyes-in{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
`;

// a splat shape: a white blob with drips and a darker swirl, drawn once into a texture
function splatTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  if (!g || !g.beginPath) return null;
  g.translate(64, 64);
  const blob = (r, n, wob, seed) => {
    g.beginPath();
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2;
      const rr = r * (1 + wob * Math.sin(a * 5 + seed) * Math.cos(a * 3 - seed));
      k ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    g.closePath();
  };
  g.lineWidth = 5; g.strokeStyle = '#2a2118'; g.fillStyle = '#fbfaf4';
  blob(40, 60, 0.18, 1.3); g.fill(); g.stroke();
  for (const [x, y, r] of [[44, -10, 9], [-38, 26, 7], [12, 46, 8], [-30, -38, 6]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.stroke(); }
  g.fillStyle = '#d8dccf'; blob(20, 40, 0.25, 4.1); g.fill();
  g.fillStyle = '#8a8f7a'; g.beginPath(); g.arc(4, -2, 6, 0, Math.PI * 2); g.fill();
  return new THREE.CanvasTexture(c);
}

// the screen splat when it hits the kid
const EYE_BLOB = (seed) => {
  const pts = [];
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2, r = 40 * (1 + 0.2 * Math.sin(a * 5 + seed) * Math.cos(a * 3 - seed));
    pts.push(`${(50 + Math.cos(a) * r).toFixed(1)},${(50 + Math.sin(a) * r).toFixed(1)}`);
  }
  return `<svg viewBox="0 0 100 100"><polygon points="${pts.join(' ')}" fill="#fbfaf4" fill-opacity=".94" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${(44 + seed * 3) % 60 + 20}" cy="56" r="9" fill="#d8dccf"/><circle cx="58" cy="40" r="4" fill="#8a8f7a"/></svg>`;
};

export class Poop {
  constructor(scene, world, audio, fx) {
    this.scene = scene; this.world = world; this.audio = audio; this.fx = fx;
    this.drops = [];
    this.splats = [];
    this.tex = splatTexture();
    this.splatGeo = new THREE.PlaneGeometry(0.62, 0.62).rotateX(-Math.PI / 2);
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    this.eyes = document.createElement('div'); this.eyes.id = 'eyes'; document.body.appendChild(this.eyes);
    this.eyesT = 0;
    this.onSplat = null;     // the game listens for the first splat (for the how-to)
  }

  clear() {
    for (const d of this.drops) { this.scene.remove(d.m); this.scene.remove(d.sh); d.sh.material.dispose(); }
    for (const s of this.splats) { this.scene.remove(s.m); s.m.material.dispose(); }
    this.drops = []; this.splats = [];
  }

  // seconds a drop from this height takes to reach the sand
  static fallTime(h) { return Math.sqrt(2 * Math.max(0.2, h) / G); }

  // let one go from (x, y, z), drifting with (vx, vz)
  drop(x, y, z, vx, vz, pan = 0) {
    const ground = Math.max(this.world.heightAt(x, z), 0);
    const t = Poop.fallTime(y - ground);
    const lx = x + vx * t, lz = z + vz * t;
    // one drop is built the first time and copied after that (the copies share its shape)
    if (!this.dropProto) this.dropProto = built((pb, mm) => { pb.add(sph(0.09, 1, 1.25, 1), mm.white, 0, 0, 0); pb.add(sph(0.035), mm.rockDark, 0.03, 0.04, 0.06, 0, 0, 0, false); }, 0.012);
    const m = this.dropProto.clone();
    m.position.set(x, y, z);
    this.scene.add(m);
    const sh = blobShadow(0.26, 0);
    sh.position.set(lx, Math.max(this.world.heightAt(lx, lz), 0) + 0.02, lz);
    this.scene.add(sh);
    this.drops.push({ m, sh, x, y, z, vx, vz, vy: 0, t: 0, T: t, lx, lz });
    this.audio.poopWhistle(t, pan);
  }

  // is there a splat under (x, z)? returns it
  splatAt(x, z, r) {
    for (const s of this.splats) if (s.t > 0.15 && Math.hypot(s.x - x, s.z - z) < r) return s;
    return null;
  }
  // someone slid through it: it smears and goes
  smear(s) {
    s.gone = true; s.life = Math.min(s.life, s.t + 0.35);
    this.fx.burst(s.x, s.y + 0.05, s.z, 6, 0xfbfaf4);
  }

  // the kid got one in the eyes
  eyesHit() {
    this.eyes.innerHTML = '';
    const n = 3 + Math.floor(Math.random() * 2);
    for (let k = 0; k < n; k++) {
      const s = 22 + Math.random() * 14;
      const x = 12 + Math.random() * 64, y = 10 + Math.random() * 56;
      const d = document.createElement('div');
      d.innerHTML = EYE_BLOB(k * 2.3 + Math.random() * 3);
      const svg = d.firstElementChild;
      if (!svg) continue;
      svg.style.cssText = `left:${x}vw;top:${y}vh;width:${s}vmin;height:${s}vmin;transform:rotate(${(Math.random() * 60 - 30).toFixed(0)}deg)`;
      this.eyes.appendChild(svg);
    }
    this.eyes.classList.remove('wipe');
    this.eyes.classList.add('on');
    this.eyesT = 1.9;
  }

  // returns what happened this frame: [{ kind: 'kid' | 'splat' | 'shield' | 'sea', x, z }]
  update(dt, kid) {
    this.eyeCool = Math.max(0, (this.eyeCool || 0) - dt);
    const ev = [];
    const w = this.world;
    for (let i = this.drops.length - 1; i >= 0; i--) {
      const d = this.drops[i];
      d.t += dt;
      d.vy -= G * dt;
      d.x += d.vx * dt; d.z += d.vz * dt; d.y += d.vy * dt;
      d.m.position.set(d.x, d.y, d.z);
      d.m.rotation.x += dt * 4;
      const k = Math.min(1, d.t / d.T);
      d.sh.material.opacity = 0.12 + 0.3 * k;
      d.sh.scale.setScalar(0.5 + 0.7 * k);
      let done = null;
      // caught by something tall that is open overhead (an umbrella, a palm, the lifeguard chair)
      for (const b of w.gullBlocks) if (b.on() && Math.hypot(d.x - b.x, d.z - b.z) < b.r && d.y < (b.h || 2.2) + 0.1 && d.y > (b.h || 2.2) - 0.5) { done = 'shield'; break; }
      // on the kid (head height)
      if (!done && kid && d.y < kid.pos.y + 1.05 && d.y > kid.pos.y + 0.4 && Math.hypot(d.x - kid.pos.x, d.z - kid.pos.z) < 0.42) { done = this.eyeCool > 0 ? 'shield' : 'kid'; if (done === 'kid') this.eyeCool = EYE_COOL; }
      const ground = w.heightAt(d.x, d.z);
      if (!done && d.y <= Math.max(ground, 0) + 0.03) done = ground > 0.02 ? 'splat' : 'sea';
      if (!done) continue;
      this.scene.remove(d.m); this.scene.remove(d.sh); d.sh.material.dispose();
      this.drops.splice(i, 1);
      if (done === 'splat') {
        const y = ground + 0.012 + this.splats.length * 0.0005;
        const m = new THREE.Mesh(this.splatGeo, new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthWrite: false, opacity: 1 }));
        m.position.set(d.x, y, d.z); m.rotation.y = Math.random() * Math.PI * 2; m.scale.setScalar(0.2);
        m.renderOrder = 2;
        this.scene.add(m);
        this.splats.push({ m, x: d.x, y, z: d.z, t: 0, life: LIFE });
        if (this.splats.length > MAX_SPLATS) this.splats[0].life = Math.min(this.splats[0].life, this.splats[0].t + 0.5);
        this.audio.splat(0);
      } else if (done === 'shield') {
        this.fx.burst(d.x, d.y, d.z, 5, 0xfbfaf4);
        this.audio.plip();
      } else if (done === 'sea') {
        this.fx.ring(d.x, 0.02, d.z);
      } else if (done === 'kid') {
        this.eyesHit();
        this.audio.splat(0, 1.4);
      }
      ev.push({ kind: done, x: d.x, z: d.z });
    }
    for (let i = this.splats.length - 1; i >= 0; i--) {
      const s = this.splats[i];
      s.t += dt;
      const pop = Math.min(1, s.t / 0.12);
      s.m.scale.set(pop * (s.gone ? 1.35 : 1), 1, pop * (s.gone ? 0.8 : 1));
      s.m.material.opacity = Math.max(0, Math.min(1, (s.life - s.t) / 1.5));
      if (s.t >= s.life) { this.scene.remove(s.m); s.m.material.dispose(); this.splats.splice(i, 1); }
    }
    if (this.eyesT > 0) {
      this.eyesT -= dt;
      if (this.eyesT < 0.8 && !this.eyes.classList.contains('wipe')) { this.eyes.classList.add('wipe'); }
      if (this.eyesT <= 0) { this.eyes.classList.remove('on', 'wipe'); this.eyes.innerHTML = ''; }
    }
    return ev;
  }
}
