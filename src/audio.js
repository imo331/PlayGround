// Lightweight procedural engine + tyre audio (no external assets, starts on user gesture).
export class GameAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.started = false;
    this.nodes = null;
    this.skidGain = 0;
  }

  init() {
    if (this.started) {
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = this.enabled ? 0.55 : 0;
      master.connect(ctx.destination);
      this.master = master;

      // engine: two detuned oscillators through a low-pass
      const engGain = ctx.createGain();
      engGain.gain.value = 0.0;
      const engFilter = ctx.createBiquadFilter();
      engFilter.type = 'lowpass';
      engFilter.frequency.value = 420;
      engFilter.Q.value = 1.2;
      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.value = 55;
      const osc2 = ctx.createOscillator();
      osc2.type = 'square';
      osc2.frequency.value = 27.5;
      const oscGain2 = ctx.createGain();
      oscGain2.gain.value = 0.35;
      osc1.connect(engFilter);
      osc2.connect(oscGain2);
      oscGain2.connect(engFilter);
      engFilter.connect(engGain);
      engGain.connect(master);
      osc1.start();
      osc2.start();

      // tyre / wind noise
      const bufferLen = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferLen, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufferLen; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.04 * white) / 1.04;
        data[i] = last * 3.2;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      const skidFilter = ctx.createBiquadFilter();
      skidFilter.type = 'bandpass';
      skidFilter.frequency.value = 1600;
      skidFilter.Q.value = 2.2;
      const skidGain = ctx.createGain();
      skidGain.gain.value = 0;
      noise.connect(skidFilter);
      skidFilter.connect(skidGain);
      skidGain.connect(master);
      noise.start();

      // high squeal layer for drifting
      const squeal = ctx.createOscillator();
      squeal.type = 'triangle';
      squeal.frequency.value = 920;
      const squealGain = ctx.createGain();
      squealGain.gain.value = 0;
      squeal.connect(squealGain);
      squealGain.connect(master);
      squeal.start();

      this.nodes = { engGain, engFilter, osc1, osc2, skidGain, skidFilter, squeal, squealGain };
      this.started = true;
    } catch (e) {
      this.started = false;
    }
  }

  setEnabled(v) {
    this.enabled = v;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(v ? 0.55 : 0, this.ctx.currentTime, 0.05);
    }
  }

  update({ rpm = 0.25, throttle = 0, speed = 0, drifting = false, handbrake = false, active = true, dt = 0.016 }) {
    if (!this.started || !this.nodes || !this.ctx) return;
    const t = this.ctx.currentTime;
    const n = this.nodes;
    if (!active || !this.enabled) {
      n.engGain.gain.setTargetAtTime(0, t, 0.08);
      n.skidGain.gain.setTargetAtTime(0, t, 0.08);
      n.squealGain.gain.setTargetAtTime(0, t, 0.08);
      return;
    }
    const baseFreq = 48 + rpm * 155 + speed * 0.45;
    n.osc1.frequency.setTargetAtTime(baseFreq, t, 0.04);
    n.osc2.frequency.setTargetAtTime(baseFreq * 0.5, t, 0.04);
    n.engFilter.frequency.setTargetAtTime(300 + throttle * 620 + rpm * 500, t, 0.08);
    n.engGain.gain.setTargetAtTime(0.085 + throttle * 0.075 + rpm * 0.035, t, 0.08);
    const slide = drifting && speed > 6 ? 1 : 0;
    const targetSkid = slide ? 0.25 + Math.min(0.35, Math.abs(speed) * 0.006) : handbrake && speed > 3 ? 0.12 : 0;
    n.skidGain.gain.setTargetAtTime(targetSkid, t, 0.06);
    n.skidFilter.frequency.setTargetAtTime(1200 + speed * 12, t, 0.1);
    n.squealGain.gain.setTargetAtTime(slide ? 0.035 + Math.min(0.05, Math.abs(speed) * 0.001) : 0, t, 0.07);
    n.squeal.frequency.setTargetAtTime(780 + speed * 9, t, 0.1);
    void dt;
  }

  chime(final = false) {
    if (!this.started || !this.ctx || !this.enabled) return;
    try {
      const ctx = this.ctx;
      const t0 = ctx.currentTime;
      const notes = final ? [523.25, 659.25, 783.99, 1046.5] : [783.99, 1046.5];
      notes.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, t0 + i * 0.09);
        g.gain.setValueAtTime(0.0001, t0 + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.16, t0 + i * 0.09 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.09 + 0.42);
        osc.connect(g);
        g.connect(this.master);
        osc.start(t0 + i * 0.09);
        osc.stop(t0 + i * 0.09 + 0.5);
      });
    } catch (e) {
      /* ignore */
    }
  }

  thud(intensity = 0.5) {
    if (!this.started || !this.ctx || !this.enabled) return;
    try {
      const ctx = this.ctx;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(95 + intensity * 50, t);
      osc.frequency.exponentialRampToValueAtTime(38, t + 0.22);
      g.gain.setValueAtTime(Math.min(0.6, 0.18 + intensity * 0.05), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      osc.connect(g);
      g.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.3);
    } catch (e) {
      /* ignore */
    }
  }
}
