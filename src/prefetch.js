// Works out the next made-up levels in the background (genworker.js), while the kid is still playing, so a new beach
// doesn't hold the screen up when it loads. Asks for the level after this one, and for this one again (a beach the
// gulls win comes back as a new beach). Anything not ready in time is simply made on the spot, as before.
import { unpackLevel } from './levelgen.js';

const key = (n, run, visit, little) => `${run}/${n}/${visit}/${little ? 'L' : 'B'}`;

export class Prefetch {
  constructor() {
    this.ready = new Map();    // key -> level maker answer
    this.asked = new Map();    // id -> key
    this.id = 0;
    this.w = null;
    try {
      if (typeof Worker === 'undefined') return;
      this.w = new Worker(new URL('./genworker.js', import.meta.url), { type: 'module' });
      this.w.onmessage = (e) => this.got(e.data);
      this.w.onerror = () => this.stop();
      this.w.onmessageerror = () => this.stop();
    } catch (e) { this.w = null; }
  }
  stop() { if (this.w) { try { this.w.terminate(); } catch (e) { /* gone already */ } } this.w = null; this.asked.clear(); }
  ask(n, run, visit, little) {
    if (!this.w) return;
    const k = key(n, run, visit, little);
    if (this.ready.has(k) || [...this.asked.values()].includes(k)) return;
    const id = ++this.id;
    this.asked.set(id, k);
    try { this.w.postMessage({ id, n, run, visit, little }); } catch (e) { this.stop(); }
  }
  got(d) {
    if (!d || !this.asked.has(d.id)) return;
    const k = this.asked.get(d.id); this.asked.delete(d.id);
    if (!d.ok) return;
    this.ready.set(k, d);
    while (this.ready.size > 4) this.ready.delete(this.ready.keys().next().value);
  }
  // the worked-out level, shaped like makeLevel's answer, or null if it isn't ready
  take(n, run, visit, little) {
    const k = key(n, run, visit, little), d = this.ready.get(k);
    if (!d) return null;
    this.ready.delete(k);
    const L = unpackLevel(d.L);
    return { L, fails: d.fails, tries: d.tries, ms: d.ms, band: d.band, pre: true, grid: d.grid && { ...d.grid, baseFor: L } };
  }
}
