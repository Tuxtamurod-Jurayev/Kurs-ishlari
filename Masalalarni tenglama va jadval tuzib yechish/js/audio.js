/**
 * Offline-ready Web Audio API Sound Effects & Speech Synthesis
 */
class AudioManager {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.musicEnabled = false;
    this.musicInterval = null;
  }

  initSettings(settings) {
    this.soundEnabled = settings?.soundEnabled ?? true;
    this.musicEnabled = settings?.musicEnabled ?? false;
    if (this.musicEnabled) this.startMusic();
  }

  _ensureCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  _tone(freq, duration = 0.14, type = 'sine', gainVal = 0.12, delay = 0) {
    if (!this.soundEnabled) return;
    try {
      this._ensureCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore audio errors when autoplay is restricted
    }
  }

  playClick() {
    this._tone(520, 0.06, 'triangle', 0.08);
  }

  playCorrect() {
    this._tone(523.25, 0.12, 'sine', 0.14, 0);
    this._tone(659.25, 0.12, 'sine', 0.14, 0.1);
    this._tone(783.99, 0.22, 'sine', 0.16, 0.2);
  }

  playWrong() {
    this._tone(260, 0.16, 'sawtooth', 0.08, 0);
    this._tone(210, 0.22, 'sawtooth', 0.08, 0.14);
  }

  playReward() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this._tone(f, 0.18, 'triangle', 0.14, idx * 0.09);
    });
  }

  startMusic() {
    this.stopMusic();
    if (!this.musicEnabled) return;
    const notes = [392, 440, 523.25, 493.88, 392, 329.63, 392, 440];
    let step = 0;
    this.musicInterval = setInterval(() => {
      if (!this.musicEnabled) return;
      try {
        this._ensureCtx();
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[step % notes.length], now);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);
        step++;
      } catch {
        // Ignore
      }
    }, 650);
  }

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }

  speakText(text) {
    if (!this.soundEnabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'uz-UZ';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore if speech synthesis is unavailable
    }
  }
}

export const audio = new AudioManager();
