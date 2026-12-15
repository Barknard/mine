// The main screen: New and Load, big enough for small fingers. It sits over the beach when the game opens (the beach
// behind it is where Load would carry on) and again when a grown-up picks it from the grown-up panel.
// Load shows the level it carries on from. New, when there is a saved game past level 1, asks once (a tick or a
// cross, no reading needed) so a stray tap can't wipe a saved game. Little and Big each keep their own save.
const CSS = `
#menu{position:fixed;inset:0;z-index:12;display:none;flex-direction:column;align-items:center;justify-content:center;gap:min(4vh,26px);
  background:radial-gradient(circle at 50% 40%,rgba(255,243,214,.86) 0%,rgba(243,220,168,.8) 60%,rgba(227,194,134,.82) 100%);
  font:700 18px/1.2 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;color:#2a2118;touch-action:manipulation;
  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}
#menu.open{display:flex}
#menu .logo{display:flex;gap:.03em;font:900 min(13vw,19vh,120px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif}
#menu .logo span{color:var(--c);-webkit-text-stroke:.055em #2a2118;paint-order:stroke fill;text-shadow:0 .075em 0 #2a2118;transform:rotate(var(--r))}
#menu .row{display:flex;gap:min(5vw,40px);align-items:flex-end}
#menu button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#menu .big{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;border:0;background:none;padding:0}
#menu .big .disc{width:min(24vw,30vh,170px);height:min(24vw,30vh,170px);border-radius:50%;border:5px solid #2a2118;box-shadow:0 7px 0 #2a2118;
  display:flex;align-items:center;justify-content:center;transition:transform .12s}
#menu .big:active .disc{transform:translateY(5px);box-shadow:0 2px 0 #2a2118}
#menu .big svg{width:52%;height:52%}
#menu .new .disc{background:radial-gradient(circle at 40% 35%,#a6ec9a,#5cc56b 65%,#3e9e4c)}
#menu .load .disc{background:radial-gradient(circle at 40% 35%,#9fd8ff,#4fa8e8 65%,#2f7fc0)}
#menu .big .word{font-size:min(5vw,6vh,30px)}
#menu .load .badge{position:absolute;right:-6%;top:-4%;min-width:min(9vw,11vh,62px);height:min(9vw,11vh,62px);padding:0 6px;box-sizing:border-box;border-radius:999px;
  background:#ffd23f;border:4px solid #2a2118;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:min(4.6vw,5.6vh,32px);line-height:1}
#menu .load[hidden]{display:none}
#menu .who{display:flex;gap:8px;font-size:15px}
#menu .who button{border:3px solid #2a2118;background:#fff8ec;border-radius:14px;padding:7px 14px}
#menu .who button.on{background:#f5b335}
#menu .ask{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:rgba(255,243,214,.94)}
#menu.asking .ask{display:flex}
#menu .ask p{margin:0;font-size:min(4.4vw,5.4vh,26px);text-align:center;padding:0 20px}
#menu .ask .yn{display:flex;gap:40px}
#menu .ask .yn button{width:min(20vw,24vh,130px);height:min(20vw,24vh,130px);border-radius:50%;border:5px solid #2a2118;box-shadow:0 6px 0 #2a2118}
#menu .ask .yn svg{width:55%;height:55%}
#menu .ask .yes{background:#5cc56b}
#menu .ask .no{background:#ff8a7a}
@media (max-height:430px){#menu{gap:10px}#menu .big .word{font-size:20px}}
`;
const SPROUT = `<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" fill="#fff8ec"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z" fill="#fff8ec"/><path d="M7 21h10"/></svg>`;
const PLAY = `<svg viewBox="0 0 24 24"><path d="M8 4.8v14.4c0 .9 1 1.4 1.7.9l10.6-7.2c.6-.4.6-1.4 0-1.8L9.7 3.9C9 3.4 8 3.9 8 4.8z" fill="#fff8ec" stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
const YES = `<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>`;
const NO = `<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`;

export class Menu {
  // acts: { newGame(), load(), setMode(m), saved(m) -> save or null, mode() -> 'little' | 'big', ready() -> promise }
  constructor(acts) {
    this.acts = acts;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const el = this.el = document.createElement('div');
    el.id = 'menu';
    el.innerHTML = `<div class="logo" aria-label="MINE!"><span style="--c:#ffc21a;--r:-3deg">M</span><span style="--c:#ff6f61;--r:2deg">I</span><span style="--c:#5fb8f0;--r:-2deg">N</span><span style="--c:#7fd18f;--r:3deg">E</span><span style="--c:#ff8a3d;--r:4deg">!</span></div>
      <div class="row">
        <button class="big new" aria-label="New game"><span class="disc">${SPROUT}</span><span class="word">New</span></button>
        <button class="big load" aria-label="Load saved game"><span class="disc">${PLAY}</span><span class="badge">1</span><span class="word">Load</span></button>
      </div>
      <div class="who" role="group" aria-label="Who is playing"><button data-m="little">Little</button><button data-m="big">Big</button></div>
      <div class="ask" role="dialog" aria-label="Start over?"><p>Start over from level 1?<br><span class="was"></span></p>
        <div class="yn"><button class="yes" aria-label="Yes, start over">${YES}</button><button class="no" aria-label="No, keep my game">${NO}</button></div></div>`;
    document.body.appendChild(el);
    for (const t of ['pointerdown', 'touchstart', 'wheel']) el.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    this.loadBtn = el.querySelector('.load');
    this.badge = el.querySelector('.badge');
    el.querySelector('.new').addEventListener('click', async () => {
      // the saved game may still be on its way from the player's account (save.js): don't start over before it's here
      if (this.waiting) return;
      this.waiting = true;
      try { if (this.acts.ready) await this.acts.ready(); } finally { this.waiting = false; }
      if (!this.isOpen) return;
      const s = this.acts.saved(this.acts.mode());
      if (s && s.n > 0) { el.querySelector('.was').textContent = `(the saved game is on level ${s.n + 1})`; el.classList.add('asking'); return; }
      this.go('newGame');
    });
    el.querySelector('.yes').addEventListener('click', () => { el.classList.remove('asking'); this.go('newGame'); });
    el.querySelector('.no').addEventListener('click', () => el.classList.remove('asking'));
    this.loadBtn.addEventListener('click', () => this.go('load'));
    el.querySelectorAll('.who button').forEach((b) => b.addEventListener('click', () => { this.acts.setMode(b.dataset.m); this.refresh(); }));
  }
  get isOpen() { return this.el.classList.contains('open'); }
  go(what) { this.close(); this.acts[what](); }
  open() { this.refresh(); this.el.classList.remove('asking'); this.el.classList.add('open'); }
  close() { this.el.classList.remove('open', 'asking'); }
  refresh() {
    const m = this.acts.mode(), s = this.acts.saved(m);
    this.loadBtn.hidden = !s;
    if (s) { this.badge.textContent = String(s.n + 1); this.loadBtn.setAttribute('aria-label', `Load saved game, level ${s.n + 1}`); }
    this.el.querySelectorAll('.who button').forEach((b) => b.classList.toggle('on', b.dataset.m === m));
  }
}
