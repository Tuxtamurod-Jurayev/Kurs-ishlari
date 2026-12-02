/**
 * Ovoz effektlari moduli (Web Audio API — internet bo‘lmaganda ham to‘liq ishlaydi)
 */

import { getState } from './state.js';

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = 'sine', gainVal = 0.12, delay = 0) {
  if (!getState().settings.soundEnabled) return;
  const ctx = getAudioContext();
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
  playTone(520, 0.06, 'triangle', 0.08);
}

export function playCorrect() {
  playTone(523.25, 0.12, 'sine', 0.13, 0);
  playTone(659.25, 0.14, 'sine', 0.13, 0.09);
  playTone(783.99, 0.22, 'sine', 0.14, 0.18);
}

export function playWrong() {
  playTone(240, 0.16, 'sawtooth', 0.08, 0);
  playTone(190, 0.22, 'sawtooth', 0.07, 0.12);
}

export function playLevelUp() {
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => playTone(n, 0.18, 'triangle', 0.13, idx * 0.08));
}
