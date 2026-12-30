/* Lightweight fully synthesized audio: UI clicks, kicks, whistles, ambient pad and crowd noise */
export class AudioFX {
  constructor() {
    this.ctx = null; this.ready = false; this.crowdOn = false;
    this.vol = { sound: 80, music: 55 };
  }
  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return this.ctx; }
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    try { this.ctx = new C(); this.build(); } catch (e) { this.ctx = null; }
    return this.ctx;
  }
  build() {
    const ctx = this.ctx, now = ctx.currentTime;
    this.soundGain = ctx.createGain(); this.soundGain.gain.value = (this.vol.sound / 100) * .7; this.soundGain.connect(ctx.destination);
    this.musicGain = ctx.createGain(); this.musicGain.gain.value = (this.vol.music / 100) * .3; this.musicGain.connect(ctx.destination);
    // warm night-drive pad
    const filter = ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 430; filter.Q.value = .4; filter.connect(this.musicGain);
    const notes = [[55, .09, 'sine'], [82.41, .06, 'sine'], [110, .055, 'triangle'], [164.81, .035, 'sine'], [220, .022, 'triangle'], [329.63, .012, 'sine']];
    this.padOsc = [];
    for (const [f, g, type] of notes) {
      const o = ctx.createOscillator(), gn = ctx.createGain(); o.type = type; o.frequency.value = f; gn.gain.value = g;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = .05 + Math.random() * .09; lg.gain.value = g * .38;
      lfo.connect(lg); lg.connect(gn.gain); lfo.start(now);
      o.connect(gn); gn.connect(filter); o.start(now); this.padOsc.push(o);
    }
    const flfo = ctx.createOscillator(), flg = ctx.createGain(); flfo.frequency.value = .035; flg.gain.value = 160; flfo.connect(flg); flg.connect(filter.frequency); flfo.start(now);
    // brown-ish crowd noise loop
    const len = ctx.sampleRate * 3, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const white = Math.random() * 2 - 1; last = (last + .018 * white) / 1.018; d[i] = last * 3.2; }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 520; bp.Q.value = .55;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1050;
    const cg = ctx.createGain(); cg.gain.value = 0;
    src.connect(bp); bp.connect(lp); lp.connect(cg); cg.connect(this.soundGain); src.start(now);
    this.crowdGain = cg; this.crowdBase = .19;
    this.ready = true;
  }
  setVolumes(sound, music) {
    this.vol.sound = Number(sound); this.vol.music = Number(music);
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.soundGain.gain.setTargetAtTime((this.vol.sound / 100) * .7, t, .05);
    this.musicGain.gain.setTargetAtTime((this.vol.music / 100) * .3, t, .08);
  }
  tone(freq, dur = .08, type = 'triangle', vol = .18, endFreq = null, delay = 0) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(this.soundGain); o.start(t); o.stop(t + dur + .03);
  }
  noise(dur = .1, vol = .2, freq = 900, delay = 0) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime + delay, len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = .8;
    const g = ctx.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(this.soundGain); src.start(t);
  }
  click() { this.tone(740, .045, 'sine', .12, 980); }
  select() { this.tone(520, .06, 'triangle', .12, 780); }
  back() { this.tone(480, .06, 'triangle', .1, 300); }
  kick(power = .5) { this.tone(140, .11, 'sine', .35 + power * .25, 48); this.noise(.045, .1 + power * .1, 1400); }
  tackle() { this.tone(95, .12, 'sine', .3, 42); this.noise(.08, .14, 500); }
  save() { this.noise(.16, .18, 2200); this.tone(180, .08, 'sine', .14, 90); }
  post() { this.tone(310, .16, 'triangle', .25, 220); }
  whistle(long = false) {
    const ctx = this.ensure(); if (!ctx) return;
    const t = ctx.currentTime, dur = long ? 1.05 : .34;
    for (const [f, v] of [[2150, .14], [2860, .09]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), vib = ctx.createOscillator(), vg = ctx.createGain();
      o.type = 'triangle'; o.frequency.setValueAtTime(f, t); vib.frequency.value = 34; vg.gain.value = 85; vib.connect(vg); vg.connect(o.frequency);
      g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .025); g.gain.setValueAtTime(v, t + dur - .06); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(this.soundGain); o.start(t); vib.start(t); o.stop(t + dur + .05); vib.stop(t + dur + .05);
    }
  }
  startCrowd() { const ctx = this.ensure(); if (!ctx) return; this.crowdOn = true; const t = ctx.currentTime; this.crowdGain.gain.cancelScheduledValues(t); this.crowdGain.gain.setTargetAtTime(this.crowdBase, t, .45); }
  stopCrowd() { if (!this.ctx) return; this.crowdOn = false; const t = this.ctx.currentTime; this.crowdGain.gain.cancelScheduledValues(t); this.crowdGain.gain.setTargetAtTime(0, t, .25); }
  burst(amount = .5, hold = 1.1) {
    if (!this.ctx || !this.crowdOn) return;
    const t = this.ctx.currentTime, peak = this.crowdBase + .28 * amount;
    this.crowdGain.gain.cancelScheduledValues(t); this.crowdGain.gain.setTargetAtTime(peak, t, .06); this.crowdGain.gain.setTargetAtTime(this.crowdBase, t + hold, .7);
  }
  goal(own = false) {
    const ctx = this.ensure(); if (!ctx) return;
    this.burst(.9, 1.7);
    if (!own) {
      for (const [f, d] of [[130.81, 0], [164.81, .06], [196, .12], [261.63, .2]]) this.tone(f, .85, 'sawtooth', .075, null, d);
    } else { this.tone(220, .55, 'sawtooth', .08, 110); this.tone(174.6, .6, 'triangle', .07, 95, .12); }
  }
  finalWhistle() { this.whistle(false); this.whistle(true); }
  dispose() { /* audio context lives for the whole session */ }
}
