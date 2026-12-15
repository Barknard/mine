// The gulls. Each one circles over the sea while it waits, spots the item, shouts "MINE!" and flies for it: steering in
// smooth curves, banking into turns, flying round tall things (open umbrellas, palms, the lifeguard chair), keeping a
// little apart from the other gulls, drifting with the wind, then swooping down to grab. Between items the gulls never
// go back to a set place: they roam, gliding round the whole beach from every side, landing here and there to waddle
// about and peck at the sand, and taking off again (or when the kid comes too close). Some rounds a gull lands on
// the sand instead and waddles the rest of the way, and then it has to walk round rocks, castles, water and the fence
// just like the kid. A gull that loses just goes back to roaming; a gull that wins flaps off out over the sea with the item first.
//
// Nobody walks or flies through anybody: walking gulls step round the kid and each other, flying gulls keep apart, and
// when two do touch anyway (two gulls diving for the same item, the kid walking into a gull, a gull slipping on poop,
// a tap that shoos it) the gull spins out in a flurry of feathers and loses a moment.
// On the later beaches a gull may drop poop (with a wiggle and a chirp first), sometimes aimed at the kid, and one may
// land right in the kid's way and shuffle about flapping to block the path ('block').
// From Castles on, some flying gulls dive for it ('plan.dive'): they come in high, hang in the air for a moment with
// their wings up and a rising whistle (the warning), then fold their wings and drop on the item like a stone. An open
// umbrella over the line bounces a diver off, and a kid standing on the item makes it pull out of the dive.
import * as THREE from 'three';
import { gullModel } from './models.js';
import { flockOf } from './flock.js';

const CRUISE_Y = 2.2;     // flying height in a chase: under the umbrellas and palms, so they really are in the way
const ROAM_Y = 3.1;       // lazy roaming height, above everything
const ROAM_WALK = 0.85;   // strolling speed when nobody is in a hurry
const DIVE_Y = 3.6;       // a diver comes in this high
// each gull keeps its own height in a chase (never higher than the umbrellas, so they stay in the way), and its own
// height when circling up high, so a flock does not fly into itself
const LANES = [0, -0.36, -0.72];
const CIRCLE_Y = [3.1, 2.7, 3.5, 2.35, 3.9, 4.3];
const DIVE_R = 2.6;       // and starts its dive about this far out (across the sand)
const CANOPY_R = 1.25;    // an open umbrella's canopy, out to its rim (see offCanopies)
const DIVE_SPEED = 6.2;   // how fast it drops, flat out
const DIVE_EYE = 0.5;     // the warning: how long it hangs in the air, wings up, before it drops

const CSS = `
.bubble{position:fixed;left:0;top:0;z-index:4;pointer-events:none;transform-origin:50% 100%;
  font:900 clamp(18px,3.4vmin,34px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;
  color:#2a2118;background:#fff;border:3px solid #2a2118;border-radius:16px;padding:.28em .5em .22em;white-space:nowrap;
  box-shadow:0 4px 0 #2a2118;opacity:0;transition:opacity .15s}
.bubble.on{opacity:1}
.bubble::after{content:"";position:absolute;left:50%;bottom:-13px;margin-left:-8px;border:9px solid transparent;border-top:11px solid #2a2118;border-bottom:0}
.bubble::before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:7px solid transparent;border-top:8px solid #fff;border-bottom:0;z-index:1}
`;
let cssDone = false;

const wrap = (a) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; };

export class Gull {
  constructor(scene, i, perch, audio, grid) {
    this.i = i;
    this.audio = audio;
    this.grid = grid;
    this.m = gullModel(true);            // the skeleton only: the flock draws all the gulls at once
    this.root = this.m.root;
    this.flock = flockOf(scene);
    this.flock.add(this.m);
    this.root.scale.setScalar(1.15);
    scene.add(this.root);
    this.shadow = this.m.shadow;
    scene.add(this.shadow);
    this.perch = perch;
    this.voice = [1.0, 1.12, 0.9][i % 3];
    this.pos = new THREE.Vector3(perch.x, ROAM_Y, perch.z);
    this.heading = Math.atan2(-perch.x, -perch.z);
    this.speed = 1.6;
    this.vy = 0;
    this.turn = 0;
    this.state = 'roam';       // roam | chase | away | cheer | block
    this.spinT = 0;            // spinning out after a bump
    this.windT = 0;            // the little wiggle before it drops one
    this.vx = 0; this.vz = 0;  // how it is moving across the sand, for where a drop lands
    this.bomb = false;         // on a poop run over the kid
    this.wp = null;            // where it is roaming to: { x, z, y, land }
    this.roamWalkT = 0;        // how much longer it fancies strolling before it takes off
    this.idleT = 0;            // standing still, pecking
    this.t = 0;
    this.flapPhase = Math.random() * 6;
    this.flapAmp = 0.3;
    this.squawkT = 0;
    this.circleA = i * 2.1;
    this.carrying = null;
    this.hoverT = 0;
    this.plan = null;          // { walk, land: [x, z], path, walkLen, walkSpeed } worked out by the game for each round
    this.walking = false;      // on its feet on the sand
    this.flyScale = 1; this.walkScale = 1;   // the how-to slows one gull down a little
    this.fold = 0;             // 0 wings out, 1 wings folded (walking)
    this.waddle = 0;
    this.landedNow = false;    // true for one frame when a walker starts coming in to land
    this.landSeen = false;
    // speech bubble
    if (!cssDone) { cssDone = true; const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); }
    this.bubble = document.createElement('div');
    this.bubble.className = 'bubble';
    this.bubble.textContent = 'MINE!';
    document.body.appendChild(this.bubble);
    this.bubbleT = 0;
  }

  dispose(scene) {
    scene.remove(this.root); scene.remove(this.shadow); this.shadow.material.dispose(); this.flock.remove(this.m);
    this.bubble.remove();
  }

  // the moment it spots the item. A gull already on its feet with a walking plan just sets off from where it stands;
  // anything else takes off.
  spot(item) {
    this.state = 'chase';
    this.t = 0;
    this.stoop = null;
    const p = this.plan;
    let walkOn = false;
    if (p && p.walk && p.fromGround && this.walking && item) {
      const path = this.grid.path(this.pos.x, this.pos.z, item.pos.x, item.pos.z);
      const end = path && path[path.length - 1];
      if (end && Math.hypot(end[0] - item.pos.x, end[1] - item.pos.z) < 0.3) { this.path = path; walkOn = true; }
    }
    if (!walkOn) { if (p) p.fromGround = false; this.takeOff(); if (p && p.walk && !p.land) p.walk = false; }
    this.say('MINE!');
  }
  say(text) {
    this.bubble.textContent = text;
    this.bubbleT = 1.15;
    this.squawkT = 0.55;
    this.audio.mine(this.voice, this.pan || 0, this.i);
  }

  // the round is over for this gull: back to roaming from wherever it is
  goHome() { this.stoop = null; this.state = 'roam'; this.t = 0; this.wp = null; this.bomb = false; this.circleT = 0; this.paced = false; this.takeOff(); }

  // it has seen the item early, with time to spare before its fair arrival: glide a bit slower, and spend whatever is
  // left circling high over the spot, eyeing it, before it dives
  pace(left, item, cruise) {
    this.circleT = 0; this.paced = false; this.diving = false;
    const p = this.plan;
    if (!p || left <= 0) return;
    if (p.walk && p.fromGround && this.walking) {
      // already on its feet near the item: walk slower, and if that is not enough, take off and fly in instead
      const walkT = this.timeLeftNoSpin(item, cruise);
      if (left > walkT * 2) p.fromGround = false;
      else { this.walkScale = Math.max(0.5, walkT / left); return; }
    }
    const tx = p.walk && p.land ? p.land[0] : item.pos.x, tz = p.walk && p.land ? p.land[1] : item.pos.z;
    const flyT = Math.hypot(tx - this.pos.x, tz - this.pos.z) / cruise + 0.5;
    const slack = left - this.timeLeftNoSpin(item, cruise);
    if (slack <= 0) return;
    this.flyScale = Math.max(0.62, flyT / (flyT + slack));
    this.circleT = Math.max(0, slack - (flyT / this.flyScale - flyT));
    this.circleDir = Math.random() < 0.5 ? -1 : 1;
    this.paced = true;    // the game keeps its circling in step with its fair arrival time from here on
  }

  // bumped, slipped or shooed: tumble round, pushed along (dx, dz), and lose a moment
  spinOut(dx, dz, why = 'bump') {
    if (this.spinT > 0 || this.state === 'away' || this.state === 'cheer' || this.carrying) return false;
    const l = Math.hypot(dx, dz) || 1;
    this.stoop = null;
    this.spinT = 0.8; this.spinDir = Math.random() < 0.5 ? -1 : 1;
    this.pvx = dx / l * 2.4; this.pvz = dz / l * 2.4;
    this.speed *= 0.3; this.turn = 0; this.windT = 0;
    this.spun = why;
    this.audio.gullCall(this.voice * 1.25, this.pan || 0, 0.55, this.i);
    return true;
  }

  // chips on the sand: go and get them (n spreads the gulls round the bag). sn.wait is how long it took to get there,
  // so the pecking time starts on arrival; a gull already on the sand nearby walks over.
  goSnack(sn, n) {
    this.stoop = null; this.circleT = 0; this.bomb = false; this.wp = null; this.diving = false;
    this.state = 'snack'; this.t = 0;
    // a spot round the bag on open sand (the bag itself if there is none)
    let ox = 0, oz = 0;
    for (let k = 0; k < 8; k++) {
      const a = n * 2.1 + k * 0.8 + Math.random() * 0.3, x = Math.cos(a) * 0.62, z = Math.sin(a) * 0.62;
      if (this.grid.free(sn.x + x, sn.z + z)) { ox = x; oz = z; break; }
    }
    this.snack = { ...sn, on: sn.on, ox, oz, wait: 99, near: 0 };
    this.snackOf = sn;
    if (this.walking) {
      const d = Math.hypot(this.pos.x - sn.x, this.pos.z - sn.z);
      const path = d < 3 ? this.grid.path(this.pos.x, this.pos.z, sn.x + this.snack.ox, sn.z + this.snack.oz) : null;
      if (path && path.length) { this.path = path; this.snack.wait = d / 1.5 + 0.3; }
      else this.takeOff();
    }
  }
  endSnack() { if (this.state !== 'snack') return; this.snack = null; this.snackOf = null; this.goHome(); }

  // go and stand in the kid's way at (x, z)
  blockAt(x, z, world) {
    this.state = 'block'; this.t = 0; this.blockT = 0; this.blockSaid = false; this.bomb = false;
    this.home = [x, z];
    this.wp = { x, z, y: world.groundAt(x, z) + 0.05, land: true };
    this.takeOff();
  }
  takeOff() { this.stoop = null; this.landSeen = false; if (this.walking) { this.walking = false; this.vy = 1.6; this.speed = 1.2; this.path = []; } }

  // somewhere new to roam to: anywhere round the beach, from every side, and now and then a spot on the sand to land
  pickRoam(ctx) {
    const { world, kid, item } = ctx, grid = this.grid;
    const itemOut = item && (item.state === 'ready' || item.state === 'pop');
    if (this.bomb) {
      // a poop run: fly over where the kid is heading
      const v = kid.speed || 0;
      return { x: kid.pos.x + Math.sin(kid.heading) * v * 1.2, z: kid.pos.z + Math.cos(kid.heading) * v * 1.2, y: ROAM_Y - 0.7, land: false };
    }
    const away = (x, z) => Math.hypot(x - kid.pos.x, z - kid.pos.z) > 2.2 &&
      (!itemOut || Math.hypot(x - item.pos.x, z - item.pos.z) > Math.max(2.5, this.keepOff || 0));
    const land = Math.random() < 0.6;
    for (let k = 0; k < 40; k++) {
      const a = Math.random() * Math.PI * 2, r = land ? 1 + Math.random() * 5.5 : 2 + Math.random() * 7.5;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (!away(x, z)) continue;
      if (land) {
        if (!grid || !grid.free(x, z) || world.coast(x, z) < 0.7) continue;
        if (world.gullBlocks.some((b) => b.on() && Math.hypot(x - b.x, z - b.z) < b.r + 0.3)) continue;
        return { x, z, y: world.groundAt(x, z) + 0.05, land: true };
      }
      // stay where the camera can see: close in to the shore, or out over the sea at the top of the screen
      if (world.coast(x, z) < -1.0 && !(x + z < -6 && r < 9.5)) continue;
      return { x, z, y: ROAM_Y + (Math.random() - 0.5) * 0.6, land: false };
    }
    return { x: this.perch.x, z: this.perch.z, y: ROAM_Y, land: false };
  }

  // seconds it still needs to reach the item, as things stand (for the head start and the Little mode ease-off)
  timeLeft(item, cruise) {
    return this.timeLeftNoSpin(item, cruise) + this.spinT + (this.state === 'chase' ? this.circleT || 0 : 0);
  }
  timeLeftNoSpin(item, cruise) {
    const p = this.plan;
    if (this.state === 'chase' && this.walking) return (this.grid.length(this.pos.x, this.pos.z, this.path) + 0.2) / p.walkSpeed;
    const up = this.walking ? 0.5 : 0;     // a gull on its feet has to take off first
    if (p && p.walk && p.fromGround && this.walking) return (Math.hypot(item.pos.x - this.pos.x, item.pos.z - this.pos.z) * (p.walkLen / Math.max(0.5, p.straight)) + 0.2) / p.walkSpeed;
    if (p && p.walk && p.land) return up + Math.hypot(p.land[0] - this.pos.x, p.land[1] - this.pos.z) / cruise + 0.5 + p.walkLen / p.walkSpeed;
    const dh = Math.hypot(item.pos.x - this.pos.x, item.pos.z - this.pos.z);
    if (p && p.dive && !this.walking) {
      const s = this.stoop;
      if (s) return Math.max(0, s.pause - s.t) + Math.hypot(dh, this.pos.y - item.pos.y) / DIVE_SPEED;
      return up + Math.max(0, dh - DIVE_R) / cruise + DIVE_EYE + Math.hypot(DIVE_R, DIVE_Y - item.pos.y) / DIVE_SPEED;
    }
    return up + dh / cruise;
  }

  update(dt, time, ctx) {
    const { world, item, kid, gulls, wind, speedScale } = ctx;
    this.prevX = this.pos.x; this.prevY = this.pos.y; this.prevZ = this.pos.z;   // for the umbrella check
    if (this.spinT > 0) return this.spinning(dt, ctx);
    this.t += dt;
    if (this.state === 'snack') {
      const sn = this.snack;
      sn.t += dt;
      if (!sn.on() || sn.t > sn.max + Math.min(sn.wait, 8)) { this.endSnack(); return; }   // (never more than 8 s getting there)
      if (this.walking) { this.walk(dt, ctx); return; }
    }
    let tx, tz, ty, cruise, steer = 2.6;
    if ((this.state === 'roam' || this.state === 'block') && this.walking) {
      this.walk(dt, ctx);
      return;
    } else if (this.state === 'roam' || this.state === 'block') {
      // gliding about; now and then it picks a bit of sand and comes down to stroll
      if (this.state === 'block') {
        this.blockT += dt;
        if (this.blockT > 6) this.goHome();   // could not get there in time: never mind
        else if (!this.wp) this.wp = { x: this.home[0], z: this.home[1], y: world.groundAt(this.home[0], this.home[1]) + 0.05, land: true };
      }
      if (!this.wp || this.t > 9) { this.wp = this.pickRoam(ctx); this.t = 0; }
      const w = this.wp, dh = Math.hypot(w.x - this.pos.x, w.z - this.pos.z);
      tx = w.x; tz = w.z;
      cruise = this.state === 'block' ? ctx.cruise * 0.9 : this.bomb ? 2.8 : 1.9; steer = this.bomb ? 3 : 2.0;
      if (w.land) {
        ty = dh > 2.4 ? ROAM_Y : w.y + 0.25 + Math.max(0, dh - 0.4) * 0.8;
        if (dh < 2.2) { steer = 9; this.landing = true; cruise = Math.min(cruise, 0.5 + dh * 1.2); } else this.landing = false;
        if (dh < 0.3 && this.pos.y - w.y < 0.5) { this.land(world); this.roamWalkT = this.state === 'block' ? 99 : 7 + Math.random() * 10; this.idleT = 0.6; return; }
      } else {
        ty = w.y + Math.sin(time * 0.7 + this.i) * 0.15;
        this.landing = false;
        if (dh < 1.0) this.wp = null;
      }
      // a far-off call now and then
      if (Math.random() < dt * 0.04) this.audio.gullCall(this.voice, this.pan || 0, 0.35, this.i);
    } else if (this.state === 'away') {
      // off over the sea with the prize, then the prize is gone and it roams again
      if (!this.awayTo) { const a = Math.atan2(this.pos.z, this.pos.x) + (Math.random() - 0.5); this.awayTo = [Math.cos(a) * 8.5, Math.sin(a) * 8.5]; }
      tx = this.awayTo[0]; tz = this.awayTo[1]; ty = ROAM_Y + 0.3;
      cruise = 3.4;
      if (this.t > 2.2 || Math.hypot(tx - this.pos.x, tz - this.pos.z) < 1.2) {
        if (this.carrying) { this.carrying.visible = false; this.carrying = null; }
        this.awayTo = null; this.goHome();
      }
    } else if (this.state === 'chase' && this.walking) {
      this.walk(dt, ctx);
      return;
    } else if (this.state === 'chase' && this.stoop) {
      this.stooping(dt, ctx);
      return;
    } else if (this.state === 'chase') {
      cruise = ctx.cruise * speedScale * this.flyScale;
      const walker = this.plan && this.plan.walk;
      // a walker flies to its landing spot on the sand; everyone else flies straight for the item
      const ix = walker ? this.plan.land[0] : item.pos.x, iz = walker ? this.plan.land[1] : item.pos.z;
      const iy = walker ? world.groundAt(ix, iz) + 0.05 : item.pos.y;
      const dh = Math.hypot(ix - this.pos.x, iz - this.pos.z);
      // fly round anything tall that is in the way (open umbrellas, palms, the lifeguard chair)
      if (this.circleT > 0) {
        // up high, circling round the spot to size it up, then down it comes
        // each gull on its own ring and at its own height, so circling gulls don't fly into each other head on
        const R = 1.8 + 0.55 * (Math.floor(this.i / 3) % 2), dc = Math.hypot(this.pos.x - ix, this.pos.z - iz);
        if (dc < R + 1.0) {
          this.circleT -= dt;
          const a = Math.atan2(this.pos.z - iz, this.pos.x - ix) + this.circleDir * 0.8;
          tx = ix + Math.cos(a) * R; tz = iz + Math.sin(a) * R; ty = CIRCLE_Y[this.i % 6]; steer = 3.2; this.landing = false;
        } else { tx = ix; tz = iz; ty = CIRCLE_Y[this.i % 6]; this.landing = false; }
      } else {
      const wp = this.detour(world, ix, iz);
      tx = wp[0]; tz = wp[1];
      ty = dh > 2.4 || wp.detour ? CRUISE_Y + LANES[this.i % 3] : iy + 0.25 + Math.max(0, dh - 0.4) * 0.8;
      // never land on the kid: if the kid is right there, hover and wait a moment
      const kd = Math.hypot(kid.pos.x - ix, kid.pos.z - iz);
      // a diver comes in high, and once it is close with a clear line down (and no kid on the item), it dives
      if (!walker && this.plan && this.plan.dive) {
        if (!wp.detour && !this.underCover(world, ix, iz) && dh < DIVE_R + 0.3 && kd > 0.8 && this.pos.y > iy + 1.6) {
          this.stoop = { t: 0, pause: DIVE_EYE, go: false };
          this.speed *= 0.5; this.diveSeen = true;
          this.bubble.textContent = '!!'; this.bubbleT = 0.9;
          this.audio.diveWarn(this.pan || 0);
          return this.stooping(dt, ctx);
        }
        if (kd > 0.8) ty = Math.max(ty, DIVE_Y);
      }
      if (!walker && kd < 0.6 && dh < 1.6 && this.hoverT < 1.5) { ty = Math.max(ty, iy + 1.1); cruise *= 0.5; this.hoverT += dt; }
      // close in: slow down and steer hard, like a bird coming in to land, so it never just circles the item
      if (dh < 2.2 && !wp.detour) { steer = 9; this.landing = true; cruise = Math.min(cruise, 0.6 + dh * 1.4); } else { this.landing = false; this.landTry = 0; }
      if (walker) {
        if (this.landing && !this.landSeen) { this.landSeen = true; this.landedNow = true; }   // coming in to land
        // can't get down (the kid is standing on the spot, or the wind keeps pushing it off): forget walking, fly for it
        if (this.landing) this.landTry = (this.landTry || 0) + dt;
        if (this.landTry > 2.2) { this.plan.walk = false; this.landTry = 0; return; }
        if (dh < 0.3 && this.pos.y - iy < 0.5) { this.land(world); return; }
      } else if (dh < 0.4 && this.pos.y - iy < 0.55) { ctx.grab(this); }
      }
    } else if (this.state === 'snack') {
      // off to the chips the kid threw: down on the sand next to them
      const sn = this.snack, ax = sn.x + sn.ox, az = sn.z + sn.oz, gy = world.groundAt(ax, az), dh = Math.hypot(ax - this.pos.x, az - this.pos.z);
      tx = ax; tz = az; cruise = ctx.cruise; steer = 2.6;
      ty = dh > 2.4 ? CRUISE_Y : gy + 0.25 + Math.max(0, dh - 0.4) * 0.8;
      if (dh < 2.2) { steer = 9; this.landing = true; cruise = Math.min(cruise, 0.5 + dh * 1.2); } else this.landing = false;
      // (crowded out of its spot by another gull: after a moment it lands where it is and walks over)
      if (dh < 1.3) sn.near += dt;
      if ((dh < 0.35 && this.pos.y - gy < 0.5) || (sn.near > 1.2 && this.grid.free(this.pos.x, this.pos.z))) {
        this.land(world); sn.wait = sn.t; this.say('MINE!');
        this.path = dh > 0.3 ? this.grid.path(this.pos.x, this.pos.z, ax, az) || [] : [];
        return;
      }
    } else if (this.state === 'cheer') {
      // a happy loop overhead after winning a beach
      this.circleA += dt * 1.4;
      tx = ctx.center.x + Math.cos(this.circleA + this.i * 2) * 3; tz = ctx.center.z + Math.sin(this.circleA + this.i * 2) * 3;
      ty = CRUISE_Y + 0.6; cruise = 3.2;
    }

    // ---- no flying into the kid: low and close, it pulls up over their head and eases off
    {
      const kd = Math.hypot(kid.pos.x - this.pos.x, kid.pos.z - this.pos.z);
      const kg = world.groundAt(kid.pos.x, kid.pos.z);
      if (kd < 0.85 && this.pos.y - kg < 1.4) { ty = Math.max(ty, kg + 1.4); cruise *= 0.6; }
    }
    // ---- steering: turn toward the target at a limited rate, keep apart from other gulls
    let dx = tx - this.pos.x, dz = tz - this.pos.z, sx = 0, sz = 0;
    { const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl; }
    for (const o of gulls) {
      if (o === this || o.carrying) continue;
      const ox = this.pos.x - o.pos.x, oz = this.pos.z - o.pos.z, od = Math.hypot(ox, oz), dy = this.pos.y - o.pos.y;
      if (od < 1.0 && od > 1e-3 && Math.abs(dy) < 0.8 && !this.landing) { dx += ox / od * (1.0 - od) * 1.6; dz += oz / od * (1.0 - od) * 1.6; }
      // really close, like two birds after the same chip: they sidestep, and one goes over the top of the other
      if (od < 0.75 && Math.abs(dy) < 0.6) {
        const k = od > 1e-3 ? (0.75 - od) / od : 0;
        sx += ox * k; sz += oz * k;
        if (dy > 0.02 || (Math.abs(dy) <= 0.02 && this.i > o.i)) ty = Math.max(ty, o.pos.y + 0.75);
      }
    }
    const want = Math.atan2(dx, dz);
    const da = wrap(want - this.heading);
    const maxRate = this.landing ? 7 : 3.2;
    const rate = THREE.MathUtils.clamp(da * steer, -maxRate, maxRate);
    this.turn += (rate - this.turn) * Math.min(1, dt * (this.landing ? 14 : 6));
    this.heading = wrap(this.heading + this.turn * dt);
    // speed eases toward cruise, a little slower in hard turns
    const sTarget = cruise * (1 - Math.min(0.45, Math.abs(da) * 0.25));
    this.speed += (sTarget - this.speed) * Math.min(1, dt * (this.landing ? 4 : 1.8));
    let vx = Math.sin(this.heading) * this.speed, vz = Math.cos(this.heading) * this.speed;
    if (wind) {
      const g = 0.6 + wind.gust * 0.4 * Math.sin(time * 0.9 + this.i * 1.3) + 0.2 * Math.sin(time * 2.3);
      const ws = this.state === 'chase' ? wind.strength * (this.landing ? 0.35 : 1) : wind.strength * 0.4;   // birds land into the wind
      vx += wind.x * ws * g; vz += wind.z * ws * g;
    }
    this.pos.x += (vx + sx * 2.5) * dt; this.pos.z += (vz + sz * 2.5) * dt;
    this.vx = vx; this.vz = vz;
    if (this.landing) {
      const tgt = this.state === 'chase' && this.plan && this.plan.walk ? this.plan.land : [item.pos.x, item.pos.z];
      const lx = tgt[0] - this.pos.x, lz = tgt[1] - this.pos.z, ld = Math.hypot(lx, lz);
      if (ld > 1e-3) { const k = Math.min(ld, dt * 0.9); this.pos.x += lx / ld * k; this.pos.z += lz / ld * k; }
    }
    // height: ease toward the target height, faster when diving
    const wantVy = THREE.MathUtils.clamp((ty - this.pos.y) * 2.4, -2.6, 1.8);
    this.vy += (wantVy - this.vy) * Math.min(1, dt * 4);
    this.pos.y += this.vy * dt;
    const floor = world.heightAt(this.pos.x, this.pos.z);
    if (this.pos.y < Math.max(floor, 0) + 0.32) { this.pos.y = Math.max(floor, 0) + 0.32; this.vy = Math.max(0, this.vy); }

    // ---- looks: bank into turns, pitch with climb, flap harder when climbing or slow, glide when cruising
    const m = this.m;
    m.body.rotation.z = THREE.MathUtils.clamp(-this.turn * 0.3, -0.75, 0.75);
    m.body.rotation.x = THREE.MathUtils.clamp(-this.vy * 0.18, -0.5, 0.45);
    const effort = THREE.MathUtils.clamp(0.25 + Math.max(0, this.vy) * 0.5 + Math.abs(this.speed - sTarget) * 0.4 + (this.state === 'chase' && this.t < 1 ? 0.6 : 0) + (this.carrying ? 0.5 : 0), 0.15, 1);
    this.flapAmp += (effort - this.flapAmp) * Math.min(1, dt * 3);
    const prev = Math.sin(this.flapPhase);
    this.flapPhase += dt * (7 + 6 * this.flapAmp);
    const f = Math.sin(this.flapPhase);
    if (prev > 0 && f <= 0 && this.flapAmp > 0.45) this.audio.flap(this.flapAmp * 0.6, this.pan || 0);
    const glide = 0.12;
    this.fold = Math.max(0, this.fold - dt * 4);
    this.wingPose(f, glide);
    // about to drop one: a quick tail wiggle
    if (this.windT > 0) { this.windT -= dt; m.body.rotation.x += Math.sin(this.t * 40) * 0.25; m.body.rotation.z += Math.sin(this.t * 31) * 0.2; }
    // legs come down to land
    m.legs.visible = this.pos.y - floor < 1.0;
    // beak opens while it squawks
    if (this.squawkT > 0) {
      this.squawkT -= dt;
      const k = Math.sin(Math.min(1, (0.55 - this.squawkT) / 0.55) * Math.PI);
      m.beakBot.rotation.x = 0.55 * k; m.beakTop.rotation.x = -0.18 * k;
      m.head.rotation.x = -0.3 * k;
    } else { m.beakBot.rotation.x = 0; m.beakTop.rotation.x = 0; m.head.rotation.x = 0; }

    this.offCanopies(world);
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.heading;
    // shadow on the sand (or the sea) straight below, smaller and fainter the higher it flies
    const gy = Math.max(floor, 0) + 0.015;
    const hgt = this.pos.y - gy;
    this.shadow.position.set(this.pos.x, gy, this.pos.z);
    this.shadow.scale.setScalar(THREE.MathUtils.clamp(1.1 - hgt * 0.12, 0.6, 1.1));
    this.shadow.material.opacity = THREE.MathUtils.clamp(0.32 - hgt * 0.05, 0.08, 0.3);
    if (this.carrying) this.carrying.position.set(this.pos.x, this.pos.y - 0.28, this.pos.z);
    if (this.bubbleT > 0) this.bubbleT -= dt;
  }

  // a dive: first the warning (hanging in the air, wings up, facing the item), then the drop, wings folded, straight
  // down the line on to the item. An open umbrella on the line bounces it off; a kid on the item makes it pull out.
  stooping(dt, ctx) {
    const { world, item, kid, speedScale } = ctx, m = this.m, s = this.stoop;
    s.t += dt;
    const ix = item.pos.x, iz = item.pos.z, iy = item.pos.y + 0.25;
    // an open umbrella on the way down, or right over the prize, is in the way of a dive
    const blocked = this.detour(world, ix, iz).detour || this.underCover(world, ix, iz);
    const kg = world.groundAt(kid.pos.x, kid.pos.z);
    const kidOn = Math.hypot(kid.pos.x - ix, kid.pos.z - iz) < 0.7 ||
      (Math.hypot(kid.pos.x - this.pos.x, kid.pos.z - this.pos.z) < 0.6 && this.pos.y - kg < 1.4);   // never dive into the kid
    const want = Math.atan2(ix - this.pos.x, iz - this.pos.z);
    this.heading = wrap(this.heading + THREE.MathUtils.clamp(wrap(want - this.heading), -6 * dt, 6 * dt));
    this.turn = 0;
    if (s.t < s.pause) {
      // the warning: hang there flapping hard, a little bob, beak open
      if (blocked || kidOn) { this.stoop = null; this.plan.dive = false; return; }   // no clear way down: fly in as usual
      this.speed *= Math.max(0, 1 - dt * 6);
      this.pos.x += Math.sin(this.heading) * this.speed * dt; this.pos.z += Math.cos(this.heading) * this.speed * dt;
      this.pos.y += Math.sin(s.t * 18) * 0.25 * dt + 0.35 * dt;
      this.vx = this.vz = 0; this.vy = 0;
      this.flapAmp = 1; this.flapPhase += dt * 20; this.fold = 0;
      this.wingPose(Math.sin(this.flapPhase), 0.35);
      m.body.rotation.x = -0.35; m.body.rotation.z = 0;
      m.beakBot.rotation.x = 0.4; m.head.rotation.x = 0.35;
    } else {
      if (!s.go) { s.go = true; this.audio.diveDrop(this.pan || 0); }
      if (blocked) {     // straight into an open umbrella: boing, off it bounces
        const ax = this.pos.x - ix, az = this.pos.z - iz;
        this.plan.dive = false; this.spinOut(ax, az, 'umbrella'); this.audio.bonk(this.pan || 0);
        return;
      }
      if (kidOn) { this.stoop = null; this.plan.dive = false; this.vy = 1.2; return; }   // pull out of the dive
      const dx = ix - this.pos.x, dy = iy - this.pos.y, dz = iz - this.pos.z, L = Math.hypot(dx, dy, dz);
      const v = DIVE_SPEED * Math.min(1, 0.35 + (s.t - s.pause) * 3) * (speedScale || 1);
      const step = Math.min(L, v * dt);
      this.pos.x += dx / L * step; this.pos.y += dy / L * step; this.pos.z += dz / L * step;
      this.vx = dx / L * v; this.vz = dz / L * v; this.vy = dy / L * v; this.speed = Math.hypot(this.vx, this.vz);
      this.fold = Math.min(0.8, this.fold + dt * 6); this.flapAmp = 0.1;
      this.wingPose(0, 0.05);
      m.body.rotation.x = 0.85; m.body.rotation.z = 0;
      m.beakBot.rotation.x = 0; m.head.rotation.x = -0.2;
      if (L - step < 0.3) {
        // made it: wings out, and grab
        this.stoop = null; this.vy = 0; this.speed = 1; this.fold = 0; m.body.rotation.x = 0;
        this.pos.y = Math.max(this.pos.y, item.pos.y + 0.3);
        ctx.grab(this);
      }
    }
    // nothing gets through an open umbrella: coming down on top of one is a bounce
    if (this.stoop && this.offCanopies(world) === 'top') {
      const ax = this.pos.x - ix, az = this.pos.z - iz;
      this.plan.dive = false; this.spinOut(ax, az, 'umbrella'); this.audio.bonk(this.pan || 0);
    }
    const floor = Math.max(world.heightAt(this.pos.x, this.pos.z), 0);
    if (this.pos.y < floor + 0.32) this.pos.y = floor + 0.32;
    m.legs.visible = this.pos.y - floor < 1.0;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.heading;
    // its shadow on the sand grows and darkens as it comes down
    const gy = floor + 0.015, hgt = this.pos.y - gy;
    this.shadow.position.set(this.pos.x, gy, this.pos.z);
    this.shadow.scale.setScalar(THREE.MathUtils.clamp(1.1 - hgt * 0.12, 0.6, 1.1));
    this.shadow.material.opacity = THREE.MathUtils.clamp(0.32 - hgt * 0.05, 0.08, 0.3);
    if (this.carrying) this.carrying.position.set(this.pos.x, this.pos.y - 0.28, this.pos.z);
    if (this.bubbleT > 0) this.bubbleT -= dt;
    if (this.squawkT > 0) this.squawkT -= dt;
  }

  // An open umbrella (a beach one or the kid's own) is solid to a flying gull, whatever it is doing: steering, a dive,
  // a tumble or the wind. The canopy is a shallow cone, its top 2.35 above the sand and its rim 1.25 out and 0.5
  // lower. A gull that comes into it from above is set back on top (returns 'top'), from the side is pushed back
  // out past the rim, and from underneath (ducking in for a prize below) stays under it.
  offCanopies(world) {
    let hit = null;
    for (const b of world.gullBlocks) {
      if (!b.soft || !b.on()) continue;
      if (b.y0 === undefined) b.y0 = world.groundAt(b.x, b.z);
      const dx = this.pos.x - b.x, dz = this.pos.z - b.z, d = Math.hypot(dx, dz);
      if (d > CANOPY_R + 0.15) continue;
      const surf = (r) => b.y0 + 2.35 - Math.min(r, CANOPY_R) * 0.4;
      const y = this.pos.y, s = surf(d);
      if (y > s + 0.3 || y < s - 0.35) continue;
      const pd = Math.hypot((this.prevX ?? this.pos.x) - b.x, (this.prevZ ?? this.pos.z) - b.z);
      const py = this.prevY ?? y;
      if (py >= surf(pd) - 0.1) {                       // from above: back on top
        this.pos.y = s + 0.3; if (this.vy < 0) this.vy = 0; hit = 'top';
      } else if (pd >= CANOPY_R + 0.05 || d > CANOPY_R) {  // from the side: back out past the rim
        const k = (CANOPY_R + 0.17) / Math.max(d, 1e-3);
        this.pos.x = b.x + (d > 1e-3 ? dx * k : CANOPY_R + 0.17); this.pos.z = b.z + (d > 1e-3 ? dz * k : 0);
        hit = hit || 'side';
      } else {                                          // underneath: stays under
        this.pos.y = s - 0.35; if (this.vy > 0) this.vy = 0; hit = hit || 'under';
      }
    }
    if (hit) this.canopyHits = (this.canopyHits || 0) + 1;
    return hit;
  }

  // the prize is under something open (an umbrella): a gull can duck in under it, but not dive through it
  underCover(world, ix, iz) {
    for (const b of world.gullBlocks) if (b.on() && Math.hypot(ix - b.x, iz - b.z) < b.r + 0.1) return true;
    return false;
  }

  // where to steer: straight at (ix, iz), or round the first tall thing in the way
  detour(world, ix, iz) {
    const px = this.pos.x, pz = this.pos.z;
    const dx = ix - px, dz = iz - pz, L = Math.hypot(dx, dz);
    if (L < 0.5) return [ix, iz];
    const ux = dx / L, uz = dz / L;
    let best = null, bt = 1e9;
    for (const b of world.gullBlocks) {
      if (!b.on()) continue;
      if (Math.hypot(ix - b.x, iz - b.z) < b.r + 0.1) continue;   // the item is underneath it: let the gull duck in
      const r = b.r + 0.45;
      const cx = b.x - px, cz = b.z - pz;
      const t = cx * ux + cz * uz;
      if (t < -r * 0.5 || t > L + r * 0.3) continue;
      const side = cx * -uz + cz * ux;                 // how far the centre is from the line, signed
      if (Math.abs(side) > r) continue;
      if (t < bt) { bt = t; best = { b, side, r, cx, cz }; }
    }
    if (!best) return [ix, iz];
    // aim past the side of the circle the gull is already leaning toward
    const { b, side, r } = best;
    const s = Math.abs(side) < 0.05 ? (this.i % 2 ? 1 : -1) : -Math.sign(side);
    const nx = -uz * s, nz = ux * s;
    const out = [b.x + nx * (r + 0.25), b.z + nz * (r + 0.25)];
    // once beside it, aim a little ahead so the curve carries on round
    const dc = Math.hypot(px - b.x, pz - b.z);
    if (dc < r + 0.6) { out[0] += ux * r; out[1] += uz * r; }
    out.detour = true;
    return out;
  }

  // wings: flapping, or folded along the back while walking (and everything in between)
  wingPose(f, glide = 0.12) {
    const k = this.fold;
    for (const w of this.m.wings) {
      const s = w.s;
      w.inner.rotation.set(0, s * 1.75 * k, s * ((glide + f * 0.75 * this.flapAmp) * (1 - k) + 0.1 * k));
      w.outer.rotation.set(0, s * 2.4 * k, s * (Math.sin(this.flapPhase - 0.7) * 0.6 * this.flapAmp - 0.05) * (1 - k));
    }
  }

  // touch down on the sand and start walking (on to the item in a chase, or just strolling)
  land(world) {
    const p = this.plan;
    this.walking = true;
    this.path = this.state === 'chase' && p && p.path ? p.path.slice() : [];
    this.pos.y = world.groundAt(this.pos.x, this.pos.z) + 0.34;
    this.vy = 0; this.speed = 0; this.turn = 0;
    this.audio.flap(0.4, this.pan || 0);
  }

  // waddling along a path on the sand: no flying over things now
  walk(dt, ctx) {
    const { world, item, speedScale, kid } = ctx;
    const p = this.plan, m = this.m;
    const chase = this.state === 'chase';
    const block = this.state === 'block';
    const snack = this.state === 'snack';
    const speed = chase ? p.walkSpeed * speedScale * this.walkScale : block || snack ? 1.5 : ROAM_WALK;
    let moving = false;
    this.vx = 0; this.vz = 0;
    if (block) {
      // standing in the kid's way, wings out, shuffling to stay between the kid and the item (but never far from
      // where it landed, so there is always a way past). Once the kid is past, it gives up.
      this.blockT += dt;
      const ix = item.pos.x - kid.pos.x, iz = item.pos.z - kid.pos.z, il = Math.hypot(ix, iz) || 1;
      const past = ((kid.pos.x - this.home[0]) * ix + (kid.pos.z - this.home[1]) * iz) / il > 0.3;
      const itemGone = !(item.state === 'ready' || item.state === 'pop');
      if (past || itemGone || this.blockT > 12) { this.state = 'roam'; this.roamWalkT = 1 + Math.random() * 2; this.path = []; }
      else {
        const kd = Math.hypot(kid.pos.x - this.pos.x, kid.pos.z - this.pos.z);
        if (kd < 1.7 && !this.blockSaid) { this.blockSaid = true; this.say('MINE!'); }
        let gx = kid.pos.x + ix / il * 1.0, gz = kid.pos.z + iz / il * 1.0;
        const hx = gx - this.home[0], hz = gz - this.home[1], hl = Math.hypot(hx, hz);
        if (hl > 0.7) { gx = this.home[0] + hx / hl * 0.7; gz = this.home[1] + hz / hl * 0.7; }
        if (kd > 3) { gx = this.home[0]; gz = this.home[1]; }
        this.path = Math.hypot(gx - this.pos.x, gz - this.pos.z) > 0.12 && this.grid.free(gx, gz) ? [[gx, gz]] : [];
        if (!this.path.length) this.heading = wrap(this.heading + wrap(Math.atan2(kid.pos.x - this.pos.x, kid.pos.z - this.pos.z) - this.heading) * Math.min(1, dt * 6));
      }
    }
    if (snack) {
      if (!this.path.length) {
        const sn = this.snack;
        if (sn.wait > 90) sn.wait = sn.t;
        this.heading = wrap(this.heading + wrap(Math.atan2(sn.x - this.pos.x, sn.z - this.pos.z) - this.heading) * Math.min(1, dt * 6));
      }
    } else if (!chase && !block) {
      // strolling: stand and peck a moment, then wander a few steps; off it goes when bored or the kid comes close
      this.roamWalkT -= dt;
      const kx = this.pos.x - kid.pos.x, kz = this.pos.z - kid.pos.z, kd = Math.hypot(kx, kz);
      if (this.roamWalkT <= 0 || kd < 1.3) {
        if (this.roamWalkT > 0 && Math.random() < 0.6) this.audio.gullCall(this.voice * 1.1, this.pan || 0, 0.45, this.i);
        this.takeOff(); this.wp = null; this.t = 0;
        if (kd < 1.3) {
          // startled: up and away from the kid, not over them
          const ux = kd > 1e-3 ? kx / kd : 1, uz = kd > 1e-3 ? kz / kd : 0;
          this.heading = Math.atan2(ux, uz);
          this.wp = { x: this.pos.x + ux * 3.5, z: this.pos.z + uz * 3.5, y: ROAM_Y };
        }
        return;
      }
      if (!this.path.length) {
        this.idleT -= dt;
        if (this.idleT <= 0) {
          this.idleT = 0.8 + Math.random() * 2.2;
          for (let k = 0; k < 12; k++) {
            const a = Math.random() * Math.PI * 2, r = 0.6 + Math.random() * 1.8;
            const x = this.pos.x + Math.cos(a) * r, z = this.pos.z + Math.sin(a) * r;
            if (!this.grid.free(x, z) || world.coast(x, z) < 0.5 || Math.hypot(x - kid.pos.x, z - kid.pos.z) < 1.8) continue;
            const itemOut = item.state === 'ready' || item.state === 'pop';
            if (itemOut && Math.hypot(x - item.pos.x, z - item.pos.z) < Math.max(2.5, this.keepOff || 0)) continue;
            const path = this.grid.path(this.pos.x, this.pos.z, x, z);
            if (path && path.length) { this.path = path; break; }
          }
        }
      }
    }
    if (this.path.length) {
      const q = this.path[0];
      let dx = q[0] - this.pos.x, dz = q[1] - this.pos.z, d = Math.hypot(dx, dz);
      // step round the kid and the other gulls on the sand rather than through them
      let ax = 0, az = 0;
      const others = block ? [] : [{ x: kid.pos.x, z: kid.pos.z, r: 0.8 }];
      for (const o of ctx.gulls) if (o !== this && o.walking) others.push({ x: o.pos.x, z: o.pos.z, r: 0.55 });
      for (const o of others) {
        const ox = o.x - this.pos.x, oz = o.z - this.pos.z, od = Math.hypot(ox, oz);
        if (od > o.r || od < 1e-3 || (ox * dx + oz * dz) / Math.max(d, 1e-3) < -0.1) continue;
        const side = Math.sign(ox * dz - oz * dx) || 1, k = (o.r - od) / o.r * 1.5;
        ax += dz / Math.max(d, 1e-3) * side * k - ox / od * k * 0.5;
        az += -dx / Math.max(d, 1e-3) * side * k - oz / od * k * 0.5;
      }
      if (d < (ax || az ? 0.2 : 0.06)) this.path.shift();
      else {
        if (ax || az) { const nx = dx / d + ax, nz = dz / d + az, l = Math.hypot(nx, nz) || 1; dx = nx / l; dz = nz / l; d = Math.max(d, 0.3); }
        else { dx /= d; dz /= d; }
        const want = Math.atan2(dx, dz);
        const da = wrap(want - this.heading);
        this.heading = wrap(this.heading + da * Math.min(1, dt * 10));
        const sp = speed * (1 - Math.min(0.6, Math.abs(da) / Math.PI));
        this.speed += (sp - this.speed) * Math.min(1, dt * 8);
        const st = Math.min(d, this.speed * dt);
        const nx = this.pos.x + dx * st, nz = this.pos.z + dz * st;
        if (this.grid.free(nx, nz) || !this.grid.free(this.pos.x, this.pos.z)) { this.pos.x = nx; this.pos.z = nz; }
        else if (this.grid.free(nx, this.pos.z)) this.pos.x = nx;
        else if (this.grid.free(this.pos.x, nz)) this.pos.z = nz;
        this.vx = dx * this.speed; this.vz = dz * this.speed;
        moving = true;
      }
    }
    if (chase && !this.path.length) {
      // at the end of the path: the last little hop onto the item
      const lx = item.pos.x - this.pos.x, lz = item.pos.z - this.pos.z, ld = Math.hypot(lx, lz);
      if (ld > 0.05) { const st = Math.min(ld, speed * dt); this.pos.x += lx / ld * st; this.pos.z += lz / ld * st; this.heading = Math.atan2(lx, lz); moving = true; }
    }
    if (chase && Math.hypot(item.pos.x - this.pos.x, item.pos.z - this.pos.z) < 0.4) ctx.grab(this);
    // waddle: rock side to side, bob, little steps
    const ground = world.groundAt(this.pos.x, this.pos.z);
    const prev = Math.sin(this.waddle);
    if (moving) this.waddle += dt * (9 + this.speed * 3);
    const w = Math.sin(this.waddle);
    if (moving && (prev > 0) !== (w > 0)) this.audio.patter(this.pan || 0);
    this.pos.y = ground + 0.34 + (moving ? Math.abs(w) * 0.05 : 0);
    m.body.rotation.z = moving ? w * 0.16 : 0;
    m.body.rotation.x = moving ? 0.12 : 0;
    m.legs.visible = true;
    if (block) {
      // wings out and flapping: "you shall not pass"
      this.fold = Math.max(0.15, this.fold - dt * 5);
      this.flapAmp += (0.7 - this.flapAmp) * Math.min(1, dt * 4);
      this.flapPhase += dt * 11;
      this.wingPose(Math.sin(this.flapPhase));
      m.body.rotation.x = -0.15;
    } else {
      this.fold = Math.min(1, this.fold + dt * 5);
      this.flapAmp += (0.15 - this.flapAmp) * Math.min(1, dt * 3);
      this.wingPose(0);
    }
    if (this.squawkT > 0) {
      this.squawkT -= dt;
      const k = Math.sin(Math.min(1, (0.55 - this.squawkT) / 0.55) * Math.PI);
      m.beakBot.rotation.x = 0.55 * k; m.beakTop.rotation.x = -0.18 * k; m.head.rotation.x = -0.3 * k;
    } else {
      m.beakBot.rotation.x = 0; m.beakTop.rotation.x = 0;
      // a little peck at the sand now and then while it stands about
      const peck = !moving && !chase ? Math.max(0, Math.sin(this.t * (snack ? 11 : 5) + this.i)) ** 6 * (snack ? 1.1 : 0.9) : 0;
      m.head.rotation.x = moving ? Math.sin(this.waddle * 2) * 0.12 : peck;
    }
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.heading;
    this.shadow.position.set(this.pos.x, ground + 0.015, this.pos.z);
    this.shadow.scale.setScalar(1.05);
    this.shadow.material.opacity = 0.3;
    if (this.carrying) this.carrying.position.set(this.pos.x, this.pos.y - 0.28, this.pos.z);
    if (this.bubbleT > 0) this.bubbleT -= dt;
  }

  // tumbling round after a bump, a slip or a shoo
  spinning(dt, ctx) {
    const { world, item } = ctx, m = this.m;
    this.t += dt;
    this.spinT -= dt;
    const k = Math.max(0, this.spinT / 0.8);
    const nx = this.pos.x + this.pvx * k * dt, nz = this.pos.z + this.pvz * k * dt;
    if (!this.walking || this.grid.free(nx, nz)) { this.pos.x = nx; this.pos.z = nz; }
    this.heading = wrap(this.heading + dt * 16 * this.spinDir * (0.3 + k));
    const floor = Math.max(world.heightAt(this.pos.x, this.pos.z), 0);
    if (this.walking) this.pos.y = world.groundAt(this.pos.x, this.pos.z) + 0.34;
    else { this.vy = 0; this.pos.y = Math.max(floor + 0.32, this.pos.y - dt * 0.4); }
    if (!this.walking) this.offCanopies(world);
    this.vx = this.pvx * k; this.vz = this.pvz * k;
    m.body.rotation.z = Math.sin(this.t * 30) * 0.5 * k; m.body.rotation.x = 0.3 * k;
    this.flapAmp = 1; this.flapPhase += dt * 22;
    this.fold = this.walking ? Math.max(0.3, this.fold - dt * 4) : 0;
    this.wingPose(Math.sin(this.flapPhase), 0.12);
    m.beakBot.rotation.x = 0.45 * k; m.head.rotation.x = -0.2 * k;
    m.legs.visible = true;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.heading;
    const gy = floor + 0.015, hgt = this.pos.y - gy;
    this.shadow.position.set(this.pos.x, gy, this.pos.z);
    this.shadow.scale.setScalar(THREE.MathUtils.clamp(1.1 - hgt * 0.12, 0.6, 1.1));
    if (this.bubbleT > 0) this.bubbleT -= dt;
    if (this.spinT <= 0) {
      this.spinT = 0; m.body.rotation.z = 0; m.beakBot.rotation.x = 0;
      // dizzy but back on it: work out the way to the item again from where it ended up
      if (this.walking && this.state === 'chase') this.path = this.grid.path(this.pos.x, this.pos.z, item.pos.x, item.pos.z) || [];
      else if (this.walking) this.path = [];
    }
  }

  // keep the speech bubble over the gull's head on screen
  placeBubble(camera, w, h) {
    const on = this.bubbleT > 0;
    this.bubble.classList.toggle('on', on);
    // which side of the screen the gull is on, for the stereo position of its voice
    const v = new THREE.Vector3(this.pos.x, this.pos.y + 0.55, this.pos.z).project(camera);
    this.pan = THREE.MathUtils.clamp(v.x * 0.7, -0.8, 0.8);
    if (!on) return;
    const x = (v.x * 0.5 + 0.5) * w, y = (-v.y * 0.5 + 0.5) * h;
    const age = 1.15 - this.bubbleT;
    const pop = age < 0.18 ? 0.4 + (age / 0.18) * 0.75 : age < 0.3 ? 1.15 - (age - 0.18) / 0.12 * 0.15 : 1;
    const bw = this.bubble.offsetWidth, bh = this.bubble.offsetHeight;
    const cx = THREE.MathUtils.clamp(x, bw / 2 + 6, w - bw / 2 - 6), cy = Math.max(bh + 8, y - 14);
    this.bubble.style.transform = `translate(${(cx - bw / 2).toFixed(1)}px, ${(cy - bh - 12).toFixed(1)}px) scale(${pop.toFixed(3)}) rotate(${this.i % 2 ? 4 : -4}deg)`;
  }
}
