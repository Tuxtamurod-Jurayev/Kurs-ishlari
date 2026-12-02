window.GW = window.GW || {};

GW.audio = {
  ctx: null,
  musicTimer: null,

  _getCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  play(type) {
    if (!GW.state.settings.sfx) return;
    const ctx = this._getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    if (type === 'click') {
      this._tone(ctx, 520, 0.05, 'sine', 0.08, now);
    } else if (type === 'correct') {
      this._tone(ctx, 523.25, 0.1, 'triangle', 0.15, now);
      this._tone(ctx, 659.25, 0.1, 'triangle', 0.15, now + 0.09);
      this._tone(ctx, 783.99, 0.18, 'triangle', 0.16, now + 0.18);
    } else if (type === 'wrong') {
      this._tone(ctx, 280, 0.14, 'sawtooth', 0.08, now);
      this._tone(ctx, 220, 0.18, 'sawtooth', 0.08, now + 0.12);
    } else if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        this._tone(ctx, freq, 0.16, 'triangle', 0.15, now + i * 0.1);
      });
    }
  },

  _tone(ctx, freq, duration, type, volume, startTime) {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startTime);
      osc.stop(startTime + duration);
    } catch {}
  },

  toggleMusic(enabled) {
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (!enabled) return;
    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 392.0, 440.0];
    let idx = 0;
    this.musicTimer = setInterval(() => {
      if (!GW.state.settings.music) return;
      const ctx = this._getCtx();
      if (!ctx) return;
      this._tone(ctx, notes[idx % notes.length], 0.35, 'sine', 0.035, ctx.currentTime);
      idx++;
    }, 650);
  }
};
