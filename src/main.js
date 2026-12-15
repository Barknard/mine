// MINE!: a beach puzzle race for small children. Wires the pieces together: the renderer and the fixed camera that
// shows the whole beach, the light, the touch controls, the grown-up panel, and the main loop.
import * as THREE from 'three';
import { World } from './world.js';
import { Grid } from './grid.js';
import { Kid } from './kid.js';
import { Game } from './game.js';
import { Trail } from './trail.js';
import { GameAudio } from './audio.js';
import { Hud, Fx } from './hud.js';
import { Daylight } from './daylight.js';
import { Goodnight } from './goodnight.js';
import { Store, ParentPanel } from './parent.js';
import { Saves } from './save.js';
import { Menu } from './menu.js';
import { TurnMe } from './rotate.js';
import { FullScreen } from './fullscreen.js';
import { LEVELS } from './levels.js';
import { flockOf } from './flock.js';
import { Details } from './details.js';

const step = (p) => { if (window.__loadStep) window.__loadStep(p); };
step(0.78);

const AZ = Math.PI / 4, ELEV = THREE.MathUtils.degToRad(40);
const store = new Store();
const canvas = document.getElementById('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
// The scenery's shadows are drawn once and kept; they are drawn again only when something that casts one moves
// (an umbrella, the bridge, the gate), the beach changes, or the sun moves at golden hour. The kid and the gulls
// carry soft round shadows of their own, so most frames draw no shadow pass at all.
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
const PIXEL_BUDGET = 4.2e6;
const dprCap = () => Math.min(window.devicePixelRatio || 1, 2, Math.max(1, Math.sqrt(PIXEL_BUDGET / (window.innerWidth * window.innerHeight))));
// Sharpness steps down when frames run slow and back up when there is room. The step that worked is kept for the
// next visit, so a slower tablet starts where it ended up last time.
const QKEY = 'mine-quality-v1';
let dprDrop = 0;
try { dprDrop = Math.min(1, Math.max(0, +localStorage.getItem(QKEY) || 0)); } catch (e) { /* private mode */ }
let dpr = Math.max(1, dprCap() - dprDrop);
renderer.setPixelRatio(dpr);

const scene = new THREE.Scene();
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 260);
const daylight = new Daylight(scene, 16);
daylight.sessionLength = store.data.minutes * 60;
const audio = new GameAudio();
audio.setVolume(store.data.volume);
const world = new World(scene);
const grid = new Grid(world);
const kid = new Kid(scene, world, grid, audio);
const hud = new Hud();
const fx = new Fx(scene);
const game = new Game({ scene, world, grid, kid, audio, hud, fx });
const trail = new Trail(scene, world);
const details = new Details(scene, world, fx);   // footprints, ripples, feathers, a crab
game.details = details;
game.setMode(store.data.mode);
step(0.85);
// saved games: the beach behind the main screen is the one Load carries on from (or level 1 when there is no save)
const saves = new Saves();
function applySave(s) {
  if (!s) { game.newRun(); return 0; }
  game.run = s.run; game.d = s.d; game.assist = s.assist || 0;
  game.tut.done = new Set(s.tips); game.tut.step = null;
  return s.n;
}
// saved at the start of every beach, every few seconds while playing (how tricky the gulls are, tips seen), and
// whenever the game is put down: the phone turned upright, the app switched away, the tab closed
function saveNow(leaving = false) {
  if (game.running) saves.put(game.mode, { n: game.n, run: game.run, d: game.d, assist: game.assist, tips: game.tut.done });   // nothing is saved until a game is started from the main screen
  if (leaving) saves.flush();
}
game.onLevel = () => saveNow(true);   // a new beach: sent to the account copy at once
game.loadBeach(applySave(saves.get(store.data.mode)));
step(0.95);

// ---------------- camera: the whole beach, with room at the top for the gulls waiting over the sea
const right = new THREE.Vector3(Math.cos(AZ), 0, -Math.sin(AZ));
const up = new THREE.Vector3(-Math.sin(ELEV) * Math.sin(AZ), Math.cos(ELEV), -Math.sin(ELEV) * Math.cos(AZ));
const frame = { x0: 0, x1: 0, y0: 0, y1: 0 };
(function measure() {
  const pts = [];
  for (let a = 0; a < Math.PI * 2; a += 0.05) {
    let r = 4; while (world.coast(Math.cos(a) * r, Math.sin(a) * r) > -0.2 && r < 12) r += 0.05;
    pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r));
  }
  for (const L of LEVELS) for (const g of L.gulls) pts.push(new THREE.Vector3(g.x * 0.82, 3.2, g.z * 0.82));
  pts.push(new THREE.Vector3(5.5, 1.1, 5.5));
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const p of pts) { const x = p.dot(right), y = p.dot(up); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  Object.assign(frame, { x0: x0 - 0.4, x1: x1 + 0.4, y0: y0 - 0.3, y1: y1 + 0.9 });
})();

let W = 1, H = 1, ppu = 40;
function layout() {
  W = window.innerWidth; H = window.innerHeight;
  const want = Math.max(1, dprCap() - dprDrop);
  if (Math.abs(want - dpr) > 1e-3) { dpr = want; renderer.setPixelRatio(dpr); }
  renderer.setSize(W, H, false);
  canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
  const fw = frame.x1 - frame.x0, fh = frame.y1 - frame.y0;
  // on a wide phone the island would be tiny if every gull had to fit: let the top crop a little there
  ppu = Math.min(W / fw, H / (fh * (W / H > 1.9 ? 0.86 : 1)));
  const cx = (frame.x0 + frame.x1) / 2, cy = (frame.y0 + frame.y1) / 2 - (W / H > 1.9 ? fh * 0.05 : 0);
  const hw = W / 2 / ppu, hh = H / 2 / ppu;
  camera.left = cx - hw; camera.right = cx + hw; camera.top = cy + hh; camera.bottom = cy - hh;
  camera.updateProjectionMatrix();
  const D = 60;
  camera.position.set(Math.sin(AZ) * Math.cos(ELEV) * D, Math.sin(ELEV) * D, Math.cos(AZ) * Math.cos(ELEV) * D);
  camera.lookAt(0, 0, 0);
  camera.updateMatrixWorld();
  const sc = daylight.sun.shadow.camera;
  sc.left = -13; sc.right = 13; sc.top = 13; sc.bottom = -13; sc.far = 80; sc.updateProjectionMatrix();
  daylight.setFocus(0, 0);
  renderer.shadowMap.needsUpdate = true;
  fx.setSize(Math.max(6, Math.min(12, ppu * 0.2)));
}
layout();
window.addEventListener('resize', layout);
window.addEventListener('orientationchange', () => setTimeout(layout, 200));
// the game fills the whole screen: follow every change of size (full screen, phone toolbars coming and going)
for (const t of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(t, () => { layout(); setTimeout(layout, 250); });
if (window.visualViewport) window.visualViewport.addEventListener('resize', layout);

// ---------------- screens around the game
const goodnight = new Goodnight();
// a phone turned back upright puts the game down: everything stops where it is and the sound goes quiet, until it is
// turned sideways again
const turnMe = new TurnMe((on) => { daylight.paused = on; audio.hold(on); if (on) saveNow(true); else last = performance.now(); });
daylight.paused = turnMe.on;
audio.hold(turnMe.on);
new FullScreen();
let started = false;
function startPlay() {
  audio.unlock();
  if (!started) { started = true; daylight.start(); }
  game.running = true;
}
// the main screen
function switchMode(m) {
  if (m === game.mode && store.data.mode === m) return;
  saveNow();
  store.data.mode = m; store.save(); panel.refresh();
  game.setMode(m);
  const n = applySave(saves.get(m));
  hud.fade(() => game.loadBeach(n));
}
const menu = new Menu({
  mode: () => game.mode,
  saved: (m) => saves.get(m),
  ready: () => saves.whenReady(),
  setMode: switchMode,
  newGame() {
    audio.unlock();
    hud.fade(() => { game.newRun(); startPlay(); game.loadBeach(0); });
  },
  load() {
    audio.unlock();
    const s = saves.get(game.mode);
    if (!s) return;
    if (s.n === game.n && s.run === game.run) { startPlay(); return; }   // the saved level is already the one on screen
    hud.fade(() => { const n = applySave(s); startPlay(); game.loadBeach(n); });
  },
});
menu.open();
// the account copy of the saves can arrive a moment after the page opens (save.js): show its Load straight away
saves.onChange(() => { if (menu.isOpen) menu.refresh(); });
const panel = new ParentPanel(store, {
  setting(k, v) {
    if (k === 'minutes') daylight.sessionLength = v * 60;
    if (k === 'volume') audio.setVolume(v);
    if (k === 'mode') { const was = game.mode; store.data.mode = was; if (v !== was) { switchMode(v); menu.open(); } }
  },
  mainScreen() { menu.open(); },
  nextBeach() { hud.fade(() => game.loadBeach(game.n + 1)); },
  replayBeach() { hud.fade(() => game.loadBeach(game.n)); },
  replayTips() { game.replayTips(); hud.fade(() => game.loadBeach(game.n)); },
  newSession() {
    daylight.reset(); daylight.sunrise = 0; daylight.sessionLength = store.data.minutes * 60;
    goodnight.hide(); started = false; game.running = false;
    menu.open();
  },
  info() {
    const d = game.debug, c = game.level.check;
    return `Level ${game.n + 1}: ${game.level.name}${game.n < LEVELS.length ? ` (hand-made beach ${game.n + 1} of ${LEVELS.length})` : ''}. ${game.gulls.length} gulls. Difficulty ${game.d.toFixed(2)}.` +
      (c ? `\nMade up by the game: ${c.fails.length ? 'missed ' + c.fails.join(', ') : 'passed all 10 design checks'} (hardness ${c.hard}, wanted ${c.band[0]} to ${c.band[1]}; ${c.tries} ${c.tries === 1 ? 'try' : 'tries'}).` : '') +
      (d ? `\nLast item: kid about ${d.kidETA}s, gulls about ${d.gullETA}s, gull head start ${d.D}s.` : '');
  },
});

// ---------------- touch and mouse
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
function rayAt(e) {
  ndc.set((e.clientX / W) * 2 - 1, -(e.clientY / H) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray;
}
function groundAt(r) {
  // the camera looks straight along one direction, so step down the ray until it meets the sand
  const o = r.ray.origin, d = r.ray.direction;
  let t = (0.1 - o.y) / d.y;
  for (let k = 0; k < 6; k++) {
    const x = o.x + d.x * t, z = o.z + d.z * t;
    const h = Math.max(world.heightAt(x, z), -0.1);
    t = (h - o.y) / d.y;
  }
  return [o.x + d.x * t, o.z + d.z * t];
}
const ptrs = new Map();
let dragId = null, dragT = 0, cornerT = null;
const marker = new THREE.Mesh(new THREE.RingGeometry(0.16, 0.26, 28).rotateX(-Math.PI / 2),
  new THREE.MeshBasicMaterial({ color: 0x2a2118, transparent: true, opacity: 0, depthWrite: false }));
marker.renderOrder = 3; scene.add(marker);
let markerT = 9;
function walk(x, z) {
  // a tap always answers a tip that waits for a walk, whatever the kid is doing (a cheer or a dance used to swallow it)
  if (game.paused && !game.waitsForToggle && !game.waitsForGull) game.onWalk();
  if (kid.mood === 'cheer' || kid.mood === 'dance' || game.waitsForToggle || game.waitsForGull) return;
  // a tap the kid can't walk to still answers a tip that waits for a walk
  if (!kid.walkTo(x, z)) { if (game.paused) game.onWalk(); return; }
  {
    game.onWalk();
    trail.show(kid.pos.x, kid.pos.z, kid.path);
    const g = kid.goal;
    marker.position.set(g[0], world.groundAt(g[0], g[1]) + 0.03, g[1]);
    markerT = 0;
  }
}
canvas.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  startPlay();
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  // the grown-up corner: two fingers held top-left
  const inCorner = [...ptrs.values()].filter((p) => p.x < 120 && p.y < 120).length;
  if (inCorner >= 2) { clearTimeout(cornerT); cornerT = setTimeout(() => panel.open(), 2000); return; }
  if (ptrs.size > 1 || panel.isOpen || turnMe.on) return;
  if (game.tipFresh) { dragId = null; return; }   // a tip has just come up: let it be seen first
  if (game.tipStale) game.skipTip();               // a tip that has been up a while: any tap carries on
  const r = rayAt(e);
  // a helper from the bag is ready (its button glows): this tap throws it there
  if (game.help.armed && !game.paused) {
    const [x, z] = groundAt(r);
    if (game.help.throwAt(x, z)) return;
  }
  // a tap on (or right next to) a gull shoos it, once the beaches have got to shooing
  if (game.canShoo) {
    const g = game.gullAt(e.clientX, e.clientY, camera, W, H, Math.max(36, ppu * 0.6));
    if (g && game.shoo(g)) return;
  }
  if (game.waitsForGull) return;       // the how-to is waiting for a tap on a gull
  const t = game.toggleAt(r.ray);
  if (t) { game.flip(t); return; }
  if (game.waitsForToggle) return;     // the how-to is waiting for the umbrella
  const [x, z] = groundAt(r);
  audio.tap();
  walk(x, z);
  dragId = e.pointerId; dragT = 0;
  canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove', (e) => {
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (e.pointerId !== dragId) return;
  if (game.paused) { dragId = null; return; }   // a tip came up mid-drag: the drag stops, a fresh tap answers it
  const now = performance.now();
  if (now - dragT < 120) return;
  dragT = now;
  const [x, z] = groundAt(rayAt(e));
  walk(x, z);
});
const lift = (e) => { ptrs.delete(e.pointerId); if (e.pointerId === dragId) dragId = null; if (ptrs.size < 2) clearTimeout(cornerT); };
canvas.addEventListener('pointerup', lift);
canvas.addEventListener('pointercancel', lift);
canvas.addEventListener('contextmenu', (e) => e.preventDefault());
// iPad Safari only lets sound start once a finger lifts: try again then
window.addEventListener('pointerup', () => { if (started) audio.unlock(); });
window.addEventListener('click', () => { if (started) audio.unlock(); });
// keyboard: arrows or WASD walk, P opens the grown-up panel
const keys = new Set();
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'p') { panel.isOpen ? panel.close() : panel.open(); return; }
  if (menu.isOpen || panel.isOpen) return;
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) { keys.add(k); startPlay(); e.preventDefault(); }
});
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));
function keyWalk() {
  if (!keys.size) return;
  let sx = 0, sy = 0;
  if (keys.has('arrowup') || keys.has('w')) sy += 1;
  if (keys.has('arrowdown') || keys.has('s')) sy -= 1;
  if (keys.has('arrowleft') || keys.has('a')) sx -= 1;
  if (keys.has('arrowright') || keys.has('d')) sx += 1;
  if (!sx && !sy) return;
  if (game.tipFresh) return;
  if (game.tipStale) game.skipTip();
  // screen directions on the sand: up the screen is toward -x -z
  const dx = sx * Math.cos(AZ) - sy * Math.sin(AZ), dz = -sx * Math.sin(AZ) - sy * Math.cos(AZ);
  const l = Math.hypot(dx, dz);
  if (!game.waitsForToggle && !game.waitsForGull && kid.walkTo(kid.pos.x + dx / l * 0.8, kid.pos.z + dz / l * 0.8)) game.onWalk();
}

// ---------------- loop
let last = performance.now(), time = 0, frameAvg = 16, slowFrames = 0, endShown = false;
document.addEventListener('visibilitychange', () => { if (document.hidden) { audio.suspend(); saveNow(true); } else { audio.resume(); last = performance.now(); } });
// closing the tab or swiping the app away: phones may skip the hidden step, so save here too
window.addEventListener('pagehide', () => saveNow(true));
let errors = 0, idleT = 1, saveT = 0;
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  // a mistake in one frame must not stop the game: note it, let go of any tip, carry on with the next frame
  try { tick(dt); } catch (err) {
    if (errors++ < 5) console.error('MINE! frame error', err);
    try { game.recover(); draw(); } catch (e) { /* nothing more to do this frame */ }
  }
}
function tick(dt) {
  // behind the main screen or the grown-up panel nothing moves: draw a few times a second, not 60 (saves battery)
  if (panel.isOpen || turnMe.on || menu.isOpen) { idleT += dt; if (idleT > 0.25) { idleT = 0; draw(); } return; }
  idleT = 1;
  time += dt;
  saveT += dt; if (saveT > 8) { saveT = 0; saveNow(); }
  keyWalk();
  daylight.paused = turnMe.on || game.paused;   // the play clock waits while the how-to waits
  daylight.update(dt);
  const ending = daylight.over;
  if (daylight.justEnded) { daylight.justEnded = false; }
  if (ending && !endShown && game.phase !== 'round') { endShown = true; goodnight.show(); }
  else if (!ending && endShown) endShown = false;
  // a bridge or gate that has just finished moving opens or closes a way across: work the paths out again
  let moved = false;
  if (world.update(dt, time, daylight.tint)) renderer.shadowMap.needsUpdate = true;
  for (const t of world.toggles) if (t.settled) {
    t.settled = false;
    if (t.kind === 'bridge' || t.kind === 'gate') { moved = true; if (t.kind === 'bridge') audio.toggle('bridge-land', true); }
  }
  if (moved) { grid.rebuild(); kid.replan(); }
  if (!game.paused) kid.update(dt, time);
  game.update(dt, time, { playing: game.running, ending });
  if (!game.paused) details.update(dt, kid, game.gulls);
  fx.update(dt);
  trail.update(dt, kid.remaining(), kid.moving);
  audio.windTick(time);
  markerT += dt;
  marker.material.opacity = markerT < 0.6 ? 0.5 * (1 - markerT / 0.6) : 0;
  marker.scale.setScalar(1 + markerT * 0.8);
  scene.background = daylight.bg;
  draw();
  game.placeBubbles(camera, W, H);
  tune(dt);
}

const sunWas = new THREE.Vector3(), beachWas = { v: null };
function draw() {
  // shadows: only when the sun has moved a little or the beach was rebuilt
  if (sunWas.distanceToSquared(daylight.sun.position) > 0.01 || beachWas.v !== world.level) {
    sunWas.copy(daylight.sun.position); beachWas.v = world.level; renderer.shadowMap.needsUpdate = true;
  }
  flockOf(scene).sync();
  renderer.render(scene, camera);
}

// sharpness: down a step after about 2 s of slow frames, up a step after about 8 s of smooth ones; if a step up
// turns out too much, it stays down for the rest of the visit (no flip-flopping)
let fastFrames = 0, upLocked = false, lastUp = -1e9;
function tune(dt) {
  if (document.hidden || !game.running) return;
  frameAvg += (dt * 1000 - frameAvg) * 0.05;
  if (frameAvg > 22 && dpr > 1) {
    fastFrames = 0;
    if (++slowFrames > 120) {
      if (time - lastUp < 20) upLocked = true;
      dprDrop = Math.min(1, dprDrop + 0.25); layout(); slowFrames = 0; frameAvg = 16; saveQ();
    }
  } else if (frameAvg < 17.5 && dprDrop > 0 && !upLocked) {
    slowFrames = 0;
    if (++fastFrames > 480) { dprDrop = Math.max(0, dprDrop - 0.25); lastUp = time; layout(); fastFrames = 0; saveQ(); }
  } else { slowFrames = 0; fastFrames = 0; }
}
function saveQ() { try { localStorage.setItem(QKEY, String(dprDrop)); } catch (e) { /* fine */ } }
requestAnimationFrame((t) => { last = t; loop(t); });
step(1);
document.body.classList.add('ready');

// offline play when installed from the real website (not inside a preview frame)
try {
  if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window && !/claude/.test(location.hostname)) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
} catch (e) { /* fine without it */ }

window.mine = { game, world, grid, kid, audio, daylight, camera, store, saves, menu, frameErrors: () => errors };
