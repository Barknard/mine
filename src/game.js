// The rules and the fairness. A round: the item pops up somewhere on the sand, the kid heads for it, and after a hidden
// head start the gulls spot it, shout "MINE!" and fly for it. Whoever gets there first takes it.
//
// First to 3 wins the beach: the kid needs 3 catches, the gulls 3 grabs, both counted over the whole beach (a catch no
// longer wipes the gulls' count). If the gulls get there first, the same beach starts again, a little easier.
//
// The head start is worked out fresh for every item: how long the kid will take (time to notice, the walk round what is
// in the way, a moment for each bridge or gate to tap) against how long the gulls will take, times a margin that eases
// as the kid gets better and grows when the gulls win. Little mode also lets the gulls slow down a touch while the kid
// is clearly on the way, so a two-year-old who tries nearly always gets there.
//
// Every beach has at least 3 gulls, and they roam freely: between items they never go back to a starting place, but
// glide about and land and stroll wherever they like, so an item can be raced from any side. Each round some of them may land on the sand and walk the last part instead of
// flying: a walker is slower but cannot be stopped by umbrellas, and has to go round rocks, castles, water and the
// fence like the kid does. The head start is worked out per gull, so whichever way each one comes, none of them gets
// there before the kid's fair time.
//
// First Beach is the how-to: the game stops itself at each new idea (walking, the item, "MINE!", tapping an umbrella,
// a walking gull) until the child has done it, and goes gentle on the gulls while it teaches.
//
// The climb (TIERS in levels.js): beach by beach the gulls get more of them, a bit faster, start pooping (Castles),
// aim their poop at the kid and fly poop runs over them (Umbrellas), and stand in the kid's way (Garden Gate). The kid
// gets an answer to each: walk round splats, tap a gull to shoo it (The Stream), hide under an open umbrella, step or
// shoo past a gull in the way. Each new idea gets one short how-to stop the first time. After Windy Day the beaches
// come round again a step tougher. All of it sits inside the same hidden head start: a slip, a splat in the eyes or a
// gull in the way gives some of the lost time back to the kid (all of it in Little mode, half in Big), so the extra
// trouble makes it busier and sillier, not unfair. The adaptive difficulty still eases off when the gulls keep winning.
//
// The route puzzle (from Castles on): mud, shallow water and soft dune sand slow the kid down, and boardwalks speed
// them up. A tap still walks the shortest way, so at first it feels like you can go anywhere; then the gulls start
// winning the straight-through-the-mud races, and the child learns to tap out the quick way round. The head start is
// worked out from both: the quick way and the shortest way. On First Beach the shortest way is all you need; beach by
// beach less of the gap is forgiven, so by Windy Day the quick way is what wins (Little mode always forgives most of it).
// Luck (Big mode only, from The Stream on): now and then an item pops up right next to a gull that is already on the
// sand. You can see it coming, it is nobody's fault, and it never counts toward the gulls' difficulty or ends a beach.
//
// No clipping: the kid steps round gulls on the sand, walking gulls step round the kid and each other, and when
// anyone touches anyway the gull spins out (see gulls.js).
import * as THREE from 'three';
import { itemModel, ITEM_SHAPE_COUNT } from './models.js';
import { LEVELS, tierFor, EXTRA_GULLS } from './levels.js';
import { vary } from './vary.js';
import { makeLevel, HANDMADE } from './levelgen.js';
import { Prefetch } from './prefetch.js';
import { World } from './world.js';
import { Poop } from './poop.js';
import { Gull } from './gulls.js';
import { KID_SPEED } from './kid.js';

// how much of the time lost by walking the shortest way (through mud) instead of the quick way is still forgiven,
// beach by beach; Little mode never goes under LITTLE_SLACK
const TIP_HOLD = 1.5;   // seconds a new tip stays up before a tap can answer it
const TIP_ANY = 6;      // after this long any tap anywhere answers a tip (in case the thing it points at is hard to hit)
const TIP_SELF = 20;    // and after this long it closes by itself: a tip must never be able to hold the game up for good
// (Big mode stops forgiving the slow way much sooner: by Umbrellas you need the quick way)
const SLACK = [1, 0.8, 0.65, 0.5, 0.4, 0.3], LAP_SLACK = 0.2, LITTLE_SLACK = 0.8;
const BIG_SLACK = [1, 0.55, 0.35, 0.2, 0.1, 0.05];
const LUCK = 0.08;  // the chance of an unlucky round in Big mode (it never counts toward losing the beach)
import { Coach } from './coach.js';
import { Helpers } from './helpers.js';

const MODES = {
  little: { reaction: 1.6, margin: [1.9, 1.05], minD: 0.8, cruise: [3.2, 4.0], walk: [1.3, 1.7], walkChance: 0.35, toggle: 1.8, rubber: 0.85, win: 0.08, loss: 0.18, mercy: 1.5, mercy1: 0.8, spot: [0.6, 0.35] },
  // Big: a tighter head start that climbs faster with each catch (win) and gives less back for a loss, so a kid who
  // keeps winning soon meets gulls that make them find the quick way
  big:    { reaction: 0.7, margin: [1.9, 0.62], minD: 0.3, cruise: [4.0, 5.6], walk: [1.7, 2.2], walkChance: 0.5, toggle: 1.1, rubber: 0, win: 0.09, loss: 0.15, mercy: 1.2, mercy1: 0.4, spot: [0.28, 0.18] },
};

export class Game {
  constructor({ scene, world, grid, kid, audio, hud, fx }) {
    this.scene = scene; this.world = world; this.grid = grid; this.kid = kid; this.audio = audio; this.hud = hud; this.fx = fx;
    this.mode = 'little';
    this.d = 0.3;                // how tricky the gulls are, 0..1
    this.beach = 0;              // which hand-made beach (the last one for a made-up level)
    this.n = 0;                  // the level number, from 0 (shown as n + 1)
    this.run = 1;                // the seed of this game's made-up levels (kept in the save)
    this.visit = 0;              // how many times in a row this level has been loaded (a lost beach comes back new)
    this.onLevel = null;         // called with each new level (the save)
    this.gulls = [];
    this.item = { m: null, pos: new THREE.Vector3(), state: 'none', t: 0, shape: 0 };
    this.kidScore = 0; this.streak = 0;
    this.phase = 'idle';         // idle | round | after | beachEnd | over
    this.wait = 0;
    this.lastSpot = null;
    this.hints = [];
    this.tapped = false;
    this.running = false;        // starts on the first touch
    this.coach = new Coach();
    this.tut = { active: false, done: new Set(), step: null, round: 0 };
    this.poop = new Poop(scene, world, audio, fx);
    this.tier = tierFor(0);
    this.assist = 0;             // extra head start (seconds) after beaches lost even at the easiest
    this.help = new Helpers(this);  // the kid's bag: pinwheel, umbrella, chips (helpers.js)
  }

  // ---------------------------------------------------------------- the how-to on First Beach
  get paused() { return !!this.tut.step; }
  // true while the how-to waits for one particular tap (the umbrella), so taps on the sand do nothing
  get waitsForToggle() { return !!this.wantToggle; }
  // which kind of thing the how-to wants tapped: umbrella, bridge or gate
  get wantToggle() {
    const id = this.tut.step && this.tut.step.id;
    return id === 'umbrella' || id === 'shield' || id === 'diveShield' ? 'umbrella' : id === 'bridge' || id === 'gate' ? id : null;
  }
  // the next new thing on this beach to show, the first time it turns up (one stop before an item, never two at once)
  nextIntro() {
    const L = this.level, done = this.tut.done, w = this.world;
    const at = (x, z, up = 0.8) => { const v = new THREE.Vector3(x, Math.max(w.heightAt(x, z), 0) + up, z); return () => v; };
    const thing = (k) => L.things.find((t) => t.t === k);
    const tog = (k) => w.toggles.find((t) => t.kind === k && !t.on);
    const list = [];
    if (thing('castle')) { const c = thing('castle'); list.push(['castle', at(c.x, c.z)]); }
    if (L.stream && tog('bridge')) { const b = tog('bridge'); list.push(['bridge', at(b.tapX ?? b.x, b.tapZ ?? b.z, b.tapY || 0.3)]); }
    if (L.fence && tog('gate')) { const g = tog('gate'); list.push(['gate', at(g.x, g.z, g.tapY || 0.4)]); }
    if (thing('palm')) { const c = thing('palm'); list.push(['palm', at(c.x, c.z, 1.6)]); }
    if (thing('lifeguard')) { const c = thing('lifeguard'); list.push(['lifeguard', at(c.x, c.z, 1.4)]); }
    if (L.pools) { const p = L.pools[0]; list.push(['pool', at(p.x, p.z, 0.1)]); }
    if (L.mud) { const p = L.mud[0]; list.push(['mud', at(p.x, p.z, 0.1)]); }
    if (L.shallows) { const p = L.shallows[0]; list.push(['wade', at(p.x, p.z, 0.05)]); }
    if (L.walks) { const q = L.walks[0].pts, a = q[0], b = q[1]; list.push(['boardwalk', at((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.15)]); }
    if (L.soft) { const p = L.soft[0]; list.push(['dune', at(p.x, p.z, 0.2)]); }
    if (L.wind) list.push(['wind', () => (this.gulls[0] ? this.gulls[0].pos : null)]);
    // something new in the kid's bag: the spotlight goes on its button
    for (const id of this.help.unlocked(this.n)) list.push([id, () => this.help.screenOf(id)]);
    return list.find(([id]) => !done.has(id));
  }
  // true while a how-to stop waits for a tap on a gull
  get waitsForGull() { return !!this.tut.step && this.tut.step.id === 'shoo'; }
  // a tip that has only just come up: taps and drags are ignored for a moment so it is always seen and read out,
  // not wiped away by a finger that was already tapping or dragging when it appeared
  get tipFresh() { return !!this.tut.step && this.tut.step.id !== 'walk' && (this.tut.shown || 0) < TIP_HOLD; }   // (the very first tip waits for the first touch)
  // always: a how-to stop for a new idea on a later beach (not only during First Beach's how-to)
  teach(id, target, always = false) {
    if (!(this.tut.active || always) || this.tut.done.has(id) || this.tut.step || (always && !this.running)) return false;
    if (this.phase === 'beachEnd' || this.endKind) return false;   // never in the middle of a win or loss: it comes back next time
    this.tut.step = { id, target };
    this.tut.shown = 0;
    this.coach.show(id, target);
    this.audio.tap();
    return true;
  }
  learned(...ids) {
    const s = this.tut.step;
    if (!s || !ids.includes(s.id)) return;
    this.tut.done.add(s.id);
    this.tut.step = null;
    this.coach.hide();
  }
  // a tip that has been up a while: any tap answers it (see TIP_ANY)
  get tipStale() { return !!this.tut.step && this.tut.step.id !== 'walk' && (this.tut.shown || 0) >= TIP_ANY; }
  skipTip() { const s = this.tut.step; if (s) this.learned(s.id); }
  // something went wrong in a frame: never leave the game held on a tip
  recover() { this.tut.step = null; this.coach.hide(); }
  // a tap that walks the kid somewhere
  onWalk() { this.learned('walk', 'item', 'mine', 'walker', 'poop', 'blocker', 'castle', 'palm', 'lifeguard', 'pool', 'wind', 'mud', 'wade', 'boardwalk', 'dune', 'dive', 'diveShield'); }
  // the grown-up panel: forget which tips have been seen, so the how-to and every first-time tip show again
  replayTips() { this.tut.done.clear(); this.tut.step = null; this.coach.hide(); }
  resetHowTo() { this.tut.done.clear(); this.tut.step = null; this.coach.hide(); }

  get M() { return MODES[this.mode]; }
  get level() { return this.L || LEVELS[this.beach]; }

  setMode(m) { if (MODES[m]) { this.mode = m; } }

  // a fresh game: a new seed for the made-up levels, and First Beach's how-to again
  newRun(seed = Math.floor(Math.random() * 2 ** 31)) { this.run = seed >>> 0 || 1; this.d = 0.3; this.assist = 0; this.resetHowTo(); this.L = null; }

  // level n: one of the six hand-made beaches, shuffled (vary.js), or after them a made-up one (levelgen.js)
  loadBeach(n) {
    n = Math.max(0, Math.floor(n));
    this.visit = n === this.n && this.L ? this.visit + 1 : 0;
    this.n = n;
    this.beach = Math.min(n, LEVELS.length - 1);
    const little = this.mode === 'little';
    const howTo = n === 0 && ['walk', 'item', 'mine', 'umbrella', 'walker'].some((id) => !this.tut.done.has(id));
    let L, made = null;
    if (n < HANDMADE) {
      // a fresh version of the beach every time it loads (see vary.js)
      L = vary(LEVELS[n], { beach: n, lap: 0, little, teaching: howTo, coast: (x, z, m) => World.prototype.coast.call({ flip: m }, x, z) });
    } else {
      made = (this.pre && this.pre.take(n, this.run, this.visit, little)) || makeLevel(n, { run: this.run, visit: this.visit, little });
      L = made.L;
    }
    this.L = L; this.made = made;
    this.tier = tierFor(n, !little);
    this.poop.clear();
    this.world.load(L);
    this.help.reset(n);
    if (this.details) this.details.reset();   // footprints, feathers and the crab (details.js)
    if (made) this.grid.adopt(made.grid);   // the level maker already worked out the sand when it checked the beach
    this.grid.rebuild();
    this.kid.place(L.kid.x, L.kid.z);
    for (const g of this.gulls) g.dispose(this.scene);
    const extra = L.mirrored ? EXTRA_GULLS.map((p) => ({ x: p.z, z: p.x })) : EXTRA_GULLS;
    const starts = L.gulls.concat(extra).slice(0, Math.max(3, this.tier.gulls));
    this.gulls = starts.map((p, k) => new Gull(this.scene, k, { x: p.x * 0.82, z: p.z * 0.82 }, this.audio, this.grid));
    this.gulls.forEach((g) => this.nextPoop(g, true));
    this.tut.step = null; this.coach.hide();
    this.tut.active = howTo;
    this.tut.round = 0;
    this.clearItem();
    this.kidScore = 0; this.streak = 0;
    this.hud.score(0, 0); this.hud.level(n + 1);
    this.audio.setWind(!!L.wind);
    this.makeHints();
    this.phase = 'after'; this.wait = 1.2;
    if (this.onLevel) this.onLevel(n);
    this.prefetch();
  }
  // start working out the beaches that may come next: the next level, and this one again in case the gulls win it
  prefetch() {
    if (this.pre === undefined) this.pre = typeof Worker === 'undefined' ? null : new Prefetch();
    if (!this.pre) return;
    const little = this.mode === 'little';
    if (this.n + 1 >= HANDMADE) this.pre.ask(this.n + 1, this.run, 0, little);
    if (this.n >= HANDMADE) this.pre.ask(this.n, this.run, this.visit + 1, little);
  }

  // ---------------------------------------------------------------- the item
  clearItem() {
    const it = this.item;
    if (it.m) { this.scene.remove(it.m.root); this.scene.remove(it.m.shadow); it.m.dispose(); }
    it.m = null; it.state = 'none';
  }

  pickSpot() {
    const L = this.level, s = L.spawn, kid = this.kid.pos, grid = this.grid, w = this.world;
    // on a beach with slow and fast ground, most items go where the quick way round beats the straight way by the
    // most (out of a few good spots), so the route matters; the rest are anywhere
    const big = this.mode === 'big' && this.tier.n >= 1;
    const want = this.terrain && !this.tut.active && Math.random() < (big ? 0.92 : 0.8) ? (big ? 9 : 6) : 1;
    const found = [];
    // one search out from the kid serves every spot tried (the shortest way, and the quick way when it matters)
    const fromKid = grid.flood(kid.x, kid.z, grid.best);
    let fastFromKid = null;
    for (let tries = 0; tries < 160 && found.length < want; tries++) {
      const x = (Math.random() * 2 - 1) * 6.4, z = (Math.random() * 2 - 1) * 6.4;
      if (!grid.free(x, z, grid.best) || w.coast(x, z) < 0.9) continue;
      if (s.prefer && Math.random() < (s.preferChance || 0) && !s.prefer(x, z) && tries < 120) continue;
      const straight = Math.hypot(x - kid.x, z - kid.z);
      if (straight < s.near || straight > s.far) continue;
      if (this.lastSpot && Math.hypot(x - this.lastSpot[0], z - this.lastSpot[1]) < 2) continue;
      if (tries < 130 && this.gulls.some((g) => Math.hypot(x - g.pos.x, z - g.pos.z) < 2.6)) continue;   // not right under a gull
      if (w.toggles.some((t) => t.kind === 'umbrella' && Math.hypot(x - t.x, z - t.z) < 1.6)) continue;
      if (w.speedAt(x, z) < 0.95 && tries < 140) continue;   // not sitting in the mud or the water
      const p = grid.routeFrom(fromKid, x, z);
      if (!p) continue;
      const end = p[p.length - 1];
      if (Math.hypot(end[0] - x, end[1] - z) > 0.2) continue;
      let gap = 0;
      if (want > 1) {
        fastFromKid = fastFromKid || grid.flood(kid.x, kid.z, grid.best, true);
        gap = grid.pathTime(kid.x, kid.z, p) - grid.pathTime(kid.x, kid.z, grid.routeFrom(fastFromKid, x, z));
      }
      found.push({ x, z, gap });
    }
    if (found.length) {
      const best = found.reduce((a, b) => (b.gap > a.gap ? b : a));
      return best.gap > (big ? 0.4 : 0.6) ? [best.x, best.z] : [found[0].x, found[0].z];
    }
    const f = grid.nearestFree(0, 0, grid.best);
    return f || [0, 0];
  }

  // an unlucky round (Big mode only): the item pops up right beside a gull that is already standing on the sand
  luckSpot() {
    const M = this.mode, s = this.level.spawn, kid = this.kid.pos, grid = this.grid, w = this.world;
    if (M !== 'big' || this.tut.active || this.tier.n < 2 || this.streak >= 2 || this.lastLuck || Math.random() > LUCK) return null;
    // a gull on the sand, or gliding about over it, that happens to be right by where the item pops up
    const gs = this.gulls.filter((g) => g.state === 'roam' && g.spinT <= 0 && !g.carrying && w.coast(g.pos.x, g.pos.z) > 0.8 &&
      (g.walking || g.pos.y - w.groundAt(g.pos.x, g.pos.z) < 2.5));
    if (!gs.length) return null;
    const g = gs[Math.floor(Math.random() * gs.length)];
    for (let tries = 0; tries < 40; tries++) {
      const a = Math.random() * Math.PI * 2, r = 0.8 + Math.random() * 0.7;
      const x = g.pos.x + Math.cos(a) * r, z = g.pos.z + Math.sin(a) * r;
      if (!grid.free(x, z, grid.best) || w.coast(x, z) < 0.9 || w.speedAt(x, z) < 0.95) continue;
      if (Math.hypot(x - kid.x, z - kid.z) < s.near) continue;
      if (w.toggles.some((t) => t.kind === 'umbrella' && Math.hypot(x - t.x, z - t.z) < 1.6)) continue;
      return { x, z, g };
    }
    return null;
  }
  // how much of the shortest-way-through-the-mud time is still forgiven on this beach
  get slack() {
    if (this.tut.active) return 1;
    const big = this.mode === 'big';
    // made-up levels: Big forgives a little of the slow way at first, then none from level 19; Little the usual
    let s = this.n < HANDMADE ? (big ? BIG_SLACK : SLACK)[this.n] : (big ? Math.max(0, 0.15 - 0.0125 * (this.n - HANDMADE + 1)) : LAP_SLACK);
    if (!big) s = Math.max(s, LITTLE_SLACK);
    if (this.streak === 2) s = Math.min(1, s + (big ? 0.15 : 0.3));     // one more and the gulls win the beach: forgive more
    return s;
  }
  get terrain() { const L = this.level; return !!(L.mud || L.shallows || L.soft || L.walks); }

  spawn() {
    this.clearItem();
    const it = this.item;
    const luck = this.luckSpot();
    this.luck = luck ? luck.g : null;
    this.lastLuck = !!luck;
    const [x, z] = luck ? [luck.x, luck.z] : this.pickSpot();
    this.lastSpot = [x, z];
    it.shape = (it.shape + 1 + Math.floor(Math.random() * (ITEM_SHAPE_COUNT - 1))) % ITEM_SHAPE_COUNT;
    it.m = itemModel(it.shape);
    it.m.mat.color.setHSL(Math.random(), 0.85, 0.62);
    it.m.mat.emissive.copy(it.m.mat.color).multiplyScalar(0.35);
    this.scene.add(it.m.root); this.scene.add(it.m.shadow);
    it.ground = this.world.groundAt(x, z);
    it.pos.set(x, it.ground + 0.35, z);
    it.state = 'pop'; it.t = 0;
    it.m.root.scale.setScalar(0.01);
    it.m.root.position.copy(it.pos);
    it.m.shadow.position.set(x, it.ground + 0.014, z);
    this.audio.pop();
    this.fx.ring(x, it.ground + 0.03, z);

    // ---- the hidden head start
    const M = this.M, d = this.d, grid = this.grid, kid = this.kid.pos;
    // two ways there: the shortest (what a tap on the item walks) and the quickest (round the mud, along a boardwalk)
    const reaches = (p) => p && Math.hypot(p[p.length - 1][0] - x, p[p.length - 1][1] - z) < 0.3;
    const closed = this.world.toggles.filter((t) => (t.kind === 'bridge' || t.kind === 'gate') && !t.on).length || 1;
    let len, toggles = 0, naive;
    const now = grid.path(kid.x, kid.z, x, z);
    if (reaches(now)) { len = grid.length(kid.x, kid.z, now); naive = grid.pathTime(kid.x, kid.z, now) / KID_SPEED; }
    else {
      const p = grid.path(kid.x, kid.z, x, z, grid.best);
      len = grid.length(kid.x, kid.z, p);
      toggles = closed;
      naive = grid.pathTime(kid.x, kid.z, p) / KID_SPEED + M.toggle * toggles;
    }
    let quick = naive;
    if (this.terrain) {
      const a = grid.fastPath(kid.x, kid.z, x, z);
      if (reaches(a)) quick = Math.min(quick, grid.pathTime(kid.x, kid.z, a) / KID_SPEED);
      if (this.world.toggles.some((t) => (t.kind === 'bridge' || t.kind === 'gate') && !t.on)) {
        const b = grid.fastPath(kid.x, kid.z, x, z, grid.best);
        if (reaches(b)) quick = Math.min(quick, grid.pathTime(kid.x, kid.z, b) / KID_SPEED + M.toggle * closed);
      }
    }
    const slack = this.slack;
    const kidETA = M.reaction + quick + (naive - quick) * slack;
    // later beaches: the gulls are a bit quicker (half as much in Little mode)
    const faster = 1 + (this.tier.speed - 1) * (this.mode === 'little' ? 0.5 : 1);
    this.cruise = THREE.MathUtils.lerp(M.cruise[0], M.cruise[1], d) * faster;
    const walkSpeed = THREE.MathUtils.lerp(M.walk[0], M.walk[1], d) * faster;
    const tutRound = this.tut.active ? ++this.tut.round : 0;
    // the how-to shows a walking gull from the third item on, until one has landed while the child watched
    const showWalker = tutRound >= 3 && !this.tut.done.has('walker');
    this.planGulls(x, z, walkSpeed, tutRound, showWalker);
    // the fair time: nobody gets there before it
    const margin = THREE.MathUtils.lerp(M.margin[0], M.margin[1], d) * (this.mode === 'big' ? 1 - Math.min(0.18, 0.03 * this.tier.n) : 1);
    let T = kidETA * margin;
    // a gull may go and stand in the way (it is not racing this time, and the kid gets a little extra for it)
    const blocker = tutRound ? null : this.pickBlocker(x, z, now || grid.path(kid.x, kid.z, x, z, grid.best));
    if (blocker) T += 0.4;
    // the gulls' count carries over catches (first to 3), so the help grows with it: a little once they have one,
    // more when one more grab would win them the beach
    if (this.streak === 2) T += M.mercy; else if (this.streak === 1) T += M.mercy1;
    T += this.assist;
    if (tutRound === 1) T += 6;              // the how-to: the first item is the kid's for sure
    else if (tutRound === 2) T += 1.5;
    else if (showWalker) T += 2.5;
    const etas = this.gulls.map((g) => (g === blocker ? 99 : g.timeLeft(it, this.cruise) + 0.6));
    this.spotAt = etas.map((e, k) => (this.gulls[k] === this.luck ? 0 : THREE.MathUtils.clamp(T - e, M.minD, 9)));
    for (const g of this.gulls) { g.flyScale = 1; g.walkScale = 1; g.fixedSpot = false; }
    if (tutRound >= 2) this.teachingGull(T, etas, showWalker, walkSpeed);
    // they never all spot it in the same moment: one goes first, the others a beat or two later
    const order = this.spotAt.map((s, k) => k).sort((a, b) => this.spotAt[a] - this.spotAt[b]);
    // (Big mode, later beaches: they work as a gang, the next ones close behind the first)
    const gang = this.mode === 'big' ? Math.max(0.35, 1 - 0.12 * this.tier.n) : 1;
    order.forEach((k, n) => { if (n && this.gulls[k] !== this.luck) this.spotAt[k] += n * (0.3 + Math.random() * 0.5) * gang; });
    // the gulls keep roaming while they wait, so what counts is when each would arrive: it spots the item just in time
    // for that, from wherever it has wandered to by then (and never wanders closer than it started)
    this.arriveAt = this.spotAt.map((s, k) => s + etas[k]);
    // but they are quick to see it: every gull shouts MINE! within a moment or two and sets off, and the fairness
    // comes from how they get there (a slower glide, a circle overhead to size it up), not from gulls that dawdle
    const byArrive = this.gulls.map((g, k) => k).sort((a, b) => this.arriveAt[a] - this.arriveAt[b]);
    this.reactAt = [];
    byArrive.forEach((k, n) => { this.reactAt[k] = M.spot[0] + Math.random() * 0.15 + n * (M.spot[1] + Math.random() * 0.2); });
    if (this.luck) this.reactAt[this.gulls.indexOf(this.luck)] = 0.25;
    this.gulls.forEach((g) => {
      g.keepOff = Math.hypot(g.pos.x - x, g.pos.z - z);
      if (g.wp && Math.hypot(g.wp.x - x, g.wp.z - z) < Math.max(2.5, g.keepOff)) g.wp = null;
    });
    const D = Math.min(...this.spotAt), gullETA = Math.min(...etas);
    this.roundT = 0;
    this.phase = 'round';
    for (const g of this.gulls) g.hoverT = 0;
    this.debug = { kidETA: +kidETA.toFixed(2), gullETA: +gullETA.toFixed(2), D: +D.toFixed(2), d: +d.toFixed(2), toggles,
      naive: +naive.toFixed(2), quick: +quick.toFixed(2), slack, luck: !!this.luck,
      walkers: this.gulls.filter((g) => g.plan.walk).length, gulls: this.gulls.length, tier: this.tier.n, blocker: !!blocker };
  }

  // ---------------------------------------------------------------- gull tricks and kid answers
  // one gull goes to stand in the kid's way, partway along the kid's route, if it can get there in time
  pickBlocker(x, z, route) {
    const b = this.tier.block * (this.mode === 'little' ? 0.6 : 1);
    if (!b || Math.random() > b || !route || route.length < 3 || this.gulls.length < 4) return null;
    const kid = this.kid.pos;
    const total = this.grid.length(kid.x, kid.z, route);
    if (total < 3.5) return null;
    // a spot about 40 to 55 percent of the way along the route
    let acc = 0, px = kid.x, pz = kid.z, at = null;
    const want = total * (0.4 + Math.random() * 0.15);
    for (const q of route) { acc += Math.hypot(q[0] - px, q[1] - pz); px = q[0]; pz = q[1]; if (acc >= want) { at = q; break; } }
    if (!at || !this.grid.free(at[0], at[1])) return null;
    const kidT = (acc / KID_SPEED) + this.M.reaction * 0.5;
    let best = null, bt = 1e9;
    for (const g of this.gulls) {
      if (g.spinT > 0 || g.state !== 'roam' || g === this.luck) continue;
      const t = Math.hypot(at[0] - g.pos.x, at[1] - g.pos.z) / (this.cruise * 0.9) + 0.8;
      if (t < kidT - 0.4 && t < bt) { bt = t; best = g; }
    }
    if (best) { best.plan = { walk: false }; best.blockAt(at[0], at[1], this.world); }
    return best;
  }

  // when the next drop comes for this gull, and whether it will be aimed
  nextPoop(g, first = false) {
    const rate = this.tier.poop * (this.mode === 'little' ? 0.55 : 1);
    g.poopT = rate ? (60 / rate) * (first ? 0.3 + Math.random() : 0.6 + Math.random() * 0.8) : 1e9;
    g.aimNext = Math.random() < this.tier.aim * (this.mode === 'little' ? 0.5 : 1);
    g.aimWait = 0; g.bomb = false; g.poopArmed = false;
  }
  poopTick(g, dt) {
    if (!this.tier.poop || this.tut.active) return;
    const flying = !g.walking && (g.state === 'roam' || g.state === 'chase') && !g.carrying;
    if (g.spinT > 0 || !flying) { if (g.poopArmed) this.nextPoop(g); return; }
    if (g.poopArmed) {
      if (g.windT > 0) return;
      this.poop.drop(g.pos.x, g.pos.y - 0.15, g.pos.z, g.vx * 0.6, g.vz * 0.6, g.pan || 0);
      this.nextPoop(g);
      return;
    }
    g.poopT -= dt;
    if (g.poopT > 0) return;
    const h = g.pos.y - Math.max(this.world.heightAt(g.pos.x, g.pos.z), 0);
    if (h < 1.0) return;
    const fall = Poop.fallTime(h), wind = 0.45, t = fall + wind;
    const lx = g.pos.x + g.vx * wind + g.vx * 0.6 * fall, lz = g.pos.z + g.vz * wind + g.vz * 0.6 * fall;
    const kid = this.kid, kv = kid.moving ? kid.speed : 0;
    const kx = kid.pos.x + Math.sin(kid.heading) * kv * t, kz = kid.pos.z + Math.cos(kid.heading) * kv * t;
    const it = this.item;
    let go = false;
    if (g.aimNext) {
      // a cheeky aimed one: wait for the moment the drop would land where the kid is going
      if (Math.hypot(lx - kx, lz - kz) < 0.45) go = true;
      else {
        g.aimWait += dt;
        if (g.state === 'roam' && !g.bomb && this.tier.n >= 3 && g.aimWait > 0.5) { g.bomb = true; g.wp = null; }   // a poop run
        if (g.aimWait > 6) this.nextPoop(g);
      }
    } else if (this.world.heightAt(lx, lz) > 0.05 && Math.hypot(lx - kx, lz - kz) > 1.0 && Math.hypot(lx - kid.pos.x, lz - kid.pos.z) > 1.0 &&
      !(it.m && Math.hypot(lx - it.pos.x, lz - it.pos.z) < 0.8)) go = true;
    else g.poopT = 0.3;
    if (go) { g.poopArmed = true; g.windT = wind; this.audio.hmm(g.pan || 0); }
  }

  // a helper frightened or distracted gull g: it gets to the item this much later than it was going to
  delayGull(g, sec) {
    const k = this.gulls.indexOf(g);
    if (k < 0 || this.phase !== 'round' || !this.arriveAt) return;
    this.arriveAt[k] += sec;
  }

  // the kid lost a moment to poop or a gull in the way: give some of it back to the gulls' waiting time
  setback(sec) {
    if (this.phase !== 'round' || !this.arriveAt) return;
    const f = this.mode === 'little' ? 1 : 0.5;
    this.gulls.forEach((g, k) => { if (g.state === 'roam' || (g.state === 'chase' && g.paced && !g.diving)) this.arriveAt[k] += sec * f; });
  }

  // a tap near a gull on the screen: shoo it (from The Stream on). Returns true if a gull was shooed.
  get canShoo() { return this.tier.shoo || this.waitsForGull; }
  gullAt(sx, sy, camera, w, h, radius) {
    let best = null, bd = radius;
    const v = new THREE.Vector3();
    for (const g of this.gulls) {
      if (g.state === 'away' || g.state === 'cheer') continue;
      v.set(g.pos.x, g.pos.y + 0.1, g.pos.z).project(camera);
      const d = Math.hypot((v.x * 0.5 + 0.5) * w - sx, (-v.y * 0.5 + 0.5) * h - sy);
      if (d < bd) { bd = d; best = g; }
    }
    return best;
  }
  shoo(g) {
    if (!this.canShoo || (g.shooAt && this.clock - g.shooAt < 2.5)) return false;
    if (this.paused && !this.waitsForGull) return false;
    g.shooAt = this.clock;
    let dx = g.pos.x - this.kid.pos.x, dz = g.pos.z - this.kid.pos.z;
    if (Math.hypot(dx, dz) < 0.1) { dx = Math.random() - 0.5; dz = Math.random() - 0.5; }
    if (g.state === 'block') { g.state = 'roam'; g.roamWalkT = 0.5; }
    if (g.spinOut(dx, dz, 'shoo')) { this.audio.tap(); this.learned('shoo', 'blocker'); return true; }
    return false;
  }

  // nobody passes through anybody: a gull the kid walks into, or two gulls that meet, spin out
  contacts() {
    const kid = this.kid;
    for (const g of this.gulls) {
      if (g.spinT > 0 || g.carrying || g.state === 'away' || g.state === 'cheer') continue;
      if (g.pos.y - this.world.groundAt(g.pos.x, g.pos.z) > 1.0) continue;      // over the kid's head
      const dx = g.pos.x - kid.pos.x, dz = g.pos.z - kid.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.4) {
        const ux = d > 1e-3 ? dx / d : 1, uz = d > 1e-3 ? dz / d : 0;
        const nx = kid.pos.x + ux * 0.45, nz = kid.pos.z + uz * 0.45;
        if (!g.walking || this.grid.free(nx, nz)) { g.pos.x = nx; g.pos.z = nz; }
        if (g.state === 'block') { g.state = 'roam'; g.roamWalkT = 0.8; }
        g.spinOut(ux, uz, 'bump');
        this.audio.bonk(g.pan || 0);
      }
    }
    for (let i = 0; i < this.gulls.length; i++) for (let j = i + 1; j < this.gulls.length; j++) {
      const a = this.gulls[i], b = this.gulls[j];
      if (a.carrying || b.carrying || Math.abs(a.pos.y - b.pos.y) > 0.35) continue;
      const dx = b.pos.x - a.pos.x, dz = b.pos.z - a.pos.z, d = Math.hypot(dx, dz);
      if (d >= 0.38) continue;
      const ux = d > 1e-3 ? dx / d : 1, uz = d > 1e-3 ? dz / d : 0, push = (0.4 - d) / 2;
      const move = (g, s) => { const nx = g.pos.x + ux * push * s, nz = g.pos.z + uz * push * s; if (!g.walking || this.grid.free(nx, nz)) { g.pos.x = nx; g.pos.z = nz; } };
      move(a, -1); move(b, 1);
      const rel = Math.hypot(a.vx - b.vx, a.vz - b.vz);
      if (rel > 1.0 || a.state === 'chase' || b.state === 'chase') {
        const hit = a.spinOut(-ux, -uz, 'bump') | b.spinOut(ux, uz, 'bump');
        if (hit) this.audio.bonk(((a.pan || 0) + (b.pan || 0)) / 2);
      }
    }
  }

  // the how-to wants the child to see a gull shout "MINE!" (and later land and walk) before the item is gone, so one
  // gull sets off at once, and goes slower to make up for it: it still does not get there before the fair time T.
  teachingGull(T, etas, showWalker, walkSpeed) {
    let k = showWalker ? this.gulls.findIndex((g) => g.plan.walk) : -1;
    if (k < 0 && !this.tut.done.has('mine')) k = etas.indexOf(Math.min(...etas));
    if (k < 0) return;
    const g = this.gulls[k], p = g.plan, start = 0.3;
    this.spotAt[k] = start;
    g.fixedSpot = true;
    if (p.walk && p.fromGround) {
      g.walkScale = THREE.MathUtils.clamp(p.walkLen / Math.max(0.5, T - start) / walkSpeed, 0.35, 1);
    } else if (p.walk) {
      // fly in briskly so it lands while the child is still on the way, then waddle slowly
      g.flyScale = 1.5;
      const flyT = Math.hypot(p.land[0] - g.pos.x, p.land[1] - g.pos.z) / (this.cruise * 1.5) + 0.6;
      const walkT = Math.max(0.5, T - start - flyT);
      g.walkScale = THREE.MathUtils.clamp(p.walkLen / walkT / walkSpeed, 0.35, 1);
    } else {
      const flyT = Math.hypot(this.item.pos.x - g.pos.x, this.item.pos.z - g.pos.z) / this.cruise;
      g.flyScale = THREE.MathUtils.clamp(flyT / Math.max(0.5, T - start), 0.35, 1);
    }
  }

  // which gulls walk this round, and where they land
  planGulls(x, z, walkSpeed, tutRound, showWalker) {
    const M = this.M;
    this.toItem = this.grid.flood(x, z);   // one search out from the item serves every gull's walk in
    const cands = this.gulls.map((g) => (g.walking && this.groundPlan(g, x, z, walkSpeed)) || this.walkPlan(g, x, z, walkSpeed));
    this.toItem = null;
    for (const g of this.gulls) g.plan = { walk: false };   // (a gull on the sand stays there until it spots)
    if (tutRound === 1 || tutRound === 2) return;           // the how-to keeps it simple at first
    const ks = this.gulls.map((g, k) => k).sort(() => Math.random() - 0.5);
    if (showWalker) {                                       // the how-to: one walker, to show it
      const k = ks.find((k) => cands[k]);
      if (k !== undefined) this.gulls[k].plan = cands[k];
      return;
    }
    for (const k of ks) {
      if (!cands[k]) continue;
      // a gull already on its feet nearby usually just walks over; a flying one sometimes lands to walk the last bit
      if (Math.random() < (cands[k].fromGround ? 0.75 : M.walkChance)) this.gulls[k].plan = cands[k];
    }
    // some of the flying ones dive for it (Little mode: fewer)
    const dive = (this.tier.dive || 0) * (this.mode === 'little' ? 0.6 : 1);
    for (const g of this.gulls) if (!g.plan.walk && !g.walking && Math.random() < dive) g.plan.dive = true;
  }

  // a walking plan for a gull already standing on the sand: straight from where it is, if it is not too far
  groundPlan(g, x, z, walkSpeed) {
    const path = this.toItem ? this.grid.routeTo(this.toItem, g.pos.x, g.pos.z) : this.grid.path(g.pos.x, g.pos.z, x, z);
    if (!path || !path.length) return null;
    const end = path[path.length - 1];
    if (Math.hypot(end[0] - x, end[1] - z) > 0.3) return null;
    const walkLen = this.grid.length(g.pos.x, g.pos.z, path);
    if (walkLen > 7) return null;
    return { walk: true, fromGround: true, path, walkLen, straight: Math.hypot(x - g.pos.x, z - g.pos.z), walkSpeed };
  }

  // a walking plan for one gull: land on open sand a few steps short of the item, on the side the gull comes from,
  // then the path from there. null if there is no way to walk there (water between, the fence closed).
  walkPlan(g, x, z, walkSpeed) {
    const grid = this.grid, w = this.world;
    const L = Math.hypot(g.pos.x - x, g.pos.z - z);
    const ux = (g.pos.x - x) / L, uz = (g.pos.z - z) / L;
    for (const r of [4, 3.5, 4.5, 3, 5, 2.5, 5.5]) {
      for (const side of [0, 0.35, -0.35]) {
        // a little to either side of the straight line if the straight-line spot is no good
        const c = Math.cos(side), s = Math.sin(side);
        const lx = x + (ux * c - uz * s) * r, lz = z + (uz * c + ux * s) * r;
        if (!grid.free(lx, lz) || w.coast(lx, lz) < 0.5) continue;
        if (w.gullBlocks.some((b) => b.on() && Math.hypot(lx - b.x, lz - b.z) < b.r + 0.3)) continue;
        const path = this.toItem ? grid.routeTo(this.toItem, lx, lz) : grid.path(lx, lz, x, z);
        if (!path || !path.length) continue;
        const end = path[path.length - 1];
        if (Math.hypot(end[0] - x, end[1] - z) > 0.3) continue;
        const walkLen = grid.length(lx, lz, path);
        if (walkLen > 8) continue;
        return { walk: true, land: [lx, lz], path, walkLen, walkSpeed };
      }
    }
    return null;
  }

  // a gull reached the item first
  grab(g) {
    if (this.item.state !== 'ready') return;
    const it = this.item;
    it.state = 'taken';
    g.carrying = it.m.root;
    it.m.shadow.visible = false;
    g.takeOff();
    g.state = 'away';
    g.say('MINE!');
    setTimeout(() => this.audio.laugh(g.voice, g.pan || 0, g.i), 450);
    for (const o of this.gulls) if (o !== g && (o.state === 'chase' || o.state === 'roam' || o.state === 'block')) o.goHome();
    this.kid.stop();
    const unlucky = !!this.luck;
    this.kid.setMood(unlucky ? 'shrug' : 'wave', 1.6);   // an unlucky one: oh well!
    if (!unlucky) { this.streak++; this.d = Math.max(0, this.d - this.M.loss); }   // bad luck never counts toward losing the beach
    this.hud.score(this.kidScore, this.streak);
    this.phase = 'after';
    if (this.streak >= 3) {
      this.wait = 3.2;
      this.endKind = 'lost';
      setTimeout(() => this.audio.beachLost(), 900);
    } else this.wait = 2.4;
  }

  // the kid reached it first
  caught() {
    const it = this.item;
    it.state = 'held';
    it.m.shadow.visible = false;
    this.kid.stop();
    this.kid.holding = it.m.root;
    this.kid.setMood('cheer', 1.3);
    this.audio.catchIt();
    this.fx.burst(it.pos.x, it.pos.y + 0.6, it.pos.z, 26);
    for (const g of this.gulls) if (g.state === 'chase' || g.state === 'roam' || g.state === 'block') {
      if (g.state === 'chase') { g.goHome(); if (Math.random() < 0.5) setTimeout(() => this.audio.gullCall(g.voice * 0.9, g.pan || 0, 0.5, g.i), 300); }
    }
    this.kidScore++;
    this.d = Math.min(1, this.d + this.M.win);
    this.hud.score(this.kidScore, this.streak);   // the gulls keep what they have (first to 3)
    this.phase = 'after';
    if (this.kidScore >= 3) {
      this.wait = 3.6; this.endKind = 'won';
      setTimeout(() => { this.audio.beachWon(); this.kid.setMood('dance', 2.4); this.fx.burst(this.kid.pos.x, this.kid.pos.y + 1, this.kid.pos.z, 60); }, 1200);
      for (const g of this.gulls) setTimeout(() => { g.takeOff(); g.state = 'cheer'; }, 1400);
    } else this.wait = 2.0;
  }

  // ---------------------------------------------------------------- taps on bridges, gates and umbrellas
  // returns the toggle under a screen ray, or null
  toggleAt(ray) {
    let best = null, bd = 1e9;
    const p = new THREE.Vector3();
    for (const t of this.world.toggles) {
      let r = t.tapR;
      if (t.kind === 'bridge' || t.kind === 'gate') { if (t.on) continue; }   // once down or open they stay that way
      if (t.kind === 'umbrella' && !t.on) r = 0.75;
      p.set(t.tapX ?? t.x, t.y + (t.kind === 'umbrella' ? (t.on ? 2.3 : 1.4) : t.tapY), t.tapZ ?? t.z);
      const d = ray.distanceToPoint(p);
      if (d < r && d < bd) { bd = d; best = t; }
    }
    return best;
  }
  flip(t) {
    if (this.tipFresh) return;
    if (t.kind === 'gate' && this.kid && Math.hypot(this.kid.pos.x - t.x, this.kid.pos.z - t.z) < 0.6) return;
    if (this.waitsForGull || (this.waitsForToggle && t.kind !== this.wantToggle)) return;
    // a tip that waits for a walk also goes when the kid taps a bridge or gate (the item may be across it)
    if (this.paused && !this.waitsForToggle) this.onWalk();
    t.on = !t.on; t.settled = false;
    this.audio.toggle(t.kind, t.on);
    this.tapped = true;
    if (t.kind === 'umbrella') this.learned('umbrella', 'shield', 'dive', 'diveShield');
    if (t.kind === 'bridge' || t.kind === 'gate') this.learned(t.kind);
    if (t.hint) { t.hint.visible = false; }
    if (t.kind === 'umbrella') this.fx.burst(t.x, t.y + 2.2, t.z, 8);
  }

  // a soft ring that pulses round things you can tap, until the first tap on this beach
  makeHints() {
    for (const h of this.hints) { this.scene.remove(h); h.material.dispose(); }
    this.hints = [];
    const geo = this.hintGeo || (this.hintGeo = new THREE.RingGeometry(0.55, 0.68, 40).rotateX(-Math.PI / 2));
    for (const t of this.world.toggles) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xfff6d0, transparent: true, opacity: 0, depthWrite: false }));
      const x = t.tapX ?? t.x, z = t.tapZ ?? t.z;
      m.position.set(x, Math.max(this.world.heightAt(x, z), 0) + 0.04, z);
      if (t.kind === 'umbrella') m.scale.setScalar(1.2);
      m.renderOrder = 3;
      t.hint = m;
      this.scene.add(m);
      this.hints.push(m);
    }
  }

  // ---------------------------------------------------------------- every frame
  update(dt, time, { playing, ending }) {
    const it = this.item;
    // the how-to: the very first thing on First Beach, even before the first touch
    if (this.tut.active && this.phase !== 'beachEnd' && !this.tut.round && !this.kid.moving) {
      this.teach('walk', () => new THREE.Vector3(this.kid.pos.x - 1.3, this.kid.pos.y, this.kid.pos.z - 1.3));
    }
    if (this.tut.step) {
      this.tut.shown = (this.tut.shown || 0) + dt;
      if (this.tut.shown > TIP_SELF && this.tut.step.id !== 'walk') this.skipTip();   // nobody answered: carry on anyway
    }
    if (this.paused) return;            // everything holds still until the child does the thing
    this.clock = (this.clock || 0) + dt;
    this.help.update(dt, time);
    // the kid steps round gulls standing on the sand
    // the kid steps round gulls on the sand and gulls flying low
    this.kid.avoid = this.gulls.filter((g) => g.spinT <= 0 && !g.carrying && (g.walking || g.pos.y - this.world.groundAt(g.pos.x, g.pos.z) < 1.0)).map((g) => g.pos);
    // gulls
    const ctx = {
      world: this.world, item: it, kid: this.kid, gulls: this.gulls, wind: this.level.wind, cruise: this.cruise || 3.5,
      speedScale: 1, center: this.kid.pos, grab: (g) => this.grab(g),
    };
    for (const g of this.gulls) {
      ctx.speedScale = 1;
      if (g.state === 'chase' && this.M.rubber && this.kid.moving && it.state === 'ready') {
        // Little mode: if the kid is clearly on the way, a gull that would get there well first eases off a little
        const kidLeft = this.kid.remaining() / KID_SPEED + 0.2;
        const gullLeft = g.timeLeft(it, ctx.cruise);
        if (gullLeft < kidLeft * this.M.rubber) ctx.speedScale = THREE.MathUtils.clamp(gullLeft / (kidLeft * this.M.rubber), 0.55, 1);
      }
      g.update(dt, time, ctx);
      if (this.running) this.poopTick(g, dt);
      if (g.spun) {
        this.fx.burst(g.pos.x, g.pos.y + 0.1, g.pos.z, g.spun === 'shoo' ? 8 : 12, 0xfbfaf4); g.spun = null;
        if (this.details) this.details.feather(g.pos.x, g.pos.y + 0.15, g.pos.z);   // a feather floats down
      }
      // a gull on its feet that steps in a splat slips too
      if (g.walking && g.spinT <= 0 && (g.vx || g.vz)) {
        const s = this.poop.splatAt(g.pos.x, g.pos.z, 0.22);
        if (s) { this.poop.smear(s); g.spinOut(g.vx, g.vz, 'slip'); this.audio.slip(); }
      }
      // the how-to for a gull in the way, the first time one lands there
      if (g.state === 'block' && g.walking && this.phase === 'round') this.teach('blocker', () => g.pos, true);
    }
    this.contacts();

    // poop: what landed where
    for (const e of this.poop.update(dt, this.kid)) {
      if (e.kind === 'kid') {
        if (!this.kid.mood || this.kid.mood === 'wipe') this.kid.setMood('wipe', 1.0);
        setTimeout(() => this.audio.yuck(), 150);
        this.setback(1.2);
      } else if (e.kind === 'splat') {
        const s = this.poop.splats[this.poop.splats.length - 1];
        if (s) this.teach('poop', () => new THREE.Vector3(s.x, s.y, s.z), true);
      }
    }
    // the kid walking through a splat slips and spins
    if (!this.kid.busy && this.kid.moving && this.kid.speed > 0.5) {
      const s = this.poop.splatAt(this.kid.pos.x, this.kid.pos.z, 0.3);
      if (s) { this.poop.smear(s); this.kid.slip(); this.audio.slip(); this.setback(1.0); }
    }

    // the item: pops up with a bounce, then bobs and spins
    if (it.m) {
      it.t += dt;
      if (it.state === 'pop') {
        const k = Math.min(1, it.t / 0.45);
        it.m.root.scale.setScalar(k < 0.7 ? k / 0.7 * 1.25 : 1.25 - (k - 0.7) / 0.3 * 0.25);
        if (k >= 1) it.state = 'ready';
      }
      if (it.state === 'pop' || it.state === 'ready') {
        it.pos.y = it.ground + 0.38 + Math.sin(time * 3) * 0.06;
        it.m.root.position.copy(it.pos);
        it.m.spin.rotation.y += dt * 1.8;
        it.m.spin.rotation.x = Math.sin(time * 1.3) * 0.3;
        it.m.mat.emissiveIntensity = 0.8 + 0.4 * Math.sin(time * 5);
      }
      if (it.state === 'held') {
        it.m.spin.rotation.y += dt * 6;
        if (!this.kid.mood) { const s = it.m.root.scale.x - dt * 3; if (s <= 0.02) this.clearItem(); else it.m.root.scale.setScalar(s); }
      }
      if (it.state === 'taken') it.m.spin.rotation.y += dt * 3;
    }

    // hints pulse until something has been tapped
    for (const t of this.world.toggles) if (t.hint && t.hint.visible) {
      const k = (Math.sin(time * 3) + 1) / 2;
      t.hint.material.opacity = this.tapped ? 0 : 0.15 + 0.4 * k;
      t.hint.scale.setScalar((t.kind === 'umbrella' ? 1.2 : 1) * (0.9 + 0.15 * k));
    }

    if (!this.running) return;
    if (this.phase === 'round') {
      this.roundT += dt;
      if (it.state === 'ready' && this.tut.round === 1) this.teach('item', () => it.pos);
      this.gulls.forEach((g, k) => {
        const due = g.fixedSpot ? this.spotAt[k] : Math.min(this.reactAt[k], Math.max(this.M.minD, this.arriveAt[k] - (g.timeLeft(it, this.cruise) + 0.6)));
        if (g.state === 'roam' && this.roundT >= due && it.state === 'ready') {
          if (!g.fixedSpot) g.pace(this.arriveAt[k] - this.roundT - 0.6, it, this.cruise);
          g.spot(it);
          if (this.tut.round >= 2) this.teach('mine', () => g.pos);
          if (this.tier.shoo) this.teach('shoo', () => g.pos, true);
          if (g.plan.walk) this.teach('walker', () => g.pos);
        }
        // a gull circling overhead dives just in time for its fair arrival (a kid slowed by poop buys a little more circling)
        if (g.state === 'chase' && g.paced && !g.diving && !g.walking && it.state === 'ready') {
          const c = this.arriveAt[k] - this.roundT - (g.timeLeftNoSpin(it, this.cruise * g.flyScale) + 0.55);
          if (c <= 0) { g.circleT = 0; g.diving = true; } else g.circleT = c;
        }
        if (g.landedNow) { g.landedNow = false; this.teach('walker', () => g.pos); }
        if (g.diveSeen) {
          g.diveSeen = false;
          const u = this.world.toggles.find((t) => t.kind === 'umbrella');
          if (!this.tut.done.has('dive')) this.teach('dive', () => g.pos, true);
          else if (u) this.teach('diveShield', () => new THREE.Vector3(u.x, u.y + 1.4, u.z), true);
        }
      });
      if (it.state === 'ready' && Math.hypot(this.kid.pos.x - it.pos.x, this.kid.pos.z - it.pos.z) < 0.55) this.caught();
    } else if (this.phase === 'after') {
      this.wait -= dt;
      if (this.wait <= 0) {
        if (this.endKind) {
          const k = this.endKind; this.endKind = null;
          // a beach the gulls keep winning, even with them as slow as they go: a little more head start each time,
          // given back as the child starts winning beaches again
          this.assist = k === 'lost' ? Math.min(3, this.assist + (this.mode === 'big' ? 1.0 : 0.7)) : Math.max(0, this.assist - 0.5);
          this.phase = 'beachEnd';
          this.hud.fade(() => this.loadBeach(k === 'won' ? this.n + 1 : this.n));
        } else if (!playing || ending) this.phase = 'over';
        else {
          for (const g of this.gulls) if (g.state === 'block') g.goHome();   // no item: nothing to stand in the way of
          // never wait for ever: a gull still busy after a few seconds just goes back to roaming
          this.afterT = (this.afterT || 0) + dt;
          if (this.afterT > 5) for (const g of this.gulls) if (g.state !== 'roam' && !g.carrying && g.spinT <= 0) g.goHome();
        }
        if (this.phase === 'after' && !this.endKind && playing && !ending && this.wait <= 0 && this.gulls.every((g) => g.state === 'roam')) {
          // the how-to: before the third item, show how to tap an umbrella
          const u = this.tut.active && this.tut.round === 2 && this.world.toggles.find((t) => t.kind === 'umbrella' && !t.on);
          // the first beach with aimed poop: show that an open umbrella keeps it off you
          let n = null;
          const s = this.tier.aim && !this.tut.done.has('shield') && this.world.toggles.find((t) => t.kind === 'umbrella' && !t.on);
          if (u && this.teach('umbrella', () => new THREE.Vector3(u.x, u.y + 1.4, u.z))) { /* waits for the tap */ }
          else if (s && this.teach('shield', () => new THREE.Vector3(s.x, s.y + 1.4, s.z), true)) { /* waits for the tap */ }
          else if (!this.tut.active && (n = this.nextIntro()) && this.teach(n[0], n[1], true)) { /* something new on this beach */ }
          else { this.afterT = 0; this.spawn(); }
        }
      }
    }
    if (ending && this.phase === 'round' && it.state === 'ready') {
      // the sun has set: the item fades and the gulls head home to sleep
      this.clearItem();
      for (const g of this.gulls) g.goHome();
      this.phase = 'over';
    }
  }

  // for the speech bubbles
  placeBubbles(camera, w, h) { for (const g of this.gulls) g.placeBubble(camera, w, h); this.coach.place(camera, w, h); }
}
