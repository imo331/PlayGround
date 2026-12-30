/**
 * AudioEngine — fully synthesized Web Audio sound design for the range.
 * No external samples: every report, click, ping and reload foley is built
 * from oscillators, filtered noise and a procedural range reverb impulse.
 */
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.dry = null;
    this.wet = null;
    this.noiseBuffer = null;
    this.ready = false;
    this.shotCount = 0;
  }

  init() {
    if (this.ctx) {
      this.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx({ latencyHint: 'interactive' });
      this.ctx = ctx;

      this.master = ctx.createGain();
      this.master.gain.value = 0.8;

      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -14;
      compressor.knee.value = 22;
      compressor.ratio.value = 7;
      compressor.attack.value = 0.002;
      compressor.release.value = 0.18;

      this.master.connect(compressor);
      compressor.connect(ctx.destination);

      this.dry = ctx.createGain();
      this.dry.gain.value = 1;
      this.dry.connect(this.master);

      // Procedural concrete-range impulse response
      const seconds = 1.9;
      const len = Math.floor(ctx.sampleRate * seconds);
      const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const decay = Math.pow(1 - t, 2.7) * Math.exp(-t * 2.2);
          const early = i < ctx.sampleRate * 0.09 && Math.random() < 0.004 ? 1 : 0;
          const n = (Math.random() * 2 - 1) * 0.65 + early * (Math.random() * 2 - 1);
          lp = lp * 0.72 + n * 0.28;
          data[i] = lp * decay * (ch ? 0.92 : 1);
        }
      }
      const convolver = ctx.createConvolver();
      convolver.buffer = impulse;
      this.wet = ctx.createGain();
      this.wet.gain.value = 0.36;
      this.wet.connect(convolver);
      convolver.connect(this.master);

      // Shared white-noise buffer
      const nlen = Math.floor(ctx.sampleRate * 1.5);
      const buf = ctx.createBuffer(1, nlen, ctx.sampleRate);
      const nd = buf.getChannelData(0);
      for (let i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
      this.ready = true;
      this.resume();
    } catch (err) {
      console.warn('Audio unavailable:', err);
      this.ready = false;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  now() {
    return this.ctx ? this.ctx.currentTime : 0;
  }

  _out(node, pan = 0, wetAmount = 0) {
    const ctx = this.ctx;
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(p);
      p.connect(this.dry);
      if (wetAmount > 0) {
        const send = ctx.createGain();
        send.gain.value = wetAmount;
        p.connect(send);
        send.connect(this.wet);
      }
    } else {
      node.connect(this.dry);
      if (wetAmount > 0) {
        const send = ctx.createGain();
        send.gain.value = wetAmount;
        node.connect(send);
        send.connect(this.wet);
      }
    }
  }

  _noise({ time = this.now(), duration = 0.1, gain = 0.5, type = 'lowpass', f0 = 1000, f1 = 400, q = 0.8, attack = 0.001, pan = 0, wet = 0, curve = 'exp' }) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.playbackRate.value = 0.85 + Math.random() * 0.3;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.Q.value = q;
    filter.frequency.setValueAtTime(Math.max(20, f0), time);
    if (curve === 'exp') filter.frequency.exponentialRampToValueAtTime(Math.max(20, f1), time + duration);
    else filter.frequency.linearRampToValueAtTime(Math.max(20, f1), time + duration);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gain, time + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    src.connect(filter);
    filter.connect(env);
    this._out(env, pan, wet);
    const offset = Math.random() * 0.8;
    src.start(time, offset, duration + 0.05);
    src.stop(time + duration + 0.06);
  }

  _tone({ time = this.now(), type = 'sine', f0 = 440, f1 = 220, duration = 0.15, gain = 0.3, attack = 0.002, pan = 0, wet = 0 }) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(20, f0), time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), time + duration);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(gain, time + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    osc.connect(env);
    this._out(env, pan, wet);
    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  /* --------------------------- Weapon ---------------------------------- */

  shot() {
    if (!this.ready) return;
    this.resume();
    const t = this.now() + 0.001;
    this.shotCount++;
    const pitch = 0.96 + Math.random() * 0.08;

    // Supersonic crack
    this._noise({ time: t, duration: 0.075, gain: 0.95, type: 'highpass', f0: 2400 * pitch, f1: 900, q: 0.5, attack: 0.0006, wet: 0.22 });
    // Mid body
    this._noise({ time: t, duration: 0.22, gain: 0.82, type: 'lowpass', f0: 5200 * pitch, f1: 420, q: 0.7, attack: 0.001, wet: 0.4 });
    // Deep chamber thump
    this._tone({ time: t, type: 'sine', f0: 165 * pitch, f1: 44, duration: 0.19, gain: 0.92, attack: 0.001, wet: 0.2 });
    this._tone({ time: t, type: 'triangle', f0: 260 * pitch, f1: 70, duration: 0.09, gain: 0.4, attack: 0.001, wet: 0.15 });
    // Mechanical slide clack
    this._noise({ time: t + 0.034, duration: 0.045, gain: 0.26, type: 'bandpass', f0: 2300 * pitch, f1: 1400, q: 2.2, attack: 0.0005, pan: 0.12 });
    this._tone({ time: t + 0.036, type: 'square', f0: 1900, f1: 850, duration: 0.026, gain: 0.07, attack: 0.0005, pan: 0.12 });
    // Tail slap-back off the far wall
    this._noise({ time: t + 0.11, duration: 0.35, gain: 0.16, type: 'lowpass', f0: 1600, f1: 240, q: 0.6, attack: 0.012, wet: 0.75 });
  }

  dryFire() {
    if (!this.ready) return;
    const t = this.now() + 0.001;
    this._noise({ time: t, duration: 0.028, gain: 0.38, type: 'bandpass', f0: 3400, f1: 1900, q: 2.5, attack: 0.0005 });
    this._tone({ time: t, type: 'square', f0: 1400, f1: 520, duration: 0.022, gain: 0.11, attack: 0.0004 });
    this._tone({ time: t + 0.012, type: 'sine', f0: 320, f1: 140, duration: 0.04, gain: 0.12 });
  }

  magRelease() {
    if (!this.ready) return;
    const t = this.now();
    this._noise({ time: t, duration: 0.03, gain: 0.32, type: 'bandpass', f0: 2700, f1: 1300, q: 3, attack: 0.0004, pan: -0.08 });
    this._tone({ time: t, type: 'square', f0: 980, f1: 380, duration: 0.035, gain: 0.1, attack: 0.0004 });
    // spring slide of magazine leaving the well
    this._noise({ time: t + 0.05, duration: 0.17, gain: 0.14, type: 'bandpass', f0: 1500, f1: 650, q: 1.1, attack: 0.02, pan: -0.05 });
  }

  magInsert() {
    if (!this.ready) return;
    const t = this.now();
    // polymer-on-metal slide then solid lock
    this._noise({ time: t - 0.07, duration: 0.085, gain: 0.18, type: 'bandpass', f0: 900, f1: 1500, q: 1.2, attack: 0.015, pan: -0.04 });
    this._noise({ time: t, duration: 0.045, gain: 0.48, type: 'bandpass', f0: 2100, f1: 1100, q: 2, attack: 0.0006, pan: -0.04 });
    this._tone({ time: t, type: 'sine', f0: 190, f1: 85, duration: 0.075, gain: 0.42, attack: 0.001 });
    this._tone({ time: t + 0.008, type: 'square', f0: 760, f1: 260, duration: 0.03, gain: 0.09, attack: 0.0005 });
  }

  magTap() {
    if (!this.ready) return;
    const t = this.now();
    this._tone({ time: t, type: 'sine', f0: 150, f1: 70, duration: 0.07, gain: 0.3, attack: 0.001 });
    this._noise({ time: t, duration: 0.04, gain: 0.22, type: 'lowpass', f0: 1100, f1: 400, q: 0.8, attack: 0.0008 });
  }

  slideForward() {
    if (!this.ready) return;
    const t = this.now();
    this._noise({ time: t - 0.055, duration: 0.055, gain: 0.22, type: 'bandpass', f0: 1700, f1: 2800, q: 1.5, attack: 0.01, pan: -0.05 });
    this._noise({ time: t, duration: 0.055, gain: 0.7, type: 'bandpass', f0: 3000, f1: 1200, q: 1.9, attack: 0.0005, pan: 0.04, wet: 0.1 });
    this._tone({ time: t, type: 'square', f0: 1650, f1: 480, duration: 0.04, gain: 0.15, attack: 0.0005 });
    this._tone({ time: t + 0.005, type: 'sine', f0: 210, f1: 95, duration: 0.085, gain: 0.38, attack: 0.001 });
  }

  slideBack() {
    if (!this.ready) return;
    const t = this.now();
    this._noise({ time: t, duration: 0.06, gain: 0.3, type: 'bandpass', f0: 1400, f1: 2400, q: 1.8, attack: 0.006, pan: 0.05 });
    this._tone({ time: t + 0.035, type: 'square', f0: 700, f1: 1100, duration: 0.025, gain: 0.08 });
  }

  inspectRustle(strength = 1) {
    if (!this.ready) return;
    const t = this.now();
    this._noise({ time: t, duration: 0.32, gain: 0.09 * strength, type: 'bandpass', f0: 520, f1: 1100, q: 0.7, attack: 0.11, curve: 'lin' });
    this._noise({ time: t + 0.12, duration: 0.24, gain: 0.05 * strength, type: 'highpass', f0: 2400, f1: 3600, q: 0.5, attack: 0.08, curve: 'lin' });
  }

  inspectMechanism() {
    if (!this.ready) return;
    const t = this.now();
    this._noise({ time: t, duration: 0.035, gain: 0.26, type: 'bandpass', f0: 2400, f1: 1500, q: 2.4, attack: 0.0005 });
    this._tone({ time: t + 0.004, type: 'square', f0: 1150, f1: 640, duration: 0.025, gain: 0.07 });
    this._tone({ time: t + 0.008, type: 'sine', f0: 180, f1: 100, duration: 0.05, gain: 0.12 });
  }

  hitSteel(bullseye = false) {
    if (!this.ready) return;
    const t = this.now() + 0.006;
    const base = bullseye ? 1180 : 880;
    this._tone({ time: t, type: 'sine', f0: base, f1: base * 0.94, duration: 0.42, gain: 0.3, attack: 0.001, wet: 0.35, pan: 0.05 });
    this._tone({ time: t, type: 'triangle', f0: base * 2.41, f1: base * 2.3, duration: 0.26, gain: 0.13, attack: 0.001, wet: 0.3, pan: 0.05 });
    this._tone({ time: t, type: 'sine', f0: base * 3.87, f1: base * 3.6, duration: 0.16, gain: 0.06, attack: 0.001, wet: 0.2, pan: 0.05 });
    this._noise({ time: t, duration: 0.03, gain: 0.32, type: 'highpass', f0: 3200, f1: 1800, q: 0.7, attack: 0.0005 });
    if (bullseye) {
      this._tone({ time: t + 0.045, type: 'sine', f0: 1760, f1: 1700, duration: 0.3, gain: 0.11, attack: 0.004, wet: 0.3 });
    }
  }

  hitWorld() {
    if (!this.ready) return;
    const t = this.now() + 0.004;
    this._noise({ time: t, duration: 0.08, gain: 0.22, type: 'lowpass', f0: 1300, f1: 320, q: 0.8, attack: 0.001, wet: 0.35 });
    this._tone({ time: t, type: 'sine', f0: 140, f1: 70, duration: 0.07, gain: 0.16, attack: 0.001, wet: 0.2 });
  }

  casingPing() {
    if (!this.ready) return;
    const t = this.now();
    const f = 2600 + Math.random() * 900;
    this._tone({ time: t, type: 'sine', f0: f, f1: f * 0.92, duration: 0.12, gain: 0.045, attack: 0.001, pan: 0.55, wet: 0.25 });
    this._tone({ time: t, type: 'sine', f0: f * 1.73, f1: f * 1.6, duration: 0.08, gain: 0.025, attack: 0.001, pan: 0.55, wet: 0.2 });
  }

  uiClick() {
    if (!this.ready) return;
    const t = this.now();
    this._tone({ time: t, type: 'sine', f0: 660, f1: 440, duration: 0.06, gain: 0.09, attack: 0.001 });
    this._noise({ time: t, duration: 0.025, gain: 0.08, type: 'highpass', f0: 2600, f1: 2000, q: 0.6 });
  }
}
