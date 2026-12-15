// The grown-up panel (two fingers held in the top-left corner for 2 seconds, or the P key) and saved settings.
// This is the only place in the game with words. Children never see a menu.

const KEY = 'mine.v1';

export class Store {
  constructor() {
    this.data = { minutes: 10, volume: 0.55, mode: 'little' };
    try { const raw = localStorage.getItem(KEY); if (raw) Object.assign(this.data, JSON.parse(raw)); } catch (e) { /* private mode */ }
  }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* fine */ } }
}

const CSS = `
#parent{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(30,24,18,.45);z-index:14;
  font:16px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#2a2118;touch-action:manipulation}
#parent.open{display:flex}
#parent .card{background:#fff8ec;border-radius:22px;padding:22px 24px 18px;width:min(460px,92vw);max-height:90vh;overflow:auto;
  box-shadow:0 10px 40px rgba(0,0,0,.25);border:3px solid #2a2118}
#parent h2{margin:0 0 4px;font-size:22px}
#parent .sub{margin:0 0 10px;color:#6b5a46;font-size:14px}
#parent .row{margin:14px 0}
#parent .lbl{font-weight:600;margin-bottom:6px}
#parent .seg{display:flex;gap:8px;flex-wrap:wrap}
#parent button{font:inherit;border:2px solid #2a2118;background:#fff;border-radius:12px;padding:10px 14px;min-width:64px;cursor:pointer;color:#2a2118}
#parent button.on{background:#f5b335}
#parent button.wide{width:100%;margin-top:8px}
#parent button.done{background:#2a2118;color:#fff8ec}
#parent .note{font-size:13px;color:#6b5a46;margin-top:14px}
#parent .dbg{font:12px ui-monospace,Menlo,monospace;color:#6b5a46;margin-top:8px;white-space:pre-wrap}
`;

export class ParentPanel {
  constructor(store, actions) {
    this.store = store; this.actions = actions;
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    const el = this.el = document.createElement('div');
    el.id = 'parent';
    el.innerHTML = `<div class="card" role="dialog" aria-label="Grown-up settings">
      <h2>Grown-ups</h2>
      <p class="sub">Tap the sand to walk there, or drag to lead the way. Tap umbrellas, bridges and gates to change them. Get the mystery thing before the gulls: First to 3 wins the beach: 3 catches for the kid, 3 grabs for the gulls. Some gulls land and walk: umbrellas only stop the flyers, rocks and water only stop the walkers. First Beach teaches all of this and waits at each step. After the six beaches, every level is a new beach made up by the game, a little harder each time. Progress saves on this device, one save for Little and one for Big.</p>
      <div class="row"><div class="lbl">Who is playing</div><div class="seg" data-k="mode">
        <button data-v="little">Little (2 to 3)</button><button data-v="big">Big (5 and up)</button></div>
        <div class="sub" style="margin-top:6px">Each has its own saved game; switching opens the main screen.</div></div>
      <div class="row"><div class="lbl">Play time before sunset</div><div class="seg" data-k="minutes">
        <button data-v="5">5 min</button><button data-v="10">10 min</button><button data-v="15">15 min</button></div></div>
      <div class="row"><div class="lbl">Sound</div><div class="seg" data-k="volume">
        <button data-v="0">Off</button><button data-v="0.3">Quiet</button><button data-v="0.55">Normal</button></div></div>
      <div class="row">
        <button class="wide" data-a="mainScreen">Main screen (New / Load)</button>
        <button class="wide" data-a="nextBeach">Skip to the next level</button>
        <button class="wide" data-a="replayBeach">Start this level again</button>
        <button class="wide" data-a="replayTips">Show the tips again (starts this level over)</button>
        <button class="wide" data-a="newSession">Start a new play session (sunrise; the saved game is kept)</button>
        <button class="wide done" data-a="close">Back to the beach</button>
      </div>
      <p class="note">No ads, no accounts, nothing sent anywhere. Gull voices are Eddie's own recordings; other sounds are CC0 (see CREDITS.md). Uses three.js (MIT licence).</p>
      <div class="dbg"></div>
    </div>`;
    document.body.appendChild(el);
    for (const t of ['pointerdown', 'touchstart', 'wheel']) el.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    el.addEventListener('pointerdown', (e) => { if (e.target === el) this.close(); });
    el.querySelectorAll('.seg').forEach((seg) => seg.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      const k = seg.dataset.k; let v = b.dataset.v;
      if (k !== 'mode') v = Number(v);
      this.store.data[k] = v; this.store.save();
      this.actions.setting(k, v);
      this.refresh();
    }));
    el.querySelectorAll('[data-a]').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.a;
      if (a !== 'close') this.actions[a]();
      this.close();
    }));
  }
  refresh() {
    this.el.querySelectorAll('.seg').forEach((seg) => {
      const v = String(this.store.data[seg.dataset.k]);
      seg.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === v));
    });
    const info = this.actions.info ? this.actions.info() : '';
    this.el.querySelector('.dbg').textContent = info;
  }
  get isOpen() { return this.el.classList.contains('open'); }
  open() { this.refresh(); this.el.classList.add('open'); }
  close() { this.el.classList.remove('open'); }
}
