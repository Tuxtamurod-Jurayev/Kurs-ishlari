(function (global) {
  'use strict';

  let audioCtx = null;
  let enabled = true;

  function getContext() {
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

  function playTone(freq, duration, type = 'sine', delay = 0, gainVal = 0.14) {
    const ctx = getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playCorrect() {
    playTone(523.25, 0.14, 'triangle', 0, 0.16);   // C5
    playTone(659.25, 0.18, 'triangle', 0.09, 0.16); // E5
    playTone(783.99, 0.24, 'triangle', 0.18, 0.16); // G5
  }

  function playWrong() {
    playTone(280, 0.16, 'sine', 0, 0.12);
    playTone(220, 0.22, 'sine', 0.12, 0.12);
  }

  function playClick() {
    playTone(440, 0.05, 'sine', 0, 0.06);
  }

  function playStageComplete() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, 0.22, 'triangle', idx * 0.09, 0.15);
    });
  }

  function setEnabled(val) {
    enabled = Boolean(val);
  }

  function isEnabled() {
    return enabled;
  }

  global.SoundManager = {
    playCorrect,
    playWrong,
    playClick,
    playStageComplete,
    setEnabled,
    isEnabled
  };
})(window);
