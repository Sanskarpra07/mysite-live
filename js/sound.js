// Synthesized Web Audio API engine — zero external assets required.
export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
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

  setEnabled(on) {
    this.enabled = Boolean(on);
    if (this.enabled) {
      this.ensureContext();
      this.tone({ freq: 520, endFreq: 780, duration: 0.08, gain: 0.045, type: 'triangle' });
    }
  }

  tone({ freq = 440, endFreq = null, duration = 0.07, gain = 0.04, type = 'sine', delay = 0 }) {
    if (!this.enabled) return;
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

  hover() {
    this.tone({ freq: 680, endFreq: 920, duration: 0.045, gain: 0.022, type: 'sine' });
  }

  click() {
    this.tone({ freq: 420, endFreq: 860, duration: 0.07, gain: 0.04, type: 'triangle' });
  }

  open() {
    this.tone({ freq: 300, endFreq: 620, duration: 0.14, gain: 0.045, type: 'triangle' });
    this.tone({ freq: 600, endFreq: 880, duration: 0.12, gain: 0.03, type: 'sine', delay: 0.05 });
  }

  close() {
    this.tone({ freq: 520, endFreq: 260, duration: 0.12, gain: 0.038, type: 'triangle' });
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
