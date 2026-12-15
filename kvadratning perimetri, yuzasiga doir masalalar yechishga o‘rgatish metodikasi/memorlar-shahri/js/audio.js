/* ==========================================================================
   audio.js — Web Audio API sintez tovushlari (100% oflayn, tashqi faylsiz)
   ========================================================================== */

const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function getCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    playClick() {
      playTone(520, 0.07, 'triangle', 0.1);
    },
    playFence() {
      playTone(392, 0.11, 'triangle', 0.14, 0);
      playTone(523.25, 0.12, 'sine', 0.12, 0.06);
    },
    playTile() {
      playTone(620, 0.09, 'sine', 0.12, 0);
      playTone(780, 0.08, 'sine', 0.08, 0.04);
    },
    playSuccess() {
      playTone(523.25, 0.14, 'triangle', 0.15, 0);
      playTone(659.25, 0.14, 'triangle', 0.15, 0.1);
      playTone(783.99, 0.22, 'triangle', 0.16, 0.2);
    },
    playError() {
      playTone(230, 0.16, 'sawtooth', 0.08, 0);
      playTone(185, 0.22, 'sawtooth', 0.08, 0.12);
    },
    playFanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        playTone(n, i === 3 ? 0.45 : 0.15, 'triangle', 0.16, i * 0.11);
      });
    }
  };
})();
