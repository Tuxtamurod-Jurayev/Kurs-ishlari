/**
 * SoundFX & TTS (Ovozli hamrohlik)
 * Web Audio API orqali yoqimli o‘yin effektlari + Web Speech API (o‘zbekcha o‘qib berish)
 */
window.SoundManager = (function () {
  let audioCtx = null;
  let enabled = true;

  function ensureCtx() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    if (!enabled) return;
    const ctx = ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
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

  function playClick() {
    playTone(540, 0.07, 'triangle', 0.1);
  }

  function playCorrect() {
    playTone(523.25, 0.13, 'sine', 0.16, 0);      // C5
    playTone(659.25, 0.13, 'sine', 0.16, 0.1);    // E5
    playTone(783.99, 0.22, 'sine', 0.18, 0.2);    // G5
  }

  function playHint() {
    playTone(340, 0.16, 'triangle', 0.13, 0);
    playTone(290, 0.22, 'triangle', 0.12, 0.12);
  }

  function playFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      playTone(n, idx === 3 ? 0.45 : 0.15, 'triangle', 0.18, idx * 0.12);
    });
  }

  function speak(text) {
    if (!enabled || !('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.rate = 0.95;
      utter.pitch = 1.08;
      // O‘zbek yoki mos ovozni izlash
      const voices = window.speechSynthesis.getVoices();
      const uzVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('uz'));
      const trVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
      if (uzVoice) {
        utter.voice = uzVoice;
        utter.lang = uzVoice.lang;
      } else if (trVoice) {
        // Lotin yozuvli o‘zbek matnini turkcha talaffuz inglizchaga qaraganda ancha yaqin o‘qiydi
        utter.voice = trVoice;
        utter.lang = trVoice.lang;
      } else {
        utter.lang = 'uz-UZ';
      }
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // TTS qo‘llab-quvvatlanmasa jim o‘tadi
    }
  }

  function stopSpeak() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function toggle() {
    enabled = !enabled;
    if (!enabled) stopSpeak();
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  return {
    playClick,
    playCorrect,
    playHint,
    playFanfare,
    speak,
    stopSpeak,
    toggle,
    isEnabled
  };
})();
