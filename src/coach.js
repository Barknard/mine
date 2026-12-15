// The how-to on First Beach (and one stop for each new idea on the later beaches). At each new idea the game stops itself, the beach dims except for a soft spotlight on the
// thing that matters, a big hand taps where to tap, and one short line along the bottom says it for a grown-up to read
// out. The game carries on the moment the child does it. Nothing here takes a tap itself: taps go straight through to
// the beach.
import * as THREE from 'three';

const HAND = `<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 40 V10 a6 6 0 0 1 12 0 V30 l2 -1 a6 6 0 0 1 9 3 l1 1 a6 6 0 0 1 9 4 v1 a6 6 0 0 1 8 5 V52 c0 10 -8 17 -18 17 H34 c-8 0 -12 -4 -16 -10 L8 44 a6 6 0 0 1 9 -7 Z" fill="#fff"/>
  <path d="M36 31 v9 M46 34 v8 M55 40 v5" fill="none"/></g></svg>`;

const CSS = `
.coach{position:fixed;inset:0;z-index:6;pointer-events:none;opacity:0;transition:opacity .3s ease}
.coach.on{opacity:1}
.coach .dim{position:absolute;inset:0}
.coach .hand{position:absolute;left:0;top:0;width:clamp(54px,9vmin,84px);transform-origin:44% 6%}
.coach .hand svg{display:block;width:100%;height:auto;animation:coach-tap 1.1s ease-in-out infinite}
.coach .ping{position:absolute;left:0;top:0;width:clamp(50px,9vmin,80px);height:clamp(50px,9vmin,80px);border-radius:50%;border:4px solid #fff;
  margin:calc(clamp(50px,9vmin,80px) / -2) 0 0 calc(clamp(50px,9vmin,80px) / -2);animation:coach-ping 1.1s ease-out infinite}
.coach .say{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);transform:translateX(-50%);max-width:min(86vw,720px);
  font:900 clamp(18px,3.6vmin,30px)/1.2 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;color:#2a2118;text-align:center;
  background:#fff8ec;border:3px solid #2a2118;border-radius:20px;box-shadow:0 4px 0 #2a2118;padding:.5em .9em}
@keyframes coach-tap{0%,100%{transform:translate(0,0)}45%{transform:translate(4px,10px) scale(.94)}60%{transform:translate(4px,10px) scale(.94)}}
@keyframes coach-ping{0%,40%{transform:scale(.4);opacity:0}50%{opacity:.9}100%{transform:scale(1.5);opacity:0}}
@media (prefers-reduced-motion: reduce){.coach .hand svg,.coach .ping{animation:none}}
`;

export const STEPS = {
  walk: 'Tap the sand to walk there',
  item: 'Get the mystery thing before the gulls do!',
  mine: 'The gulls shout "MINE!" when they want it. Hurry!',
  umbrella: 'Tap the umbrella. Flying gulls have to go round it.',
  walker: 'Watch this gull: it lands and walks. Walkers have to go round rocks.',
  // new ideas on later beaches
  poop: 'Eww, gull poop! It is slippery, so walk round it.',
  shoo: 'Tap a gull to shoo it away!',
  shield: 'Gulls can poop on you! Open an umbrella and stand under it.',
  blocker: 'A cheeky gull is in your way! Walk round it, or tap it to shoo it.',
  // new things on the beach, shown the first time each one turns up
  castle: 'Sandcastles are in the way. Find a gap to get through!',
  palm: 'Flying gulls have to go round palm trees.',
  bridge: 'You cannot walk in the water. Tap the bridge to put it down!',
  gate: 'The fence is in the way. Tap the gate to open it!',
  lifeguard: 'Flying gulls have to go round the lifeguard chair.',
  pool: 'Tide pools are too deep to walk through. Go round!',
  wind: 'It is windy! The wind blows the gulls about.',
  // slow and fast ground: the straight way is not always the quick way
  mud: 'Mud is sticky and slow! Tap the sand to go round it.',
  wade: 'You can splash through shallow water, but it is slow.',
  boardwalk: 'Wooden paths are fast! Walk along them.',
  dune: 'Soft sand is a bit slow. Hard sand is quicker.',
  dive: 'Look out, a gull is diving! When one stops in the air, hurry!',
  diveShield: 'An open umbrella over the prize bounces a diving gull off!',
  // helpers in the kid's bag (helpers.js): tap the button, then tap the sand to throw it
  pinwheel: 'New! A pinwheel. Tap it, then tap the sand to throw it. It scares gulls away once!',
  brolly: 'New! Your own umbrella. Tap it, then tap the sand. Flying gulls must go round it.',
  chips: 'New! A bag of chips. Throw it and the gulls go for the chips instead!',
};

export class Coach {
  constructor() {
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    this.el = document.createElement('div');
    this.el.className = 'coach';
    this.el.innerHTML = `<div class="dim"></div><div class="ping"></div><div class="hand">${HAND}</div><div class="say"></div>`;
    document.body.appendChild(this.el);
    this.dim = this.el.querySelector('.dim');
    this.hand = this.el.querySelector('.hand');
    this.ping = this.el.querySelector('.ping');
    this.sayEl = this.el.querySelector('.say');
    this.v = new THREE.Vector3();
    this.target = null;
  }

  // target: a function giving the point in the world to light up
  show(id, target) {
    this.sayEl.textContent = STEPS[id] || '';
    this.target = target;
    this.el.classList.add('on');
  }
  hide() { this.el.classList.remove('on'); this.target = null; }

  place(camera, w, h) {
    if (!this.target) return;
    const p = this.target();
    if (!p) return;
    let x, y;
    if (p.sx !== undefined) { x = p.sx; y = p.sy; }   // a button on the screen
    else { this.v.copy(p).project(camera); x = (this.v.x * 0.5 + 0.5) * w; y = (-this.v.y * 0.5 + 0.5) * h; }
    const r = Math.max(60, Math.min(w, h) * 0.13);
    this.dim.style.background = `radial-gradient(circle at ${x.toFixed(0)}px ${y.toFixed(0)}px, rgba(30,20,10,0) ${r.toFixed(0)}px, rgba(30,20,10,.42) ${(r + 40).toFixed(0)}px)`;
    this.ping.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    // the fingertip sits on the spot, the hand hangs below and to the right of it
    const hw = this.hand.offsetWidth || 64;
    this.hand.style.left = `${(x - hw * 0.44).toFixed(1)}px`;
    this.hand.style.top = `${(y - hw * 0.07 - 10).toFixed(1)}px`;
  }
}
