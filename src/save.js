// Saved games. One save for each mode, so the twins' Little game and the big kid's Big game don't overwrite each
// other. A save holds the level reached, the seed of that game's made-up levels (so the same beaches come back), how
// tricky the gulls had got, and which tips have already been shown.
//
// Where it is kept:
// - in the browser (localStorage), always tried first. On its own web page (GitHub Pages) that lasts.
// - in the player's own Claude account too, when the game runs as a claude.ai page. There the browser's storage sits
//   inside a preview frame, phones often throw it away when the app or tab closes, and the full screen page keeps a
//   separate one. The account copy (db, data/users/<id>/mine, private to that person) is the same on every device and
//   survives a reload; whichever copy was saved last wins.
// Starting over leaves a marker (gone) rather than nothing, so an older copy elsewhere doesn't bring the game back.
const KEY = 'mine.save.v1';
const CLOUD_WAIT = 4000;   // how long New waits for the account copy before deciding whether there is a game to lose

export class Saves {
  constructor() {
    this.data = {};
    try { const raw = localStorage.getItem(KEY); if (raw) this.data = JSON.parse(raw) || {}; } catch (e) { this.data = {}; }
    for (const m of Object.keys(this.data)) if (!ok(this.data[m])) delete this.data[m];
    // ask the browser to keep this site's storage when space runs low (Chrome on Android may agree; harmless elsewhere)
    try { if (typeof navigator !== 'undefined' && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) { /* fine */ }
    this.listeners = [];
    this.ref = null; this.busy = false; this.again = false; this.sent = null; this.timer = null;
    let done; this.ready = new Promise((r) => { done = r; });
    this.pending = true;
    const finish = () => { if (this.pending) { this.pending = false; done(); } };
    setTimeout(finish, CLOUD_WAIT);
    // the account copy: looked for a moment later, never in the page's first run
    setTimeout(() => { this.cloud().catch(() => {}).finally(finish); }, 0);
  }
  get(mode) { const s = this.data[mode]; return s && !s.gone ? s : null; }
  onChange(fn) { this.listeners.push(fn); }
  // waits (a few seconds at most) until the account copy, if any, has been read
  whenReady() { return this.ready; }

  put(mode, s) {
    const next = { n: s.n | 0, run: s.run >>> 0, d: +(+s.d).toFixed(3), assist: +(+s.assist || 0).toFixed(2), tips: [...(s.tips || [])] };
    const was = this.data[mode];
    if (was && !was.gone && same(was, next)) return;   // nothing new (the regular saves while playing mostly are)
    next.at = Date.now();
    this.data[mode] = next;
    this.write();
    this.push();
  }
  clear(mode) { this.data[mode] = { gone: true, at: Date.now() }; this.write(); this.push(); }
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* private mode: the account copy, or none */ } }
  // the page is about to be hidden or closed: send what is waiting now
  flush() { if (this.timer) { clearTimeout(this.timer); this.timer = null; this.send(); } }

  // keep whichever copy of each mode was saved last; true when anything here changed
  merge(other) {
    let changed = false;
    for (const m of Object.keys(other || {})) {
      const o = other[m];
      if (!ok(o)) continue;
      const mine = this.data[m];
      if (!mine || (o.at || 0) > (mine.at || 0)) { this.data[m] = o; changed = true; }
    }
    if (changed) { this.write(); for (const fn of this.listeners) { try { fn(); } catch (e) { /* ignore */ } } }
    return changed;
  }

  async cloud() {
    let C = null;
    let framed = true;
    try { framed = window.top !== window.self; } catch (e) { /* a frame on another site */ }
    for (let i = 0, tries = framed ? 8 : 1; i < tries && !C; i++) {   // the claude.ai frame may hand it over a moment after the page starts
      const c = typeof window !== 'undefined' ? window.claude : null;
      if (c && typeof c.use === 'function') C = c; else if (i < tries - 1) await new Promise((r) => setTimeout(r, 250));
    }
    if (!C) return;   // its own web page: the browser copy is the save
    const [db, user] = await Promise.all([C.use('db'), C.use('user')]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    const ref = db.doc('data/users/' + id + '/mine');
    const snap = await ref.get();
    this.ref = ref;
    if (snap.exists) this.merge(parse(snap.data()));
    // only a real answer (not the browser's cached guess) may lead to a write over what the account holds
    if (!(snap.metadata && snap.metadata.fromCache)) {
      this.sent = snap.exists ? body(parse(snap.data())) : '';
      if (body(this.data) !== this.sent) this.push(0);
    }
  }
  // send this device's saves to the account copy, a moment later (several saves in a row go as one write)
  push(wait = 1500) {
    if (!this.ref) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => { this.timer = null; this.send(); }, wait);
  }
  async send() {
    if (!this.ref) return;
    if (this.busy) { this.again = true; return; }   // one write at a time
    this.busy = true;
    try {
      // fold in what another device may have saved meanwhile, then write the newest of both
      const snap = await this.ref.get();
      if (snap.exists && !(snap.metadata && snap.metadata.fromCache)) this.merge(parse(snap.data()));
      const b = body(this.data);
      if (b !== this.sent) { await this.ref.set({ saves: JSON.stringify(this.data) }); this.sent = b; }
    } catch (e) { /* offline or refused: the browser copy still has it, and the next save tries again */ }
    this.busy = false;
    if (this.again) { this.again = false; this.send(); }
  }
}
function parse(d) { try { return d && typeof d.saves === 'string' ? JSON.parse(d.saves) : {}; } catch (e) { return {}; } }
// what a copy holds, for "has anything changed": modes in a fixed order
function body(data) { return JSON.stringify(Object.keys(data || {}).sort().map((m) => [m, data[m]])); }
function same(a, b) { return a.n === b.n && a.run === b.run && a.d === b.d && a.assist === b.assist && a.tips.length === b.tips.length && a.tips.every((t, i) => t === b.tips[i]); }
// a save from an older or broken copy of the game is ignored rather than trusted
function ok(s) {
  if (s && s.gone === true) return Number.isFinite(s.at);
  return !!s && Number.isInteger(s.n) && s.n >= 0 && s.n < 10000 && Number.isFinite(s.run) && Number.isFinite(s.d) && Array.isArray(s.tips);
}
