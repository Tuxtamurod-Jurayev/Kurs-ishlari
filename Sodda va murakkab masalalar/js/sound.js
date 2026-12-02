// Web Audio API sound synthesizer — works offline without external audio files
(function (global) {
  let audioCtx = null;

  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = global.AudioContext || global.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume || 0.14, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  global.SoundEffects = {
    click: function (enabled) {
      if (enabled === false) return;
      playTone(540, 0.06, 'triangle', 0.1, 0);
    },
    correct: function (enabled) {
      if (enabled === false) return;
      playTone(523.25, 0.12, 'sine', 0.15, 0);
      playTone(659.25, 0.12, 'sine', 0.15, 0.09);
      playTone(783.99, 0.22, 'sine', 0.16, 0.18);
    },
    wrong: function (enabled) {
      if (enabled === false) return;
      playTone(310, 0.14, 'triangle', 0.12, 0);
      playTone(255, 0.2, 'triangle', 0.12, 0.11);
    },
    unlock: function (enabled) {
      if (enabled === false) return;
      playTone(440, 0.12, 'sine', 0.14, 0);
      playTone(554.37, 0.12, 'sine', 0.14, 0.1);
      playTone(659.25, 0.14, 'sine', 0.15, 0.2);
      playTone(880, 0.28, 'sine', 0.17, 0.31);
    },
    celebrate: function (enabled) {
      if (enabled === false) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
      const delays = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
      notes.forEach(function (n, idx) {
        playTone(n, idx === notes.length - 1 ? 0.38 : 0.14, 'sine', 0.15, delays[idx]);
      });
    },
  };
})(window);
