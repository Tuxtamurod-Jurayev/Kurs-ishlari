/* ==========================================================================
   TO‘PLAMLAR OLAMI — WEB AUDIO API TOVUSH SINTEZATORI (100% OFLAYN)
   ========================================================================== */

const SoundFX = (() => {
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem('toplamlar_muted') === 'true';
  } catch (_) {
    muted = false;
  }

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    const audioCtx = ensureContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted() {
      return muted;
    },

    toggleMute() {
      muted = !muted;
      try {
        localStorage.setItem('toplamlar_muted', String(muted));
      } catch (_) {}
      if (!muted) this.click();
      return muted;
    },

    click() {
      playTone(540, 0.07, 'triangle', 0.1);
    },

    pop() {
      const audioCtx = ensureContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    },

    correct() {
      // Quvnoq major akkord (C5 -> E5 -> G5)
      playTone(523.25, 0.16, 'triangle', 0.14, 0);
      playTone(659.25, 0.18, 'triangle', 0.14, 0.08);
      playTone(783.99, 0.28, 'sine', 0.16, 0.16);
    },

    wrong() {
      // Yumshoq past ohang (bolalarni cho‘chitmaydigan)
      playTone(230, 0.16, 'sine', 0.13, 0);
      playTone(185, 0.24, 'sine', 0.13, 0.12);
    },

    star() {
      playTone(880, 0.14, 'sine', 0.12, 0);
      playTone(1174.66, 0.22, 'triangle', 0.13, 0.09);
    },

    tick() {
      playTone(680, 0.04, 'square', 0.04, 0);
    },

    fanfare() {
      // Bosqich yakuni fanfarasi (C5 - E5 - G5 - C6)
      const notes = [
        { f: 523.25, t: 0.0, d: 0.16 },
        { f: 659.25, t: 0.12, d: 0.16 },
        { f: 783.99, t: 0.24, d: 0.16 },
        { f: 1046.5, t: 0.36, d: 0.42 }
      ];
      notes.forEach((n) => playTone(n.f, n.d, 'triangle', 0.16, n.t));
    }
  };
})();
