window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Audio = {
  ctx: null,
  musicInterval: null,

  ensureCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
    const State = window.AlgebraWorld.State;
    if (!State.settings.soundEnabled || !State.settings.effectsEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  },

  click() {
    this.playTone(520, 0.06, 'triangle', 0.08);
  },

  correct() {
    this.playTone(523.25, 0.12, 'sine', 0.12, 0);
    this.playTone(659.25, 0.14, 'sine', 0.12, 0.09);
    this.playTone(783.99, 0.22, 'sine', 0.14, 0.18);
  },

  wrong() {
    this.playTone(300, 0.14, 'triangle', 0.09, 0);
    this.playTone(240, 0.18, 'triangle', 0.08, 0.12);
  },

  levelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playTone(f, 0.2, 'sine', 0.13, idx * 0.1);
    });
  },

  startMusic() {
    this.stopMusic();
    const State = window.AlgebraWorld.State;
    if (!State.settings.musicEnabled || !State.settings.soundEnabled) return;

    const notes = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 392.0];
    let step = 0;
    this.musicInterval = setInterval(() => {
      if (!State.settings.musicEnabled || !State.settings.soundEnabled) {
        this.stopMusic();
        return;
      }
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(notes[step % notes.length], ctx.currentTime);
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.48);
      step++;
    }, 550);
  },

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  },

  syncMusic() {
    const State = window.AlgebraWorld.State;
    if (State.settings.musicEnabled && State.settings.soundEnabled) {
      this.startMusic();
    } else {
      this.stopMusic();
    }
  }
};
