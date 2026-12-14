/**
 * Ovoz effektlari moduli (Web Audio API orqali oflayn ishlaydi)
 */
import { state } from './state.js';

let audioCtx = null;

function getCtx() {
  if (!state.settings.soundEnabled) return null;
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.12, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(gainVal, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration);
}

export function playClick() {
  playTone(540, 0.06, 'triangle', 0.08);
}

export function playSuccess() {
  playTone(523.25, 0.12, 'sine', 0.12, 0);
  playTone(659.25, 0.12, 'sine', 0.12, 0.09);
  playTone(783.99, 0.2, 'sine', 0.14, 0.18);
}

export function playError() {
  playTone(260, 0.15, 'sawtooth', 0.07, 0);
  playTone(210, 0.2, 'sawtooth', 0.07, 0.12);
}

export function playVictory() {
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    playTone(f, 0.22, 'triangle', 0.13, idx * 0.11);
  });
}
