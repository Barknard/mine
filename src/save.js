// Saved games, kept on this device only (localStorage). One save for each mode, so the twins' Little game and the
// big kid's Big game don't overwrite each other. A save holds the level reached, the seed of that game's made-up
// levels (so the same beaches come back), how tricky the gulls had got, and which tips have already been shown.
const KEY = 'mine.save.v1';

export class Saves {
  constructor() {
    this.data = {};
    try { const raw = localStorage.getItem(KEY); if (raw) this.data = JSON.parse(raw) || {}; } catch (e) { this.data = {}; }
    for (const m of Object.keys(this.data)) if (!ok(this.data[m])) delete this.data[m];
  }
  get(mode) { return this.data[mode] || null; }
  put(mode, s) {
    this.data[mode] = { n: s.n | 0, run: s.run >>> 0, d: +(+s.d).toFixed(3), assist: +(+s.assist || 0).toFixed(2), tips: [...(s.tips || [])], at: Date.now() };
    this.write();
  }
  clear(mode) { delete this.data[mode]; this.write(); }
  write() { try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { /* private mode: no saves, the game still plays */ } }
}
// a save from an older or broken copy of the game is ignored rather than trusted
function ok(s) {
  return s && Number.isInteger(s.n) && s.n >= 0 && s.n < 10000 && Number.isFinite(s.run) && Number.isFinite(s.d) && Array.isArray(s.tips);
}
