// The kid: walks the path a tap gives, turns smoothly, swings arms and legs, and steps with a sound that matches the
// ground (sand, or wood on a bridge). Can hold the item up for a little cheer, or wave at the gulls. Steps round
// gulls on the sand instead of walking through them, slips and spins on gull poop, and wipes their eyes when a gull
// gets them.
import * as THREE from 'three';
import { kidModel } from './models.js';

export const KID_SPEED = 2.4;   // world units a second
const wrapA = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class Kid {
  constructor(scene, world, grid, audio) {
    this.world = world; this.grid = grid; this.audio = audio;
    this.m = kidModel();
    this.root = this.m.root;
    // the soft round shadow under the kid stands in for a real one, so the scenery's shadows can be drawn once and kept
    this.root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    scene.add(this.root);
    this.pos = new THREE.Vector3();
    this.heading = Math.PI * 1.25;
    this.speed = 0;
    this.path = [];
    this.goal = null;
    this.phase = 0;
    this.lastStep = 0;
    this.mood = null; this.moodT = 0;   // 'cheer' | 'wave' | 'shrug'
    this.holding = null;                 // the item's root while cheering
    this.slipT = 0;                      // sliding and spinning on poop
    this.avoid = [];                     // gulls on the sand to step round: [{ x, z }]
    this.ground = 'sand';                // what is underfoot: sand, soft, wood, mud or water
  }
  get busy() { return this.slipT > 0 || this.mood === 'wipe'; }

  // slid on a splat: carries on a little the way it was going, spinning round
  slip() {
    if (this.slipT > 0) return;
    this.slipT = 0.85;
    const v = Math.max(this.speed, 1.2) * 1.25;
    this.slideX = Math.sin(this.heading) * v; this.slideZ = Math.cos(this.heading) * v;
    this.mood = null;
  }

  place(x, z) {
    const p = this.grid.nearestFree(x, z) || [x, z];
    this.pos.set(p[0], this.world.groundAt(p[0], p[1]), p[1]);
    this.path = []; this.goal = null; this.speed = 0;
    this.heading = Math.atan2(-1, -1);   // facing up the beach, toward the gulls
    this.mood = null;
    this.sync();
  }

  // walk to (x, z); returns false if there is no way there
  walkTo(x, z) {
    const p = this.grid.path(this.pos.x, this.pos.z, x, z);
    if (!p || !p.length) return false;
    this.path = p;
    this.goal = p[p.length - 1];
    return true;
  }
  stop() { this.path = []; this.goal = null; }
  get moving() { return this.path.length > 0; }

  // how far there is still to walk
  remaining() {
    if (!this.path.length) return 0;
    return this.grid.length(this.pos.x, this.pos.z, this.path);
  }

  // re-plan after a bridge or gate changes (the old path may now cross water)
  replan() { if (this.goal) { const g = this.goal; if (!this.walkTo(g[0], g[1])) this.stop(); } }

  setMood(m, t = 1.6) { this.mood = m; this.moodT = t; }

  update(dt, time) {
    if (this.slipT > 0) return this.slipping(dt, time);
    // follow the path
    let want = 0;
    let ax = 0, az = 0;                  // a nudge sideways round a gull on the sand
    if (this.path.length && !this.mood) {
      const p = this.path[0];
      const dx = p[0] - this.pos.x, dz = p[1] - this.pos.z, d = Math.hypot(dx, dz);
      for (const o of this.avoid) {
        const ox = o.x - this.pos.x, oz = o.z - this.pos.z, od = Math.hypot(ox, oz);
        if (od > 0.85 || od < 1e-3) continue;
        const ahead = (ox * dx + oz * dz) / Math.max(d, 1e-3);
        if (ahead < -0.15) continue;
        // step to the side the gull is not on, harder the closer it is
        const side = Math.sign(ox * dz - oz * dx) || 1;
        const k = (0.85 - od) / 0.85 * 1.6;
        ax += (dz / Math.max(d, 1e-3)) * side * k - ox / od * k * 0.6;
        az += (-dx / Math.max(d, 1e-3)) * side * k - oz / od * k * 0.6;
      }
      if (d < (ax || az ? 0.22 : 0.06)) { this.path.shift(); if (!this.path.length) this.goal = null; }
      else {
        // mud and water slow the kid down, a boardwalk speeds them up
        want = KID_SPEED * this.world.speedAt(this.pos.x, this.pos.z) * Math.min(1, 0.35 + d * 1.2 + (this.path.length > 1 ? 1 : 0));
        const target = Math.atan2(dx, dz);
        let da = target - this.heading;
        while (da > Math.PI) da -= Math.PI * 2;
        while (da < -Math.PI) da += Math.PI * 2;
        this.heading += da * Math.min(1, dt * 12);
        // slow down for sharp turns, so the walk looks careful rather than skating
        want *= 1 - Math.min(0.7, Math.abs(da) / Math.PI);
      }
    }
    this.speed += (want - this.speed) * Math.min(1, dt * 10);
    if (this.speed > 0.01 && this.path.length) {
      const p = this.path[0];
      let dx = p[0] - this.pos.x, dz = p[1] - this.pos.z, d = Math.hypot(dx, dz);
      if (ax || az) { dx = dx / d + ax; dz = dz / d + az; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; d = Math.max(d, 0.3); }
      else { dx /= d; dz /= d; }
      const step = Math.min(d, this.speed * dt);
      const nx = this.pos.x + dx * step, nz = this.pos.z + dz * step;
      if (ax || az) this.heading += wrapA(Math.atan2(dx, dz) - this.heading) * Math.min(1, dt * 8);
      // never step into water or a rock, even if the world changed under the path
      const g = this.grid;
      if (g.free(nx, nz) || !g.free(this.pos.x, this.pos.z)) { this.pos.x = nx; this.pos.z = nz; this.blocked = 0; }
      else if (g.free(nx, this.pos.z)) this.pos.x = nx;          // slide along the edge
      else if (g.free(this.pos.x, nz)) this.pos.z = nz;
      else if (++this.blocked > 3) { this.blocked = 0; this.stop(); }
      else this.replan();
    } else if (!this.path.length) this.speed *= 0.8;
    const gy = this.world.groundAt(this.pos.x, this.pos.z);
    this.pos.y += (gy - this.pos.y) * Math.min(1, dt * 14);

    // walk cycle
    const s = Math.min(1, this.speed / KID_SPEED);
    const slow = this.ground === 'mud' || this.ground === 'water';
    this.phase += dt * (4 + 7 * s) * (s > 0.05 ? 1 : 0);
    // in mud or water the steps are big and slow, knees up (the speed is low, so the swing is scaled back up)
    const sw = Math.sin(this.phase * 1.5) * 0.65 * (slow && s > 0.05 ? Math.min(1, s * 2.2) : s);
    const m = this.m;
    let air = false;
    m.legs[0].rotation.x = sw; m.legs[1].rotation.x = -sw;
    // the knee bends as a leg swings back and lifts through; the elbows stay a little bent while walking
    const kb = slow && s > 0.05 ? 0.75 : 0.45;
    m.knees[0].rotation.x = (Math.max(0, sw) * 1.1 + 0.08) * kb * 2 * Math.min(1, s * 2);
    m.knees[1].rotation.x = (Math.max(0, -sw) * 1.1 + 0.08) * kb * 2 * Math.min(1, s * 2);
    m.elbows[0].rotation.x = m.elbows[1].rotation.x = -0.15 - 0.45 * s;
    m.arms[0].rotation.x = -sw * 0.8; m.arms[1].rotation.x = sw * 0.8;
    m.arms[0].rotation.z = -0.35; m.arms[1].rotation.z = 0.35;
    m.body.position.y = Math.abs(Math.cos(this.phase * 1.5)) * 0.05 * s;
    m.body.rotation.z = Math.sin(this.phase * 1.5) * 0.05 * s;
    m.head.rotation.y = 0; m.head.rotation.x = 0;
    // a footstep on each swing
    const stepIdx = Math.floor(this.phase * 1.5 / Math.PI);
    if (s > 0.25 && stepIdx !== this.lastStep) {
      this.lastStep = stepIdx;
      this.ground = this.world.groundKind(this.pos.x, this.pos.z);
      this.audio.step(this.ground);
    }

    // idle: a little breathing sway and a look around
    if (s < 0.05 && !this.mood) {
      m.body.position.y = Math.sin(time * 2.2) * 0.008;
      m.head.rotation.y = Math.sin(time * 0.7) * 0.25;
    }

    if (this.mood) {
      this.moodT -= dt;
      const t = time * 9;
      if (this.mood === 'cheer') {
        // hops on the spot holding the item high
        // hops on the spot holding the item high: the whole kid leaves the sand, knees tucking at the top
        const hop = Math.abs(Math.sin(t * 0.7));
        m.body.position.y = hop * 0.16; air = true;
        m.arms[0].rotation.z = -2.7; m.arms[1].rotation.z = 2.7;
        m.arms[0].rotation.x = m.arms[1].rotation.x = 0;
        m.elbows[0].rotation.x = m.elbows[1].rotation.x = -0.1;
        m.legs[0].rotation.x = m.legs[1].rotation.x = -0.35 * hop;
        m.knees[0].rotation.x = m.knees[1].rotation.x = 0.75 * hop;
        if (this.holding) this.holding.position.set(this.pos.x, this.pos.y + 1.25 + m.body.position.y, this.pos.z);
      } else if (this.mood === 'wave') {
        // waves bye-bye at the gull flying off with it: no tears, just a wave
        m.arms[1].rotation.z = 2.4 + Math.sin(t) * 0.45;
        m.elbows[1].rotation.x = -0.3 + Math.sin(t) * 0.25;
        m.head.rotation.x = -0.25;
      } else if (this.mood === 'shrug') {
        const k = Math.sin(Math.min(1, (1.6 - this.moodT) * 2) * Math.PI);
        m.arms[0].rotation.z = -0.35 - k * 0.9; m.arms[1].rotation.z = 0.35 + k * 0.9;
        m.body.position.y = -k * 0.03;
        m.head.rotation.z = k * 0.15;
      } else if (this.mood === 'wipe') {
        // both hands rubbing the eyes, head shaking
        m.arms[0].rotation.x = m.arms[1].rotation.x = -1.5 + Math.sin(t * 1.3) * 0.2;
        m.elbows[0].rotation.x = m.elbows[1].rotation.x = -1.2 + Math.sin(t * 1.3) * 0.2;
        m.arms[0].rotation.z = -0.5; m.arms[1].rotation.z = 0.5;
        m.head.rotation.y = Math.sin(t * 0.9) * 0.35;
        m.legs[0].rotation.x = m.legs[1].rotation.x = 0;
        m.knees[0].rotation.x = m.knees[1].rotation.x = 0;
      } else if (this.mood === 'throw') {
        // an overarm throw with the right arm
        const k = 1 - Math.max(0, this.moodT) / 0.45;
        m.arms[1].rotation.x = -2.8 + k * 3.2; m.arms[1].rotation.z = 0.3;
        m.elbows[1].rotation.x = -0.9 * (1 - k);
      } else if (this.mood === 'dance') {
        const hop = Math.abs(Math.sin(t * 0.6));
        m.body.rotation.z = Math.sin(t * 0.6) * 0.22;
        m.body.position.y = hop * 0.12; air = true;
        m.knees[0].rotation.x = m.knees[1].rotation.x = 0.5 * hop;
        m.legs[0].rotation.x = m.legs[1].rotation.x = -0.25 * hop;
        m.arms[0].rotation.z = -1.6 - Math.sin(t * 0.6) * 0.8; m.arms[1].rotation.z = 1.6 - Math.sin(t * 0.6) * 0.8;
        this.heading += dt * 3;
      }
      if (this.moodT <= 0) { this.mood = null; m.head.rotation.z = 0; m.body.rotation.z = 0; }
    }
    this.plant(air);
    this.sync();
    return true;
  }

  // spinning on a splat: slides on, slowing, arms out, then picks the walk back up
  slipping(dt, time) {
    this.slipT -= dt;
    const k = Math.max(0, this.slipT / 0.85);
    const nx = this.pos.x + this.slideX * k * dt, nz = this.pos.z + this.slideZ * k * dt;
    const g = this.grid;
    if (g.free(nx, nz)) { this.pos.x = nx; this.pos.z = nz; }
    this.heading += dt * 13 * k + dt * 2;
    this.speed = 0;
    const gy = this.world.groundAt(this.pos.x, this.pos.z);
    this.pos.y += (gy - this.pos.y) * Math.min(1, dt * 14);
    const m = this.m;
    m.arms[0].rotation.z = -1.5; m.arms[1].rotation.z = 1.5;
    m.arms[0].rotation.x = m.arms[1].rotation.x = 0;
    m.legs[0].rotation.x = 0.4; m.legs[1].rotation.x = -0.4;
    m.body.rotation.z = Math.sin(time * 20) * 0.18 * k;
    m.body.position.y = 0;
    m.knees[0].rotation.x = 0.3; m.knees[1].rotation.x = 0.1;
    m.elbows[0].rotation.x = m.elbows[1].rotation.x = -0.2;
    if (this.slipT <= 0) { this.slipT = 0; m.body.rotation.z = 0; this.replan(); }
    this.plant(false);
    this.sync();
    return true;
  }

  // The legs hang off the body. Walking, breathing and shrugging bob the body, so the hips move the other way to
  // keep the feet on the sand (the hip ball sits inside the tummy, so this never opens a gap); on a hop the legs ride
  // along and the whole kid leaves the ground.
  plant(air) {
    const m = this.m, y = air ? 0.28 : 0.28 - m.body.position.y;
    m.legs[0].position.y = m.legs[1].position.y = y;
  }

  sync() {
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.heading;
  }
}
