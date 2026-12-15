// Sound for MINE!. The gulls' voices are Eddie's own squawk recordings, seven of them, grouped the way he named them
// (1a/1b, 2a/2c, 4a/4b/4c) so each of the three gulls on a beach has its own voice and takes turns within it. The rest are CC0 recordings
// (see CREDITS.md): steps on sand and wood, the sea, little jingles, pops and clicks. Wing flaps and the wind are made
// in code. Everything is kept gentle for small ears and runs through a soft limiter. If a file fails to load, a small
// sound made in code stands in for it.

const FILES = {
  squawk: 7, 'step-sand': 5, 'step-wood': 5,
  waves: 0, catch: 0, 'beach-won': 0, 'beach-lost': 0, 'item-pop': 0, tap: 0,
  'umbrella-open': 0, 'umbrella-fold': 0, gate: 0, 'bridge-thump': 0,
};

const VOICES = [[0, 1], [2, 5], [3, 4, 6]];
// No sound plays over and over: each sound waits a moment before it can play again (MIN_GAP, seconds), only a few
// copies of one sound play at once (MAX_AT_ONCE), recordings with several takes go round all of them before one comes
// back (never the same take twice in a row), and every play is nudged a little in pitch and loudness.
const MIN_GAP = { 'item-pop': 0.25, tap: 0.09, catch: 0.5, 'beach-won': 2, 'beach-lost': 2, 'umbrella-open': 0.15, 'umbrella-fold': 0.15,
  gate: 0.2, 'bridge-thump': 0.3, squawk: 0.25, 'step-sand': 0.07, 'step-wood': 0.07 };
const MAX_AT_ONCE = { squawk: 3, 'step-sand': 3, 'step-wood': 2 };

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.volume = 0.55;
    this.buf = {};
    this.turn = 0;
    this.turns = [0, 0, 0];
    this.lastFlap = 0;
    this.lastStep = -1;
    this.bags = {}; this.lastTake = {}; this.lastAt = {}; this.playing = {}; this.toneAt = new Map();
  }
  // for sounds made in code: true if this one may play now (not too soon after the last, not too many still going)
  gate(name, gap, max = 2, dur = 0.3) {
    const t = this.ctx.currentTime;
    if (t - (this.lastAt[name] ?? -9) < gap) return false;
    const live = (this.live || (this.live = {}))[name] = (this.live[name] || []).filter((e) => e > t);
    if (live.length >= max) return false;
    live.push(t + dur); this.lastAt[name] = t;
    return true;
  }
  // the next take of a sound with several: a shuffled round of all of them, never the last one again straight away
  take(name, n) {
    let bag = this.bags[name];
    if (!bag || !bag.length) {
      bag = this.bags[name] = [...Array(n).keys()].sort(() => Math.random() - 0.5);
      if (n > 1 && bag[bag.length - 1] === this.lastTake[name]) bag.unshift(bag.pop());
    }
    return (this.lastTake[name] = bag.pop());
  }

  // must be called from a tap or click
  unlock() {
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.build();
        this.load();
      }
      if (this.ctx.state !== 'running' && !this.held) this.ctx.resume();
    } catch (e) { /* sound is optional */ }
  }
  get ready() { return !!this.ctx; }

  suspend() { try { this.ctx && this.ctx.state === 'running' && this.ctx.suspend(); } catch (e) { /* ignore */ } }
  resume() { if (this.held) return; try { this.ctx && this.ctx.state !== 'running' && this.ctx.resume(); } catch (e) { /* ignore */ } }

  // Silence everything while the game is put down (the phone turned upright): the volume drops at once and the sound
  // stops a moment later. Coming back, the sound starts again with the volume still down for a beat, so anything that
  // was queued meanwhile plays into silence instead of all at once, then the volume comes back up.
  hold(on) {
    if (!!on === !!this.held) return;
    this.held = !!on;
    clearTimeout(this.holdT);
    if (!this.ctx || !this.master) return;
    const c = this.ctx;
    try {
      if (on) {
        this.master.gain.cancelScheduledValues(c.currentTime);
        this.master.gain.setTargetAtTime(0, c.currentTime, 0.02);
        this.holdT = setTimeout(() => this.suspend(), 250);
      } else {
        if (c.state !== 'running') c.resume();
        this.master.gain.cancelScheduledValues(c.currentTime);
        this.master.gain.setValueAtTime(0, c.currentTime);
        this.holdT = setTimeout(() => { if (!this.held) this.master.gain.setTargetAtTime(this.volume * 0.8, c.currentTime, 0.2); }, 300);
      }
    } catch (e) { /* sound is optional */ }
  }

  setVolume(v) {
    this.volume = v;
    if (this.master && !this.held) this.master.gain.setTargetAtTime(v * 0.8, this.ctx.currentTime, 0.2);
  }

  build() {
    const c = this.ctx;
    this.limiter = c.createDynamicsCompressor();
    this.limiter.threshold.value = -16; this.limiter.knee.value = 10; this.limiter.ratio.value = 8;
    this.limiter.attack.value = 0.005; this.limiter.release.value = 0.25;
    this.master = c.createGain(); this.master.gain.value = 0;
    this.master.connect(this.limiter).connect(c.destination);
    if (!this.held) this.master.gain.setTargetAtTime(this.volume * 0.8, c.currentTime, 0.3);
    const len = c.sampleRate * 2, nb = c.createBuffer(1, len, c.sampleRate), d = nb.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noise = nb;
    // the sea, always there, very soft
    this.seaG = c.createGain(); this.seaG.gain.value = 0; this.seaG.connect(this.master);
    // wind for the windy beach: noise through a slow, wandering band
    const wn = c.createBufferSource(); wn.buffer = nb; wn.loop = true;
    this.windF = c.createBiquadFilter(); this.windF.type = 'bandpass'; this.windF.frequency.value = 500; this.windF.Q.value = 0.7;
    this.windG = c.createGain(); this.windG.gain.value = 0;
    wn.connect(this.windF).connect(this.windG).connect(this.master); wn.start();
  }

  load() {
    // the sounds sit in sfx/ next to index.html. Resolve from the page, not from this file: since the game is bundled
    // into mine.js at the top level, '../sfx/' from the code pointed one folder too high and every recording failed.
    const base = new URL('sfx/', document.baseURI);
    for (const [name, n] of Object.entries(FILES)) {
      const list = n ? Array.from({ length: n }, (_, i) => `${name}-${i + 1}`) : [name];
      for (const f of list) {
        fetch(new URL(f + '.mp3', base)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(r.status)))
          .then((ab) => new Promise((res, rej) => this.ctx.decodeAudioData(ab, res, rej)))   // callback form: older Safari
          .then((b) => {
            (this.buf[name] = this.buf[name] || []).push(b);
            if (name === 'waves') this.startSea();
          })
          .catch(() => { /* the made-in-code stand-in plays instead */ });
      }
    }
  }

  startSea() {
    const c = this.ctx, s = c.createBufferSource();
    s.buffer = this.buf.waves[0]; s.loop = true;
    s.connect(this.seaG); s.start();
    this.seaG.gain.setTargetAtTime(0.5, c.currentTime, 2);
  }
  setWind(on) { if (this.ctx) this.windG.gain.setTargetAtTime(on ? 0.05 : 0, this.ctx.currentTime, 1.2); }
  windTick(time) { if (this.ctx && this.windG.gain.value > 0.001) this.windF.frequency.setTargetAtTime(380 + 260 * Math.sin(time * 0.37) + 120 * Math.sin(time * 1.3), this.ctx.currentTime, 0.3); }

  // plays a loaded sound; returns false when it is not loaded (so the caller can make one in code)
  play(name, { vol = 1, rate = 1, pan = 0, pick = -1, lp = 0, key = name } = {}) {
    if (!this.ctx || this.ctx.state !== 'running') return true;
    const list = this.buf[name];
    if (!list || !list.length) return false;
    const c = this.ctx, now = c.currentTime;
    // too soon after the last one, or too many already going: skip it (counts as played, so nothing stands in)
    // the wait is per key: each gull has its own, so three gulls shouting MINE! together are all heard
    if (now - (this.lastAt[key] ?? -9) < (MIN_GAP[name] ?? 0.05)) return true;
    // copies still going are counted by when they end, not by an 'ended' event (that event can go missing while the
    // sound is paused in the background, which would leave a sound counted as playing for ever and silence it)
    const live = this.playing[name] = (this.playing[name] || []).filter((end) => end > now);
    if (live.length >= (MAX_AT_ONCE[name] ?? 2)) return true;
    this.lastAt[key] = now;
    let k = pick >= 0 ? pick % list.length : this.take(name, list.length);
    if (pick >= 0) this.lastTake[name] = k;
    const s = c.createBufferSource();
    s.buffer = list[k];
    s.playbackRate.value = rate * (0.97 + Math.random() * 0.06);
    const g = c.createGain(); g.gain.value = vol * (0.88 + Math.random() * 0.12);
    live.push(now + (list[k].duration || 1) / s.playbackRate.value);
    let node = s;
    if (lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; node.connect(f); node = f; }
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node.connect(p); node = p; }
    node.connect(g).connect(this.master);
    s.start();
    return true;
  }

  // ---------------------------------------------------------------- the gulls
  // which recordings belong to which gull: squawk-1/2 are his 1a/1b, squawk-3/6 are 2a/2c, squawk-4/5/7 are 4a/4b/4c
  voiceOf(who) { return VOICES[((who % VOICES.length) + VOICES.length) % VOICES.length]; }
  nextSquawk(who) { const v = this.voiceOf(who); const n = who % VOICES.length; return v[this.turns[n]++ % v.length]; }

  // "MINE!": that gull's next squawk, each gull pitched a little differently too
  mine(voice = 1, pan = 0, who = 0) {
    if (!this.ctx) return;
    const k = this.nextSquawk(who);
    if (!this.play('squawk', { vol: 0.9, rate: voice * (0.97 + Math.random() * 0.06), pan, pick: k, key: 'squawk' + who })) this.synthMine(voice, pan);
  }
  // a far-off call while the gulls wait over the sea: quieter and softer
  gullCall(voice = 1, pan = 0, vol = 0.35, who = 0) {
    if (!this.ctx) return;
    const v = this.voiceOf(who);
    this.play('squawk', { vol: vol * 0.6, rate: voice * (0.92 + Math.random() * 0.1), pan, lp: 2600, pick: this.nextSquawk(who), key: 'squawk' + who });
  }
  // the happy laugh of a gull that got there first
  laugh(voice = 1, pan = 0, who = 0) {
    if (!this.ctx) return;
    if (!this.play('squawk', { vol: 0.75, rate: voice * 1.12, pan, pick: this.nextSquawk(who), key: 'squawk' + who })) this.synthMine(voice * 1.2, pan);
  }
  // a wing beat: a short puff of filtered noise
  flap(vol = 0.3, pan = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, now = c.currentTime;
    if (now - this.lastFlap < 0.07) return;
    this.lastFlap = now;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 420 + Math.random() * 180; f.Q.value = 0.9;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now); g.gain.exponentialRampToValueAtTime(0.12 * vol + 0.0001, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    let node = s.connect(f);
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
    node.connect(g).connect(this.master);
    s.start(now, Math.random() * 1.5, 0.16);
  }

  // stand-in "MINE!" made in code: a buzzy voice through moving vowel filters, M .. AI .. N
  synthMine(voice = 1, pan = 0) {
    const c = this.ctx, t = c.currentTime + 0.01, D = 0.55;
    const o = c.createOscillator(); o.type = 'sawtooth';
    const p = [[0, 620], [0.15, 820], [0.35, 760], [D, 560]];
    o.frequency.setValueAtTime(p[0][1] * voice, t);
    for (const [at, f] of p.slice(1)) o.frequency.linearRampToValueAtTime(f * voice, t + at);
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.25, t + 0.05);
    env.gain.linearRampToValueAtTime(1, t + 0.12);
    env.gain.setValueAtTime(1, t + 0.34);
    env.gain.linearRampToValueAtTime(0.4, t + 0.42);
    env.gain.linearRampToValueAtTime(0.0001, t + D);
    const out = c.createGain(); out.gain.value = 0.22;
    const F = [
      { q: 8, g: 1, pts: [[0, 280], [0.07, 280], [0.16, 850], [0.28, 850], [0.38, 380], [0.5, 300]] },
      { q: 10, g: 0.6, pts: [[0, 1100], [0.16, 1300], [0.36, 2300], [0.5, 1800]] },
      { q: 12, g: 0.3, pts: [[0, 2500], [0.2, 2700], [0.45, 3000]] },
    ];
    o.connect(env);
    for (const fm of F) {
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = fm.q;
      bp.frequency.setValueAtTime(fm.pts[0][1], t);
      for (const [at, f] of fm.pts.slice(1)) bp.frequency.linearRampToValueAtTime(f, t + at);
      const g = c.createGain(); g.gain.value = fm.g;
      env.connect(bp).connect(g).connect(out);
    }
    let node = out;
    if (c.createStereoPanner) { const pn = c.createStereoPanner(); pn.pan.value = pan; node.connect(pn); node = pn; }
    node.connect(this.master);
    o.start(t); o.stop(t + D + 0.05);
  }

  // ---------------------------------------------------------------- the kid and the beach
  // a footstep for the ground underfoot: sand, soft dune sand, wood, mud (a squelch) or water (a splash)
  step(kind = 'sand') {
    if (!this.ctx) return;
    if (kind === true) kind = 'wood';
    const wood = kind === 'wood', r = Math.random();
    if (kind === 'mud') { this.play('step-sand', { vol: 0.3, rate: 0.62 + r * 0.08 }); this.wet(380, 0.16, 0.22); return; }
    if (kind === 'water') { this.wet(1600, 0.2, 0.16, 'highpass'); this.tone(500 + r * 200, 0.08, 0.025, 'sine', 900); return; }
    const vol = wood ? 0.45 : kind === 'soft' ? 0.3 : 0.4, rate = (kind === 'soft' ? 0.8 : 0.95) + r * 0.12;
    if (!this.play(wood ? 'step-wood' : 'step-sand', { vol, rate })) this.tone(wood ? 180 : 120, 0.05, 0.04, 'triangle');
  }
  // a short burst of filtered noise: a squelch (low) or a splash (high)
  wet(freq, dur, vol, type = 'lowpass') {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noise || !this.gate('wet' + type, 0.08, 2, dur)) return;
    freq *= 0.85 + Math.random() * 0.3;
    const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t);
    if (type === 'lowpass') f.frequency.exponentialRampToValueAtTime(freq * 0.4, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(this.master); s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }
  // a walking gull's little feet
  patter(pan = 0) { if (this.ctx && !this.play('step-sand', { vol: 0.16, rate: 1.7 + Math.random() * 0.2, pan })) this.tone(240, 0.03, 0.02, 'triangle'); }
  pop() { if (this.ctx && !this.play('item-pop', { vol: 0.7, rate: 1.1 })) this.tone(660, 0.12, 0.12, 'sine', 990); }
  tap() { if (this.ctx && !this.play('tap', { vol: 0.35 })) this.tone(520, 0.06, 0.06); }
  catchIt() { if (this.ctx && !this.play('catch', { vol: 0.8 })) this.arp([523, 659, 784], 0.1); }
  beachWon() { if (this.ctx && !this.play('beach-won', { vol: 0.85 })) this.arp([523, 659, 784, 1046], 0.13); }
  beachLost() { if (this.ctx && !this.play('beach-lost', { vol: 0.6 })) this.arp([523, 440, 392], 0.16); }
  toggle(kind, on) {
    if (!this.ctx) return;
    if (kind === 'bridge') { if (!this.play('tap', { vol: 0.5, rate: 0.75 })) this.tone(300, 0.1, 0.08); return; }   // the thump comes when it lands
    const name = kind === 'umbrella' ? (on ? 'umbrella-open' : 'umbrella-fold') : kind === 'gate' ? 'gate' : 'bridge-thump';
    if (!this.play(name, { vol: 0.6 })) this.tone(on ? 440 : 330, 0.12, 0.1);
  }

  // ---- the poop sounds, all made here (no recordings needed)
  // a falling whistle for as long as the drop takes to land
  poopWhistle(dur, pan = 0) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.gate('whistle', 0.2, 2, dur)) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(420, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.07, t + 0.05); g.gain.setValueAtTime(0.07, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    let node = o.connect(g);
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
    node.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  }
  // splat: a wet slap of noise and a little low plop
  splat(pan = 0, big = 1) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noise || !this.gate('splat', 0.1, 2, 0.2)) return;
    const c = this.ctx, t = c.currentTime;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(1800, t); f.frequency.exponentialRampToValueAtTime(300, t + 0.14);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35 * big, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    let node = s.connect(f).connect(g);
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
    node.connect(this.master); s.start(t, Math.random()); s.stop(t + 0.2);
    this.tone(240, 0.12, 0.12 * big, 'sine', 90);
  }
  // a diving gull: a rising whistle while it hangs there (the warning), then a falling rush of air as it drops
  diveWarn(pan = 0) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.gate('divewarn', 0.3, 2, 0.5)) return;
    const c = this.ctx, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(1700, t + 0.45);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.06, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
    let node = o.connect(g);
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
    node.connect(this.master); o.start(t); o.stop(t + 0.55);
  }
  diveDrop(pan = 0) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noise || !this.gate('divedrop', 0.3, 2, 0.6)) return;
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(2400, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.55);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    let node = s.connect(f).connect(g);
    if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node = node.connect(p); }
    node.connect(this.master); s.start(t, Math.random()); s.stop(t + 0.65);
  }
  plip() { this.tone(900, 0.08, 0.06, 'sine', 1400); }
  // the kid slipping: a rising "wheee" and a squelch
  slip() { this.splat(0, 0.7); this.tone(330, 0.5, 0.08, 'triangle', 990); }
  // "eww" after one in the eyes
  yuck() { if (!this.ctx || !this.gate('yuck', 1.2, 1, 0.5)) return; this.tone(520, 0.18, 0.07, 'triangle', 300); setTimeout(() => this.tone(440, 0.28, 0.06, 'triangle', 220), 180); }
  // a soft bonk when someone bumps a gull
  bonk(pan = 0) { this.tone(300, 0.12, 0.1, 'sine', 160); this.flap(0.5, pan); }
  // the little chirp a gull gives before it drops one
  hmm(pan = 0) { if (!this.ctx || !this.gate('hmm', 0.35, 1, 0.2)) return; this.tone(1200, 0.07, 0.035, 'triangle', 1500); setTimeout(() => this.tone(1500, 0.07, 0.035, 'triangle', 1700), 90); }

  tone(f, dur, vol = 0.1, type = 'sine', f1 = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, t = c.currentTime, key = Math.round(f / 20) + type + Math.round(f1 / 40);
    if (t - (this.toneAt.get(key) ?? -9) < 0.06) return;     // the same note right on top of itself
    this.toneAt.set(key, t);
    if (this.toneAt.size > 200) this.toneAt.clear();
    f *= 0.98 + Math.random() * 0.04; if (f1) f1 *= 0.98 + Math.random() * 0.04;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.02);
  }
  arp(fs, gap) { fs.forEach((f, i) => setTimeout(() => this.tone(f, 0.25, 0.12, 'triangle'), i * gap * 1000)); }
}
