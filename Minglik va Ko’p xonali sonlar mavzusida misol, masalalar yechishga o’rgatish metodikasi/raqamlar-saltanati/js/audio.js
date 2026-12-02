/**
 * audio.js — Offline Web Audio API tovush effektlari tizimi.
 * Tugma, to‘g‘ri javob, xato javob, mukofot va bosqich yakuni ovozlari.
 */
(function (RS) {
  'use strict';

  let ctx = null;
  let enabled = true;

  function getContext() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', delay = 0, gainVal = 0.14) {
    const audioCtx = getContext();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function setEnabled(val) {
    enabled = Boolean(val);
  }

  function isEnabled() {
    return enabled;
  }

  function playClick() {
    playTone(520, 0.06, 'triangle', 0, 0.08);
  }

  function playCorrect() {
    playTone(523.25, 0.12, 'sine', 0, 0.14);
    playTone(659.25, 0.16, 'sine', 0.09, 0.14);
  }

  function playWrong() {
    playTone(240, 0.16, 'sawtooth', 0, 0.09);
    playTone(190, 0.22, 'sawtooth', 0.12, 0.09);
  }

  function playReward() {
    playTone(523.25, 0.12, 'triangle', 0, 0.14);
    playTone(659.25, 0.12, 'triangle', 0.1, 0.14);
    playTone(783.99, 0.18, 'triangle', 0.2, 0.16);
    playTone(1046.5, 0.28, 'triangle', 0.32, 0.16);
  }

  function playLevelComplete() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => playTone(n, 0.16, 'sine', idx * 0.1, 0.15));
  }

  RS.Audio = {
    setEnabled,
    isEnabled,
    playClick,
    playCorrect,
    playWrong,
    playReward,
    playLevelComplete
  };
})(window.RS = window.RS || {});
