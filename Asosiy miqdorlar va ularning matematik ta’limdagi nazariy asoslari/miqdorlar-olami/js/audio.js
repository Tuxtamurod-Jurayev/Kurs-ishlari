/**
 * audio.js — Web Audio API orqali ovoz effektlari va fon musiqasi (100% offline)
 */
window.AudioManager = (function () {
  let ctx = null;
  let soundEnabled = true;
  let musicEnabled = false;
  let musicTimer = null;

  function ensureCtx() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    if (!soundEnabled) return;
    const audioCtx = ensureCtx();
    if (!audioCtx) return;

    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function click() {
    playTone(540, 0.06, 'triangle', 0.08);
  }

  function correct() {
    playTone(523.25, 0.11, 'sine', 0.14, 0);
    playTone(659.25, 0.12, 'sine', 0.14, 0.08);
    playTone(783.99, 0.22, 'triangle', 0.16, 0.16);
  }

  function wrong() {
    playTone(260, 0.15, 'sawtooth', 0.08, 0);
    playTone(200, 0.22, 'sawtooth', 0.08, 0.12);
  }

  function water() {
    if (!soundEnabled) return;
    playTone(420, 0.09, 'sine', 0.08, 0);
    playTone(520, 0.09, 'sine', 0.08, 0.06);
    playTone(640, 0.12, 'sine', 0.08, 0.12);
  }

  function achievement() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, 0.22, 'triangle', 0.15, i * 0.09));
  }

  function stageComplete() {
    const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => playTone(n, 0.25, 'sine', 0.16, i * 0.1));
  }

  function startMusicLoop() {
    stopMusicLoop();
    if (!musicEnabled) return;
    const melody = [261.63, 329.63, 392.0, 329.63, 293.66, 349.23, 440.0, 349.23];
    let step = 0;
    musicTimer = setInterval(() => {
      if (!musicEnabled) return;
      const audioCtx = ensureCtx();
      if (!audioCtx) return;
      const freq = melody[step % melody.length];
      step++;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.5);
    }, 550);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function setConfig({ sound, music }) {
    if (typeof sound === 'boolean') soundEnabled = sound;
    if (typeof music === 'boolean') {
      musicEnabled = music;
      if (musicEnabled) startMusicLoop();
      else stopMusicLoop();
    }
  }

  return {
    click,
    correct,
    wrong,
    water,
    achievement,
    stageComplete,
    setConfig
  };
})();
