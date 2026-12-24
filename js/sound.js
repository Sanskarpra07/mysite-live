// Synthesized Web Audio API engine — ambient server-room pad + per-station cues.
const STATION_NOTES = {
  domains: 293.66,    // D4
  works: 329.63,      // E4
  contact: 392.0,     // G4
  experience: 261.63, // C4
  skills: 440.0,      // A4
  resume: 349.23,     // F4
  about: 493.88,      // B4
};

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientGain = null;
    this.ambientOscs = [];
    this.hidden = Boolean(document.hidden);

    document.addEventListener('visibilitychange', () => {
      this.hidden = Boolean(document.hidden);
      this.syncAmbient();
    });
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  initAmbient() {
    const ctx = this.ensureContext();
    if (!ctx || this.ambientGain) return;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 180;
    filter.Q.value = 0.8;

    const gain = ctx.createGain();
    gain.gain.value = 0.0001;

    filter.connect(gain);
    gain.connect(ctx.destination);

    // Very soft fifth drone (A1 + E2) — calm server-room atmosphere
    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.value = 55;
    osc1.connect(filter);

    const osc2 = ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.value = 82.41;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.35;
    osc2.connect(subGain);
    subGain.connect(filter);

    osc1.start();
    osc2.start();

    this.ambientGain = gain;
    this.ambientOscs = [osc1, osc2];
  }

  syncAmbient() {
    if (!this.ambientGain || !this.ctx) return;
    const now = this.ctx.currentTime;
    const target = this.enabled && !this.hidden ? 0.018 : 0.0001;
    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setTargetAtTime(target, now, 0.25);
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    if (this.enabled) {
      this.initAmbient();
      this.tone({ freq: 520, endFreq: 780, duration: 0.08, gain: 0.045, type: 'triangle' });
    }
    this.syncAmbient();
  }

  tone({ freq = 440, endFreq = null, duration = 0.07, gain = 0.04, type = 'sine', delay = 0 }) {
    if (!this.enabled || this.hidden) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(gain, now + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  hover(stationId) {
    const base = STATION_NOTES[stationId] ? STATION_NOTES[stationId] * 1.9 : 680;
    this.tone({ freq: base, endFreq: base * 1.22, duration: 0.045, gain: 0.02, type: 'sine' });
  }

  click() {
    this.tone({ freq: 420, endFreq: 860, duration: 0.07, gain: 0.04, type: 'triangle' });
  }

  open(stationId) {
    const base = STATION_NOTES[stationId] || 320;
    this.tone({ freq: base, endFreq: base * 1.5, duration: 0.14, gain: 0.045, type: 'triangle' });
    this.tone({ freq: base * 1.5, endFreq: base * 2, duration: 0.13, gain: 0.03, type: 'sine', delay: 0.055 });
  }

  close() {
    this.tone({ freq: 520, endFreq: 260, duration: 0.12, gain: 0.038, type: 'triangle' });
  }

  copy() {
    this.tone({ freq: 660, duration: 0.06, gain: 0.032, type: 'triangle' });
    this.tone({ freq: 990, duration: 0.09, gain: 0.03, type: 'sine', delay: 0.05 });
  }

  terminal() {
    this.tone({ freq: 580, endFreq: 760, duration: 0.055, gain: 0.028, type: 'sine' });
  }

  achievement() {
    this.tone({ freq: 523.25, duration: 0.1, gain: 0.04, type: 'triangle', delay: 0 });
    this.tone({ freq: 659.25, duration: 0.11, gain: 0.04, type: 'triangle', delay: 0.08 });
    this.tone({ freq: 783.99, duration: 0.18, gain: 0.045, type: 'sine', delay: 0.16 });
  }

  toggle() {
    this.tone({ freq: 740, endFreq: 520, duration: 0.06, gain: 0.03, type: 'square' });
  }
}
