/* ==========================================================================
   WEB AUDIO API OVOZ SINTEZATORI (Tashqi .mp3 fayllarsiz oflayn ishlaydi)
   ========================================================================== */

(function (global) {
  const AudioEngine = {
    ctx: null,
    muted: false,

    init() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
    },

    setMuted(flag) {
      this.muted = !!flag;
    },

    tone(freq, duration = 0.14, type = 'sine', volume = 0.16, delay = 0) {
      if (this.muted) return;
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    },

    click() {
      this.tone(520, 0.06, 'triangle', 0.12);
    },

    pop() {
      this.tone(660, 0.08, 'sine', 0.14);
    },

    count(step) {
      const scale = [261.6, 293.7, 329.6, 349.2, 392.0, 440.0, 493.9, 523.3, 587.3, 659.3, 784.0];
      const freq = scale[Math.min(Math.max(step - 1, 0), scale.length - 1)];
      this.tone(freq, 0.16, 'sine', 0.18);
    },

    correct() {
      this.tone(523.25, 0.13, 'triangle', 0.18, 0);
      this.tone(659.25, 0.13, 'triangle', 0.18, 0.09);
      this.tone(783.99, 0.22, 'triangle', 0.2, 0.18);
    },

    wrong() {
      this.tone(240, 0.16, 'sawtooth', 0.1, 0);
      this.tone(190, 0.22, 'sawtooth', 0.1, 0.13);
    },

    hint() {
      this.tone(740, 0.1, 'sine', 0.14, 0);
      this.tone(987.7, 0.18, 'sine', 0.14, 0.09);
    },

    coin() {
      this.tone(1318.5, 0.08, 'sine', 0.12, 0);
      this.tone(1760, 0.14, 'sine', 0.12, 0.06);
    },

    fanfare() {
      const notes = [
        [523.25, 0.12, 0],
        [659.25, 0.12, 0.12],
        [783.99, 0.12, 0.24],
        [1046.5, 0.35, 0.36]
      ];
      notes.forEach(([f, d, t]) => this.tone(f, d, 'triangle', 0.2, t));
    },

    welcome() {
      this.tone(440, 0.1, 'sine', 0.14, 0);
      this.tone(554.37, 0.1, 'sine', 0.14, 0.1);
      this.tone(659.25, 0.18, 'sine', 0.16, 0.2);
    }
  };

  global.AudioEngine = AudioEngine;
})(window);
