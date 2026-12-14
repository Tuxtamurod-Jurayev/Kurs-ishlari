(function (global) {
  let audioCtx = null;
  let enabled = true;

  function getCtx() {
    if (!enabled) return null;
    if (!audioCtx) {
      const Ctx = global.AudioContext || global.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', startOffset = 0, volume = 0.14) {
    const ctx = getCtx();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const Sound = {
    setEnabled(flag) {
      enabled = Boolean(flag);
    },
    isEnabled() {
      return enabled;
    },
    playClick() {
      playTone(520, 0.06, 'triangle', 0, 0.08);
    },
    playCorrect() {
      playTone(523.25, 0.12, 'triangle', 0, 0.14);
      playTone(659.25, 0.12, 'triangle', 0.09, 0.14);
      playTone(783.99, 0.2, 'triangle', 0.18, 0.16);
    },
    playWrong() {
      playTone(260, 0.16, 'sine', 0, 0.12);
      playTone(210, 0.22, 'sine', 0.12, 0.1);
    },
    playBorrow() {
      playTone(440, 0.09, 'sine', 0, 0.1);
      playTone(620, 0.11, 'sine', 0.07, 0.1);
    },
    playStar() {
      playTone(659.25, 0.1, 'sine', 0, 0.12);
      playTone(880, 0.12, 'sine', 0.08, 0.14);
      playTone(1046.5, 0.22, 'sine', 0.16, 0.15);
    },
    playUnlock() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        playTone(f, 0.16, 'triangle', idx * 0.09, 0.14);
      });
    }
  };

  global.MathApp = global.MathApp || {};
  global.MathApp.Sound = Sound;
})(window);
