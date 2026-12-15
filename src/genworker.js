// Runs the level maker (levelgen.js) off the main thread, so the next beach can be worked out while the kid plays.
// The page asks for a level by number; the answer is the plain level plus the sand data the grid would otherwise
// have to work out again. If this worker can't start, the game simply makes levels on the main thread as before.
import { makeLevel, packLevel } from './levelgen.js';

self.onmessage = (e) => {
  const { id, n, run, visit, little } = e.data || {};
  try {
    const out = makeLevel(n, { run, visit, little });
    const g = out.grid || {};
    const base = g.base ? new Uint8Array(g.base) : null, baseCost = g.baseCost ? new Float32Array(g.baseCost) : null;
    self.postMessage({ id, ok: true, L: packLevel(out.L), fails: out.fails, tries: out.tries, ms: out.ms, band: out.band, hard: out.m.hard,
      grid: base ? { base, baseCost, touch: g.touch } : null }, base ? [base.buffer, baseCost.buffer] : []);
  } catch (err) {
    self.postMessage({ id, ok: false, error: String(err && err.message || err) });
  }
};
