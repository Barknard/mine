// Finding the way across the sand for the kid. The beach is cut into small squares; each one is either open sand or
// blocked (water, rocks, castles, the fence). A tap becomes a path of a few straight legs that go round what is in the way.

const LO = -7.5, HI = 7.5, CELL = 0.2;
const N = Math.round((HI - LO) / CELL);

export class Grid {
  constructor(world) {
    this.world = world;
    this.n = N;
    this.open = new Uint8Array(N * N);
    this.best = new Uint8Array(N * N);   // as if every bridge were down and every gate open
    this.cost = new Float32Array(N * N).fill(1);   // seconds per unit walked, relative to plain sand (mud is slow)
    this.minC = 1;
    // scratch space for the path searches, reused every time (a search used to make three new arrays the size of the
    // whole beach): a square's numbers only count when its stamp matches this search's
    this.g = new Float32Array(N * N); this.from = new Int32Array(N * N);
    this.seen = new Uint32Array(N * N); this.done = new Uint32Array(N * N); this.gen = 0;
    this.heap = new Heap();
  }
  // start a new search: returns its stamp
  fresh() {
    if (++this.gen >= 0xfffffff0) { this.seen.fill(0); this.done.fill(0); this.gen = 1; }
    this.heap.clear();
    return this.gen;
  }

  cx(x) { return Math.floor((x - LO) / CELL); }
  wx(i) { return LO + (i + 0.5) * CELL; }

  // works out which squares are open; call after loading a beach and whenever a bridge or gate finishes moving.
  // The sand, the water and the things on it are worked out once per beach (the slow part); a bridge or the gate
  // moving only redoes the squares they cover, so lowering a bridge mid-race no longer stalls a frame.
  rebuild() {
    const w = this.world;
    if (this.baseFor !== w.level) {
      this.base = this.base || new Uint8Array(N * N);
      this.baseCost = this.baseCost || new Float32Array(N * N);
      for (let j = 0; j < N; j++) {
        const z = this.wx(j);
        for (let i = 0; i < N; i++) {
          const x = this.wx(i), k = j * N + i;
          this.base[k] = w.walkableBase(x, z) ? 1 : 0;
          this.baseCost[k] = 1 / w.speedBase(x, z);
        }
      }
      // the squares a bridge or the fence could ever change
      this.touch = [];
      const f = w.fence, bridges = w.toggles.filter((t) => t.kind === 'bridge');
      for (let k = 0; k < N * N; k++) {
        const x = this.wx(k % N), z = this.wx((k / N) | 0);
        if (bridges.some((t) => w.onDeck(t, x, z, 0.05)) || (f && !w.passFence(x, z, true)) || (f && !w.passFence(x, z))) this.touch.push(k);
      }
      this.baseFor = w.level;
    }
    this.cost.set(this.baseCost);
    this.open.set(this.base); this.best.set(this.base);
    for (const k of this.touch) {
      const x = this.wx(k % N), z = this.wx((k / N) | 0);
      const deck = w.onBridge(x, z), deckAll = w.onBridge(x, z, true);
      this.open[k] = deck || (this.base[k] && w.passFence(x, z)) ? 1 : 0;
      this.best[k] = deckAll || (this.base[k] && w.passFence(x, z, true)) ? 1 : 0;
      for (const t of w.toggles) if (t.kind === 'bridge' && t.v > 0.98 && w.onDeck(t, x, z, 0)) { this.cost[k] = 1; break; }
    }
    let minC = 1; for (let k = 0; k < this.cost.length; k++) if (this.cost[k] < minC) minC = this.cost[k];
    this.minC = minC;
  }
  // take the slow part from a grid that has already worked it out for this very beach (the level maker's)
  adopt(o) {
    if (!o || o.baseFor !== this.world.level) return;
    this.base = new Uint8Array(o.base); this.baseCost = new Float32Array(o.baseCost); this.touch = o.touch; this.baseFor = o.baseFor;
  }
  fill(arr) {
    const w = this.world;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) arr[j * N + i] = w.walkable(this.wx(i), this.wx(j)) ? 1 : 0;
  }

  free(x, z, arr = this.open) {
    const i = this.cx(x), j = this.cx(z);
    if (i < 0 || j < 0 || i >= N || j >= N) return false;
    return arr[j * N + i] === 1;
  }

  // the nearest open square to (x, z), or null if nothing open is close
  nearestFree(x, z, arr = this.open, maxR = 18) {
    const ci = this.cx(x), cj = this.cx(z);
    let best = null, bd = 1e9;
    for (let r = 0; r <= maxR; r++) {
      for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) {
        if (Math.max(Math.abs(di), Math.abs(dj)) !== r) continue;
        const i = ci + di, j = cj + dj;
        if (i < 0 || j < 0 || i >= N || j >= N || arr[j * N + i] !== 1) continue;
        const d = di * di + dj * dj;
        if (d < bd) { bd = d; best = [this.wx(i), this.wx(j)]; }
      }
      if (best) return best;
    }
    return null;
  }

  // a straight walk from a to b stays on open sand: walks every square the line passes through (and both squares
  // where it crosses exactly at a corner), so nothing in the way is missed and nothing is checked twice
  clear(ax, az, bx, bz, arr = this.open) {
    let i = this.cx(ax), j = this.cx(az);
    const gi = this.cx(bx), gj = this.cx(bz);
    const ok = (i, j) => i >= 0 && j >= 0 && i < N && j < N && arr[j * N + i] === 1;
    if (!ok(i, j)) return false;
    const dx = bx - ax, dz = bz - az;
    const si = dx > 0 ? 1 : -1, sj = dz > 0 ? 1 : -1;
    const tdx = dx ? Math.abs(CELL / dx) : Infinity, tdz = dz ? Math.abs(CELL / dz) : Infinity;
    let tx = dx ? ((dx > 0 ? LO + (i + 1) * CELL - ax : ax - (LO + i * CELL)) / Math.abs(dx)) : Infinity;
    let tz = dz ? ((dz > 0 ? LO + (j + 1) * CELL - az : az - (LO + j * CELL)) / Math.abs(dz)) : Infinity;
    let steps = Math.abs(gi - i) + Math.abs(gj - j) + 2;
    while ((i !== gi || j !== gj) && steps-- > 0) {
      if (Math.abs(tx - tz) < 1e-9) {          // through a corner: both neighbours must be open too
        if (!ok(i + si, j) || !ok(i, j + sj)) return false;
        i += si; j += sj; tx += tdx; tz += tdz;
      } else if (tx < tz) { i += si; tx += tdx; } else { j += sj; tz += tdz; }
      if (!ok(i, j)) return false;
    }
    return true;
  }

  // a path from (sx, sz) to (tx, tz) as a list of [x, z] points (not including the start), or null when there is none.
  // If the target is not open sand the path ends at the nearest open square to it.
  path(sx, sz, tx, tz, arr = this.open) {
    let start = [sx, sz];
    if (!this.free(sx, sz, arr)) { start = this.nearestFree(sx, sz, arr, 6); if (!start) return null; }
    let goal = [tx, tz];
    if (!this.free(tx, tz, arr)) { goal = this.nearestFree(tx, tz, arr); if (!goal) return null; }
    if (this.clear(start[0], start[1], goal[0], goal[1], arr)) return [goal];
    const si = this.cx(start[0]), sj = this.cx(start[1]), gi = this.cx(goal[0]), gj = this.cx(goal[1]);
    const S = sj * N + si, G = gj * N + gi;
    const g = this.g, from = this.from, seen = this.seen, done = this.done, gen = this.fresh(), heap = this.heap;
    const h = (k) => { const i = k % N, j = (k / N) | 0; const dx = Math.abs(i - gi), dz = Math.abs(j - gj); return Math.max(dx, dz) + 0.4142 * Math.min(dx, dz); };
    g[S] = 0; from[S] = -1; seen[S] = gen; heap.push(S, h(S));
    let found = false;
    while (heap.size) {
      const k = heap.pop();
      if (done[k] === gen) continue;
      if (k === G) { found = true; break; }
      done[k] = gen;
      const i = k % N, j = (k / N) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
        const nk = nj * N + ni;
        if (arr[nk] !== 1 || done[nk] === gen) continue;
        if (di && dj && (arr[j * N + ni] !== 1 || arr[nj * N + i] !== 1)) continue;   // no cutting corners
        const ng = g[k] + (di && dj ? 1.4142 : 1);
        if (seen[nk] !== gen || ng < g[nk]) { seen[nk] = gen; g[nk] = ng; from[nk] = k; heap.push(nk, ng + h(nk)); }
      }
    }
    if (!found) return null;
    const cells = [];
    for (let k = G; k !== -1 && k !== S; k = from[k]) cells.push([this.wx(k % N), this.wx((k / N) | 0)]);
    cells.reverse();
    cells[cells.length - 1] = goal;
    // pull the string tight: skip every point that can be seen from the last kept one
    const out = [];
    let ax = start[0], az = start[1], k = 0;
    while (k < cells.length) {
      let far = k;
      for (let m = cells.length - 1; m > k; m--) if (this.clear(ax, az, cells[m][0], cells[m][1], arr)) { far = m; break; }
      out.push(cells[far]);
      ax = cells[far][0]; az = cells[far][1];
      k = far + 1;
    }
    return out;
  }

  costAt(x, z) {
    const i = Math.min(N - 1, Math.max(0, this.cx(x))), j = Math.min(N - 1, Math.max(0, this.cx(z)));
    return this.cost[j * N + i];
  }
  // how long a straight walk takes, in units of plain sand (so mud counts more than its length)
  segTime(ax, az, bx, bz) {
    const d = Math.hypot(bx - ax, bz - az);
    if (d < 1e-6) return 0;
    const n = Math.max(1, Math.ceil(d / (CELL * 0.5)));
    let t = 0;
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n; t += this.costAt(ax + (bx - ax) * f, az + (bz - az) * f); }
    return t * d / n;
  }
  pathTime(sx, sz, pts) {
    if (!pts) return Infinity;
    let t = 0, x = sx, z = sz;
    for (const p of pts) { t += this.segTime(x, z, p[0], p[1]); x = p[0]; z = p[1]; }
    return t;
  }
  // the quickest way, not the shortest: goes round mud and water when that is faster, and along boardwalks.
  // The kid's own walk (path) takes the shortest way, so this is the way a player learns to tap out.
  fastPath(sx, sz, tx, tz, arr = this.open) {
    let start = [sx, sz];
    if (!this.free(sx, sz, arr)) { start = this.nearestFree(sx, sz, arr, 6); if (!start) return null; }
    let goal = [tx, tz];
    if (!this.free(tx, tz, arr)) { goal = this.nearestFree(tx, tz, arr); if (!goal) return null; }
    const si = this.cx(start[0]), sj = this.cx(start[1]), gi = this.cx(goal[0]), gj = this.cx(goal[1]);
    const S = sj * N + si, G = gj * N + gi, C = this.cost;
    const minC = this.minC;
    const g = this.g, from = this.from, seen = this.seen, done = this.done, gen = this.fresh(), heap = this.heap;
    const h = (k) => { const i = k % N, j = (k / N) | 0; const dx = Math.abs(i - gi), dz = Math.abs(j - gj); return (Math.max(dx, dz) + 0.4142 * Math.min(dx, dz)) * minC; };
    g[S] = 0; from[S] = -1; seen[S] = gen; heap.push(S, h(S));
    let found = false;
    while (heap.size) {
      const k = heap.pop();
      if (done[k] === gen) continue;
      if (k === G) { found = true; break; }
      done[k] = gen;
      const i = k % N, j = (k / N) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
        const nk = nj * N + ni;
        if (arr[nk] !== 1 || done[nk] === gen) continue;
        if (di && dj && (arr[j * N + ni] !== 1 || arr[nj * N + i] !== 1)) continue;
        const ng = g[k] + (di && dj ? 1.4142 : 1) * (C[k] + C[nk]) * 0.5;
        if (seen[nk] !== gen || ng < g[nk]) { seen[nk] = gen; g[nk] = ng; from[nk] = k; heap.push(nk, ng + h(nk)); }
      }
    }
    if (!found) return null;
    const P = [start];
    const cells = [];
    for (let k = G; k !== -1 && k !== S; k = from[k]) cells.push([this.wx(k % N), this.wx((k / N) | 0)]);
    cells.reverse();
    if (cells.length) cells[cells.length - 1] = goal; else cells.push(goal);
    P.push(...cells);
    // time along the cells from the start to each point
    const cum = [0];
    for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + this.segTime(P[k - 1][0], P[k - 1][1], P[k][0], P[k][1]));
    // pull the string, but only where the straight cut is no slower than the way round
    const out = [];
    let a = 0;
    while (a < P.length - 1) {
      let m = P.length - 1;
      for (; m > a + 1; m--) {
        if (!this.clear(P[a][0], P[a][1], P[m][0], P[m][1], arr)) continue;
        if (this.segTime(P[a][0], P[a][1], P[m][0], P[m][1]) <= cum[m] - cum[a] + 0.02) break;
      }
      out.push(P[m]);
      a = m;
    }
    return out;
  }

  // One search out from a point to every square of the beach at once. When many paths share an end (every gull
  // heading for the item, every spot the item might pop up at), one flood and a cheap trace each beats a search each.
  // weighted: by time (mud counts more), like fastPath; otherwise by length, like path.
  flood(sx, sz, arr = this.open, weighted = false) {
    let start = [sx, sz];
    if (!this.free(sx, sz, arr)) { start = this.nearestFree(sx, sz, arr, 6); if (!start) return null; }
    const S = this.cx(start[1]) * N + this.cx(start[0]), C = this.cost;
    const g = new Float32Array(N * N).fill(1e9), from = new Int32Array(N * N).fill(-1), done = new Uint8Array(N * N);
    const heap = this.heap; heap.clear();
    g[S] = 0; heap.push(S, 0);
    while (heap.size) {
      const k = heap.pop();
      if (done[k]) continue;
      done[k] = 1;
      const i = k % N, j = (k / N) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj;
        if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue;
        const nk = nj * N + ni;
        if (arr[nk] !== 1 || done[nk]) continue;
        if (di && dj && (arr[j * N + ni] !== 1 || arr[nj * N + i] !== 1)) continue;
        let step = di && dj ? 1.4142 : 1;
        if (weighted) step *= (C[k] + C[nk]) * 0.5;
        const ng = g[k] + step;
        if (ng < g[nk]) { g[nk] = ng; from[nk] = k; heap.push(nk, ng); }
      }
    }
    return { start, S, g, from, arr, weighted };
  }
  // the way from a flood's start out to (tx, tz), as path or fastPath would give it (null if there is none)
  routeFrom(f, tx, tz) {
    if (!f) return null;
    const arr = f.arr;
    let goal = [tx, tz];
    if (!this.free(tx, tz, arr)) { goal = this.nearestFree(tx, tz, arr); if (!goal) return null; }
    const G = this.cx(goal[1]) * N + this.cx(goal[0]);
    if (f.g[G] >= 1e9) return null;
    if (!f.weighted && this.clear(f.start[0], f.start[1], goal[0], goal[1], arr)) return [goal];
    const cells = [];
    for (let k = G; k !== -1 && k !== f.S; k = f.from[k]) cells.push([this.wx(k % N), this.wx((k / N) | 0)]);
    cells.reverse();
    if (cells.length) cells[cells.length - 1] = goal; else cells.push(goal);
    return f.weighted ? this.pullFast([f.start, ...cells], arr) : this.pull(f.start, cells, arr);
  }
  // the way from (sx, sz) in to a flood's start (a walk toward the point the flood came from)
  routeTo(f, sx, sz) {
    if (!f) return null;
    const arr = f.arr;
    let start = [sx, sz];
    if (!this.free(sx, sz, arr)) { start = this.nearestFree(sx, sz, arr, 6); if (!start) return null; }
    const A = this.cx(start[1]) * N + this.cx(start[0]);
    if (f.g[A] >= 1e9) return null;
    const goal = f.start;
    if (!f.weighted && this.clear(start[0], start[1], goal[0], goal[1], arr)) return [goal];
    const cells = [];
    for (let k = f.from[A]; k !== -1 && k !== f.S; k = f.from[k]) cells.push([this.wx(k % N), this.wx((k / N) | 0)]);
    cells.push(goal);
    return f.weighted ? this.pullFast([start, ...cells], arr) : this.pull(start, cells, arr);
  }
  // pull the string tight: skip every point that can be seen from the last kept one
  pull(start, cells, arr) {
    const out = [];
    let ax = start[0], az = start[1], k = 0;
    while (k < cells.length) {
      let far = k;
      for (let m = cells.length - 1; m > k; m--) if (this.clear(ax, az, cells[m][0], cells[m][1], arr)) { far = m; break; }
      out.push(cells[far]);
      ax = cells[far][0]; az = cells[far][1];
      k = far + 1;
    }
    return out;
  }
  // pull the string, but only where the straight cut is no slower than the way round (P starts with the start point)
  pullFast(P, arr) {
    const cum = [0];
    for (let k = 1; k < P.length; k++) cum.push(cum[k - 1] + this.segTime(P[k - 1][0], P[k - 1][1], P[k][0], P[k][1]));
    const out = [];
    let a = 0;
    while (a < P.length - 1) {
      let m = P.length - 1;
      for (; m > a + 1; m--) {
        if (!this.clear(P[a][0], P[a][1], P[m][0], P[m][1], arr)) continue;
        if (this.segTime(P[a][0], P[a][1], P[m][0], P[m][1]) <= cum[m] - cum[a] + 0.02) break;
      }
      out.push(P[m]);
      a = m;
    }
    return out;
  }

  length(sx, sz, pts) {
    if (!pts) return Infinity;
    let L = 0, x = sx, z = sz;
    for (const p of pts) { L += Math.hypot(p[0] - x, p[1] - z); x = p[0]; z = p[1]; }
    return L;
  }
}

class Heap {
  constructor() { this.k = []; this.p = []; }
  clear() { this.k.length = 0; this.p.length = 0; }
  get size() { return this.k.length; }
  push(key, pri) {
    const k = this.k, p = this.p;
    let i = k.length; k.push(key); p.push(pri);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (p[up] <= pri) break;
      k[i] = k[up]; p[i] = p[up]; i = up;
    }
    k[i] = key; p[i] = pri;
  }
  pop() {
    const k = this.k, p = this.p, top = k[0];
    const lk = k.pop(), lp = p.pop();
    if (k.length) {
      let i = 0;
      for (;;) {
        const a = 2 * i + 1, b = a + 1;
        let m = i, mp = lp;
        if (a < k.length && p[a] < mp) { m = a; mp = p[a]; }
        if (b < k.length && p[b] < mp) { m = b; mp = p[b]; }
        if (m === i) break;
        k[i] = k[m]; p[i] = p[m]; i = m;
      }
      k[i] = lk; p[i] = lp;
    }
    return top;
  }
}
