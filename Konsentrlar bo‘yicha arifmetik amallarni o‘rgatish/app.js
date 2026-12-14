/* ==========================================================================
   ARIFMETIKA OROLLARI: KONSENTRLAR SARGUZASHTI — PURE VANILLA JS ENGINE
   No frameworks, no build tools — open index.html directly in any browser!
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'arifmetika_orollari_html_v1';

  /* ------------------------------------------------------------------------
     1. INLINE 2.5D SVG ICONOGRAPHY (stroke-width: 2.5px, rounded-cap)
     ------------------------------------------------------------------------ */
  const SVG = {
    op(type, size = 32) {
      switch (type) {
        case 'add':
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="34" height="33" rx="11" fill="#059669"/>
            <rect x="3" y="2" width="34" height="32" rx="11" fill="#10B981" stroke="#065F46" stroke-width="2.5"/>
            <path d="M20 11V25M13 18H27" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>
            <path d="M9 18L11.5 15.5M9 18L11.5 20.5M31 18L28.5 15.5M31 18L28.5 20.5" stroke="#A7F3D0" stroke-width="2" stroke-linecap="round"/>
          </svg>`;
        case 'sub':
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="34" height="33" rx="11" fill="#C2410C"/>
            <rect x="3" y="2" width="34" height="32" rx="11" fill="#F97316" stroke="#9A3412" stroke-width="2.5"/>
            <path d="M12 18H28" stroke="#FFF" stroke-width="3.8" stroke-linecap="round"/>
            <circle cx="28" cy="11" r="2.5" fill="#FFEDD5" stroke="#9A3412" stroke-width="1.5"/>
          </svg>`;
        case 'mul':
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="34" height="33" rx="11" fill="#1D4ED8"/>
            <rect x="3" y="2" width="34" height="32" rx="11" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2.5"/>
            <path d="M14 12L26 24M26 12L14 24" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="10" cy="10" r="2" fill="#BFDBFE"/><circle cx="30" cy="10" r="2" fill="#BFDBFE"/>
            <circle cx="10" cy="26" r="2" fill="#BFDBFE"/><circle cx="30" cy="26" r="2" fill="#BFDBFE"/>
          </svg>`;
        case 'div':
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="34" height="33" rx="11" fill="#6D28D9"/>
            <rect x="3" y="2" width="34" height="32" rx="11" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.5"/>
            <path d="M12 18H28" stroke="#FFF" stroke-width="3.5" stroke-linecap="round"/>
            <circle cx="20" cy="11" r="2.8" fill="#FFF"/><circle cx="20" cy="25" r="2.8" fill="#FFF"/>
          </svg>`;
        case 'rem_div':
          return `<svg width="${size + 4}" height="${size}" viewBox="0 0 44 40" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="32" height="33" rx="11" fill="#6D28D9"/>
            <rect x="3" y="2" width="32" height="32" rx="11" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.5"/>
            <path d="M11 18H27" stroke="#FFF" stroke-width="3.2" stroke-linecap="round"/>
            <circle cx="19" cy="11.5" r="2.5" fill="#FFF"/><circle cx="19" cy="24.5" r="2.5" fill="#FFF"/>
            <circle cx="36" cy="26" r="6.5" fill="#FACC15" stroke="#B45309" stroke-width="2.5"/>
            <text x="36" y="29.5" text-anchor="middle" font-size="9" font-weight="900" fill="#78350F">q</text>
          </svg>`;
        default:
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="34" height="33" rx="11" fill="#0369A1"/>
            <rect x="3" y="2" width="34" height="32" rx="11" fill="#0EA5E9" stroke="#0C4A6E" stroke-width="2.5"/>
            <path d="M12 10C9.5 13 9.5 23 12 26M28 10C30.5 13 30.5 23 28 26" stroke="#FFF" stroke-width="2.8" stroke-linecap="round"/>
            <path d="M17 18H23M20 15V21" stroke="#FDE047" stroke-width="2.8" stroke-linecap="round"/>
          </svg>`;
      }
    },

    unit(size = 26) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-label="1 birlik">
        <path d="M16 4L27 10L16 16L5 10L16 4Z" fill="#FDE047" stroke="#B45309" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M5 10L16 16V28L5 22V10Z" fill="#F59E0B" stroke="#B45309" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M27 10L16 16V28L27 22V10Z" fill="#D97706" stroke="#B45309" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`;
    },

    ten(size = 46) {
      let lines = '';
      for (let i = 1; i <= 9; i++) {
        lines += `<line x1="5" y1="${4 + i * 6.8}" x2="23" y2="${4 + i * 6.8}" stroke="#1E3A8A" stroke-width="1.5"/>`;
      }
      return `<svg width="${Math.round(size * 0.42)}" height="${size}" viewBox="0 0 28 76" fill="none" aria-label="10 o‘nlik">
        <rect x="4" y="4" width="20" height="68" rx="4" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2.5"/>
        <rect x="7" y="6" width="5" height="64" rx="2" fill="#60A5FA" opacity="0.7"/>
        ${lines}
      </svg>`;
    },

    hundred(size = 38) {
      let grid = '';
      for (let i = 1; i <= 4; i++) {
        grid += `<line x1="${4 + i * 10.4}" y1="5" x2="${4 + i * 10.4}" y2="55" stroke="#047857" stroke-width="1.4" opacity="0.7"/>
                 <line x1="5" y1="${4 + i * 10.4}" x2="55" y2="${4 + i * 10.4}" stroke="#047857" stroke-width="1.4" opacity="0.7"/>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" aria-label="100 yuzlik">
        <rect x="6" y="8" width="52" height="52" rx="6" fill="#059669"/>
        <rect x="4" y="4" width="52" height="52" rx="6" fill="#10B981" stroke="#065F46" stroke-width="2.5"/>
        ${grid}
        <rect x="18" y="20" width="24" height="20" rx="5" fill="#ECFDF5" opacity="0.92"/>
        <text x="30" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#065F46">100</text>
      </svg>`;
    },

    thousand(size = 42) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 68 68" fill="none" aria-label="1000 minglik">
        <path d="M34 6L60 19L34 32L8 19L34 6Z" fill="#FDE047" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M8 19L34 32V61L8 48V19Z" fill="#EF4444" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M60 19L34 32V61L60 48V19Z" fill="#DC2626" stroke="#991B1B" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="17" y="34" width="34" height="16" rx="5" fill="#FEF3C7" stroke="#991B1B" stroke-width="1.8"/>
        <text x="34" y="45.5" text-anchor="middle" font-size="10" font-weight="900" fill="#991B1B">1000</text>
      </svg>`;
    },

    star(filled = true, size = 24) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M16 3.5L19.7 11L28 12.2L22 18L23.4 26.3L16 22.4L8.6 26.3L10 18L4 12.2L12.3 11L16 3.5Z"
          fill="${filled ? '#FACC15' : '#E2E8F0'}" stroke="${filled ? '#B45309' : '#94A3B8'}"
          stroke-width="2.5" stroke-linejoin="round"/>
      </svg>`;
    },

    lock(size = 18) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <path d="M10 14V10.5C10 7.2 12.7 4.5 16 4.5C19.3 4.5 22 7.2 22 10.5V14" stroke="#E2E8F0" stroke-width="3" stroke-linecap="round"/>
        <rect x="6" y="13.5" width="20" height="14" rx="4" fill="#94A3B8" stroke="#1E293B" stroke-width="2.5"/>
        <circle cx="16" cy="20" r="2.2" fill="#1E293B"/>
      </svg>`;
    },

    owl(mood = 'happy', size = 64) {
      const px = mood === 'hint' ? 32 : 30;
      const px2 = mood === 'hint' ? 52 : 50;
      const lw = mood === 'celebrate' ? 'M15 44C7 34 8 24 16 32' : 'M15 42C9 48 10 58 17 56';
      const rw = mood === 'celebrate' ? 'M65 44C73 34 72 24 64 32' : 'M65 42C71 48 70 58 63 56';
      return `<svg width="${size}" height="${size}" viewBox="0 0 80 80" fill="none" aria-label="Donishmand Boyo‘g‘li">
        <ellipse cx="40" cy="46" rx="26" ry="28" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.8"/>
        <ellipse cx="40" cy="54" rx="16" ry="16" fill="#EDE9FE"/>
        <path d="M18 26L14 14L27 20M62 26L66 14L53 20" fill="#7C3AED" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M40 7L60 15L40 22L20 15L40 7Z" fill="#F59E0B" stroke="#92400E" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M56 17V25" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="30" cy="37" r="9.5" fill="#FFF" stroke="#4C1D95" stroke-width="2.5"/>
        <circle cx="50" cy="37" r="9.5" fill="#FFF" stroke="#4C1D95" stroke-width="2.5"/>
        <circle cx="${px}" cy="37" r="4.5" fill="#1E293B"/><circle cx="${px2}" cy="37" r="4.5" fill="#1E293B"/>
        <circle cx="28.5" cy="35" r="1.6" fill="#FFF"/><circle cx="48.5" cy="35" r="1.6" fill="#FFF"/>
        <path d="M36 44L40 50L44 44H36Z" fill="#F59E0B" stroke="#92400E" stroke-width="2" stroke-linejoin="round"/>
        <path d="${lw}" fill="#7C3AED" stroke="#4C1D95" stroke-width="2.5" stroke-linecap="round"/>
        <path d="${rw}" fill="#7C3AED" stroke="#4C1D95" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M30 73H36M44 73H50" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`;
    },

    tts(speaking = false, size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M5 10.5H9.5L15 6V22L9.5 17.5H5C4.2 17.5 3.5 16.8 3.5 16V12C3.5 11.2 4.2 10.5 5 10.5Z"
          fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
        <path class="${speaking ? 'tts-wave-active' : ''}" d="M19 10.5C20.4 11.8 20.4 16.2 19 17.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        <path class="${speaking ? 'tts-wave-active' : ''}" d="M22.2 7.5C25 10.6 25 17.4 22.2 20.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" opacity="0.75"/>
      </svg>`;
    },

    scratchpad(size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="17" height="20" rx="3" fill="#FEF9C3" stroke="currentColor" stroke-width="2.5"/>
        <path d="M8 9H17M8 14H15M8 19H12" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        <path d="M17.5 19.5L23.5 13.5L25.5 15.5L19.5 21.5L16.5 22.5L17.5 19.5Z" fill="#F59E0B" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>`;
    },

    inverse(size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M21 10C19.5 7 16.5 5.5 13 5.5C8.5 5.5 5 9 5 13.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M18 10H22V6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M7 18C8.5 21 11.5 22.5 15 22.5C19.5 22.5 23 19 23 14.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M10 18H6V22" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    bulb(size = 22) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M14 4C9.8 4 6.5 7.2 6.5 11.2C6.5 13.8 8 16 10 17.5V20C10 20.8 10.7 21.5 11.5 21.5H16.5C17.3 21.5 18 20.8 18 20V17.5C20 16 21.5 13.8 21.5 11.2C21.5 7.2 18.2 4 14 4Z"
          fill="#FDE047" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M11 24.5H17" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`;
    },

    apple(crossed = false, size = 32) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-label="Olma">
        <path d="M18 10C14 8 8 10.5 8 17.5C8 24.5 13 30 18 30C23 30 28 24.5 28 17.5C28 10.5 22 8 18 10Z"
          fill="${crossed ? '#FCA5A5' : '#EF4444'}" stroke="#991B1B" stroke-width="2.3"/>
        <path d="M18 10C18 7 19.5 5 22 4" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M18 9C15 6 12 6.5 12 9C14.5 10.5 16.5 10 18 9Z" fill="#22C55E" stroke="#166534" stroke-width="1.8"/>
        ${crossed ? '<path d="M8 8L28 28M28 8L8 28" stroke="#991B1B" stroke-width="3" stroke-linecap="round"/>' : ''}
      </svg>`;
    },

    plum(size = 32) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-label="Olxo‘ri">
        <ellipse cx="18" cy="20" rx="10.5" ry="11.5" fill="#7E22CE" stroke="#3B0764" stroke-width="2.4"/>
        <path d="M18 9V5" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M18 8C21 5.5 24 6 24.5 8.5C22 10 20 9.5 18 8Z" fill="#22C55E" stroke="#166534" stroke-width="1.8"/>
        <ellipse cx="13" cy="17" rx="2.2" ry="4" fill="#E9D5FF" opacity="0.55"/>
      </svg>`;
    },

    basket(size = 58) {
      return `<svg width="${size}" height="${Math.round(size * 0.7)}" viewBox="0 0 80 56" fill="none" aria-label="Savat">
        <path d="M10 18H70L62 49C61.3 51.5 59 53 56.5 53H23.5C21 53 18.7 51.5 18 49L10 18Z" fill="#D97706" stroke="#78350F" stroke-width="2.8" stroke-linejoin="round"/>
        <rect x="6" y="13" width="68" height="9" rx="4.5" fill="#F59E0B" stroke="#78350F" stroke-width="2.8"/>
        <line x1="25" y1="22" x2="28" y2="52" stroke="#92400E" stroke-width="2.2"/>
        <line x1="40" y1="22" x2="40" y2="52" stroke="#92400E" stroke-width="2.2"/>
        <line x1="55" y1="22" x2="52" y2="52" stroke="#92400E" stroke-width="2.2"/>
        <line x1="15" y1="35" x2="65" y2="35" stroke="#92400E" stroke-width="2.2"/>
      </svg>`;
    },

    rocketFuel(size = 36) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none" aria-label="Yoqilg‘i kapsulasi">
        <rect x="10" y="6" width="16" height="24" rx="7" fill="#38BDF8" stroke="#0369A1" stroke-width="2.5"/>
        <rect x="13" y="13" width="10" height="12" rx="3" fill="#FACC15"/>
        <path d="M14 6V3H22V6" stroke="#0369A1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    },

    islandScene(id) {
      if (id === 1) {
        return `<svg viewBox="0 0 220 110" class="island-scene" fill="none" aria-hidden="true">
          <ellipse cx="110" cy="95" rx="95" ry="14" fill="#15803D" opacity="0.25"/>
          <path d="M18 92C25 58 70 46 110 52C155 58 195 62 202 92H18Z" fill="#4ADE80" stroke="#166534" stroke-width="2.5"/>
          <rect x="44" y="54" width="44" height="34" rx="4" fill="#FDE68A" stroke="#92400E" stroke-width="2.5"/>
          <path d="M38 56L66 32L94 56H38Z" fill="#F97316" stroke="#9A3412" stroke-width="2.5" stroke-linejoin="round"/>
          <rect x="59" y="68" width="14" height="20" rx="2" fill="#B45309"/>
          <circle cx="66" cy="46" r="5" fill="#FEF3C7" stroke="#92400E" stroke-width="2"/>
          <rect x="148" y="60" width="12" height="28" rx="3" fill="#92400E"/>
          <circle cx="154" cy="46" r="22" fill="#22C55E" stroke="#166534" stroke-width="2.5"/>
          <circle cx="145" cy="42" r="4" fill="#EF4444"/><circle cx="162" cy="48" r="4" fill="#EF4444"/><circle cx="154" cy="34" r="4" fill="#EF4444"/>
          <circle cx="192" cy="22" r="11" fill="#FDE047" stroke="#D97706" stroke-width="2"/>
        </svg>`;
      }
      if (id === 2) {
        return `<svg viewBox="0 0 220 110" class="island-scene" fill="none" aria-hidden="true">
          <ellipse cx="110" cy="96" rx="95" ry="13" fill="#1E3A8A" opacity="0.22"/>
          <path d="M20 92C30 66 80 60 110 62C145 64 190 66 200 92H20Z" fill="#93C5FD" stroke="#1E40AF" stroke-width="2.5"/>
          <rect x="64" y="42" width="92" height="48" rx="4" fill="#CBD5E1" stroke="#334155" stroke-width="2.5"/>
          <rect x="54" y="30" width="26" height="60" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/>
          <rect x="140" y="30" width="26" height="60" rx="3" fill="#94A3B8" stroke="#334155" stroke-width="2.5"/>
          <path d="M98 90V68C98 61 122 61 122 68V90H98Z" fill="#78350F" stroke="#451A03" stroke-width="2.5"/>
          <line x1="110" y1="42" x2="110" y2="16" stroke="#334155" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M110 16L130 22L110 28V16Z" fill="#F59E0B" stroke="#92400E" stroke-width="2"/>
        </svg>`;
      }
      if (id === 3) {
        return `<svg viewBox="0 0 220 110" class="island-scene" fill="none" aria-hidden="true">
          <ellipse cx="110" cy="96" rx="95" ry="13" fill="#4C1D95" opacity="0.22"/>
          <path d="M18 92L68 24L118 92H18Z" fill="#A78BFA" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M53 45L68 24L83 45L74 41L68 47L61 41L53 45Z" fill="#FFF"/>
          <path d="M96 92L152 18L204 92H96Z" fill="#8B5CF6" stroke="#4C1D95" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M135 42L152 18L169 42L159 38L152 45L144 38L135 42Z" fill="#FFF"/>
          <path d="M72 62Q112 78 148 58" stroke="#F59E0B" stroke-width="3.5" stroke-linecap="round"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 220 110" class="island-scene" fill="none" aria-hidden="true">
        <rect x="12" y="10" width="196" height="88" rx="18" fill="#0F172A" stroke="#38BDF8" stroke-width="2.5"/>
        <circle cx="42" cy="28" r="2.2" fill="#FDE047"/><circle cx="178" cy="24" r="2.5" fill="#FFF"/>
        <circle cx="168" cy="48" r="14" fill="#38BDF8" stroke="#E0F2FE" stroke-width="2"/>
        <ellipse cx="168" cy="48" rx="24" ry="5" stroke="#FACC15" stroke-width="2.2" transform="rotate(-15 168 48)"/>
        <path d="M98 24C108 18 118 28 118 44V70H88V44C88 28 94 26 98 24Z" fill="#F8FAFC" stroke="#0284C7" stroke-width="2.5"/>
        <circle cx="103" cy="44" r="7" fill="#38BDF8" stroke="#0369A1" stroke-width="2"/>
        <path d="M88 58L76 72H88V58Z" fill="#EF4444"/><path d="M118 58L130 72H118V58Z" fill="#EF4444"/>
        <path d="M96 70L103 86L110 70H96Z" fill="#F59E0B"/>
      </svg>`;
    },
  };

  /* ------------------------------------------------------------------------
     2. WEB AUDIO SYNTHESIZER, TTS & LIGHTWEIGHT CONFETTI
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  function getCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playTone(freqs, type = 'triangle', step = 0.08, dur = 0.25, vol = 0.14) {
    const ctx = getCtx();
    if (!ctx) return;
    try {
      freqs.forEach((f, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        const t = ctx.currentTime + i * step;
        osc.frequency.setValueAtTime(f, t);
        gain.gain.setValueAtTime(vol, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      });
    } catch (_) {}
  }

  const Sound = {
    click: () => playTone([580], 'sine', 0, 0.07, 0.1),
    success: () => playTone([523.25, 659.25, 783.99, 1046.5], 'triangle', 0.075, 0.28, 0.15),
    hint: () => playTone([392, 349.23], 'sine', 0.12, 0.22, 0.12),
    fanfare: () => playTone([523.25, 659.25, 783.99, 659.25, 1046.5], 'triangle', 0.1, 0.35, 0.16),
  };

  function speakUz(text, onState) {
    if (!('speechSynthesis' in window)) {
      onState(true);
      setTimeout(() => onState(false), 1200);
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();
      const v = voices.find((x) => x.lang.toLowerCase().startsWith('uz'))
        || voices.find((x) => x.lang.toLowerCase().startsWith('tr') || x.lang.toLowerCase().startsWith('ru'));
      if (v) { u.voice = v; u.lang = v.lang; } else { u.lang = 'uz-UZ'; }
      u.rate = 0.92;
      let done = false;
      const finish = () => { if (!done) { done = true; onState(false); } };
      u.onend = finish;
      u.onerror = finish;
      onState(true);
      window.speechSynthesis.speak(u);
      setTimeout(finish, Math.max(2500, text.length * 85));
    } catch (_) {
      onState(false);
    }
  }

  // Zero-dependency Canvas Confetti Burst
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#22C55E', '#FACC15', '#3B82F6', '#8B5CF6', '#F97316'];
    const particles = Array.from({ length: 65 }, () => ({
      x: canvas.width * (0.3 + Math.random() * 0.4),
      y: canvas.height * 0.55,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 4,
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.25,
      life: 1,
    }));

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.35;
        p.rot += p.vrot;
        p.life -= 0.018;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------------
     3. CURRICULUM DATA & ADAPTIVE PROBLEM GENERATOR
     ------------------------------------------------------------------------ */
  const ISLANDS = [
    {
      id: 1,
      name: 'O‘nlik Vodiy',
      rangeLabel: '1 – 20',
      operations: ['add', 'sub'],
      metaphor: 'Yashil o‘tloq, mevali bog‘ va yog‘och uychalar',
      description: 'Predmetli modellashtirish (olmalar, kubiklar), son tarkibi uychalari va o‘nlikdan o‘tib qo‘shish.',
      unitIcon: () => SVG.unit(30),
    },
    {
      id: 2,
      name: 'Yuzlik Qal’a',
      rangeLabel: '1 – 100',
      operations: ['add', 'sub', 'mul', 'div'],
      metaphor: 'Tosh qal’a, xazina sandiqlari va o‘nlik tayoqchalar',
      description: 'Xona birliklari (o‘nlik/birlik bog‘lamlari), takroriy qo‘shish orqali ko‘paytirish va teng guruhlarga bo‘lish.',
      unitIcon: () => SVG.ten(40),
    },
    {
      id: 3,
      name: 'Minglik Cho‘qqi',
      rangeLabel: '1 – 1000',
      operations: ['add', 'sub', 'rem_div'],
      metaphor: 'Tog‘ cho‘qqisi, arqonli ko‘priklar va taqsimlash savatlari',
      description: 'Ustun shaklida qo‘shish/ayirish va Maxsus Mini-o‘yin: "Qoldiqli Bo‘lish Ustaxonasi" (a = b·q + r, r < b).',
      unitIcon: () => SVG.hundred(34),
    },
    {
      id: 4,
      name: 'Koinot Porti',
      rangeLabel: '1000+',
      operations: ['mixed', 'add', 'sub', 'mul', 'div'],
      metaphor: 'Kosmik stansiya va raketa yoqilg‘i kapsulalari',
      description: 'Amallar tartibi (qavslar), murakkab matnli masalalar va o‘zaro teskari amallar orqali tekshirish.',
      unitIcon: () => SVG.thousand(36),
    },
  ];

  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

  function makeOptions(answer, spread = 4, minVal = 0) {
    const set = new Set([answer]);
    let guard = 0;
    while (set.size < 4 && guard < 60) {
      guard++;
      const c = answer + randInt(1, Math.max(2, spread)) * (Math.random() < 0.5 ? -1 : 1);
      if (c >= minVal && c !== answer) set.add(c);
    }
    while (set.size < 4) set.add(answer + set.size);
    return Array.from(set).sort(() => Math.random() - 0.5);
  }

  function generateIslandProblems(islandId) {
    if (islandId === 1) {
      const a1 = randInt(3, 6), b1 = randInt(2, 4), ans1 = a1 + b1;
      const target = randInt(7, 10), left = randInt(2, target - 2), right = target - left;
      const a3 = randInt(7, 10), b3 = randInt(2, 5), ans3 = a3 - b3;
      const a4 = randInt(7, 9), b4 = randInt(4, 7), ans4 = a4 + b4, toTen = 10 - a4;
      const a5 = randInt(12, 16), b5 = randInt(5, 8), ans5 = a5 - b5;
      return [
        {
          id: 'i1_1', islandId: 1, kind: 'visual_add_sub', operation: 'add', topicTag: '10 ichida qo‘shish',
          prompt: `Bog‘da ${a1} ta qizil olma bor edi. Yana ${b1} ta olma qo‘shildi. Jami nechta olma bo‘ldi?`,
          expression: `${a1} + ${b1} = ?`, answer: ans1, options: makeOptions(ans1, 3, 1), a: a1, b: b1, itemType: 'apple',
          hint: `Avval ${a1} ta olmani sana, so‘ngra ustiga ${b1} ta olmani qo‘shib sana!`,
          inverse: `${ans1} − ${b1} = ${a1} (Qo‘shishni ayirish bilan tekshiramiz)`,
        },
        {
          id: 'i1_2', islandId: 1, kind: 'number_house', operation: 'add', topicTag: 'Son tarkibi uychalari',
          prompt: `Yog‘och uycha tomida ${target} soni yozilgan. Chap xonada ${left} bor. O‘ng xonaga qaysi son kerak?`,
          expression: `${left} + ? = ${target}`, answer: right, options: makeOptions(right, 3, 1), a: left, b: target,
          hint: `${target} sonining tarkibini esla: ${left} dan ${target} gacha sanab chiq!`,
          inverse: `${target} − ${left} = ${right}`,
        },
        {
          id: 'i1_3', islandId: 1, kind: 'visual_add_sub', operation: 'sub', topicTag: '10 ichida ayirish',
          prompt: `Savatda ${a3} ta olma bor edi. ${b3} tasi olindi. Savatda nechta olma qoldi?`,
          expression: `${a3} − ${b3} = ?`, answer: ans3, options: makeOptions(ans3, 3, 1), a: a3, b: b3, itemType: 'apple',
          hint: `Chizilgan ${b3} ta olmani chetga chiqar va qolgan olmalarni sana!`,
          inverse: `${ans3} + ${b3} = ${a3} (Ayirishni qo‘shish bilan tekshiramiz)`,
        },
        {
          id: 'i1_4', islandId: 1, kind: 'visual_add_sub', operation: 'add', topicTag: 'O‘nlikdan o‘tib qo‘shish',
          prompt: `O‘nlikdan o‘tib qo‘shish: ${a4} ta kubikka ${b4} ta kubikni qo‘shing.`,
          expression: `${a4} + ${b4} = ?`, answer: ans4, options: makeOptions(ans4, 4, 10), a: a4, b: b4, itemType: 'cube',
          hint: `Avval ${a4} ni 10 gacha to‘ldir (+${toTen}), so‘ngra qolgan ${b4 - toTen} ni qo‘sh: 10 + ${b4 - toTen} = ${ans4}!`,
          inverse: `${ans4} − ${b4} = ${a4}`,
        },
        {
          id: 'i1_5', islandId: 1, kind: 'visual_add_sub', operation: 'sub', topicTag: 'O‘nlikdan o‘tib ayirish',
          prompt: `O‘nlikdan o‘tib ayirish: ${a5} dan ${b5} ni ayiring.`,
          expression: `${a5} − ${b5} = ?`, answer: ans5, options: makeOptions(ans5, 3, 2), a: a5, b: b5, itemType: 'cube',
          hint: `Avval ${a5} dan ${a5 - 10} ni ayirib 10 hosil qil, keyin qolgan ${b5 - (a5 - 10)} ni 10 dan ayir!`,
          inverse: `${ans5} + ${b5} = ${a5}`,
        },
      ];
    }

    if (islandId === 2) {
      const a1 = randInt(26, 48), b1 = randInt(15, 36), ans1 = a1 + b1;
      const g = randInt(3, 5), s = randInt(3, 6), ans2 = g * s;
      const db = randInt(3, 6), dq = randInt(3, 7), da = db * dq;
      const a4 = randInt(52, 84), b4 = randInt(16, 38), ans4 = a4 - b4;
      const m5a = randInt(6, 9), m5b = randInt(4, 8), ans5 = m5a * m5b;
      return [
        {
          id: 'i2_1', islandId: 2, kind: 'place_value_ops', operation: 'add', topicTag: 'Ikki xonali qo‘shish',
          prompt: `Xazina sandig‘ida ${a1} ta va yana ${b1} ta oltin tanga bor. Jami nechta tanga?`,
          expression: `${a1} + ${b1} = ?`, answer: ans1, options: makeOptions(ans1, 10, 20), a: a1, b: b1,
          hint: ((a1 % 10) + (b1 % 10) >= 10)
            ? `Birliklarni qo‘shishda 10 dan oshdi (${a1 % 10} + ${b1 % 10} = ${(a1 % 10) + (b1 % 10)}), 1 o‘nlikni eslab qol!`
            : `Avval o‘nliklarni, keyin birliklarni alohida qo‘sh!`,
          inverse: `${ans1} − ${b1} = ${a1}`,
        },
        {
          id: 'i2_2', islandId: 2, kind: 'repeated_add_mul', operation: 'mul', topicTag: 'Ko‘paytirish jadvali',
          prompt: `Qal’ada ${g} ta sandiq bor, har birida ${s} tadan kubik bor.`,
          expression: `${s} × ${g} = ?`, answer: ans2, options: makeOptions(ans2, 6, 4), a: s, b: g, groupCount: g, groupSize: s,
          hint: `Ko‘paytirish — takroriy qo‘shishdir: ${Array(g).fill(s).join(' + ')} = ${ans2}!`,
          inverse: `${ans2} ÷ ${g} = ${s} (Ko‘paytirishni bo‘lish bilan tekshiramiz)`,
        },
        {
          id: 'i2_3', islandId: 2, kind: 'repeated_add_mul', operation: 'div', topicTag: 'Teng guruhlarga bo‘lish',
          prompt: `${da} ta kubikni ${db} ta qutiga teng taqsimlang. Har bir qutiga nechta tushadi?`,
          expression: `${da} ÷ ${db} = ?`, answer: dq, options: makeOptions(dq, 3, 1), a: da, b: db, groupCount: db, groupSize: dq,
          hint: `Qaysi sonni ${db} ga ko‘paytirsak ${da} chiqadi?`,
          inverse: `${dq} × ${db} = ${da} (Bo‘lishni ko‘paytirish bilan tekshiramiz)`,
        },
        {
          id: 'i2_4', islandId: 2, kind: 'place_value_ops', operation: 'sub', topicTag: 'Ikki xonali ayirish',
          prompt: `Qal’a omborida ${a4} ta tayoqcha bor edi. ${b4} tasi ishlatildi. Nechta qoldi?`,
          expression: `${a4} − ${b4} = ?`, answer: ans4, options: makeOptions(ans4, 10, 5), a: a4, b: b4,
          hint: (a4 % 10 < b4 % 10)
            ? `Birlikdan birlikni ayirib bo‘lmaydi (${a4 % 10} < ${b4 % 10}). 1 ta o‘nlikni maydalab qarz ol!`
            : `O‘nlikdan o‘nlikni, birlikdan birlikni ayir!`,
          inverse: `${ans4} + ${b4} = ${a4}`,
        },
        {
          id: 'i2_5', islandId: 2, kind: 'repeated_add_mul', operation: 'mul', topicTag: 'Ko‘paytirish jadvali',
          prompt: `Har bir qatorda ${m5a} tadan qalqon bor. ${m5b} ta qatorda jami nechta qalqon bor?`,
          expression: `${m5a} × ${m5b} = ?`, answer: ans5, options: makeOptions(ans5, 8, 12), a: m5a, b: m5b, groupCount: m5b, groupSize: m5a,
          hint: `${m5a} × ${m5b - 1} = ${m5a * (m5b - 1)} ga yana ${m5a} ni qo‘sh!`,
          inverse: `${ans5} ÷ ${m5b} = ${m5a}`,
        },
      ];
    }

    if (islandId === 3) {
      const a2 = randInt(245, 488), b2 = randInt(165, 376), ans2 = a2 + b2;
      const a4 = randInt(520, 860), b4 = randInt(175, 389), ans4 = a4 - b4;
      const remB = 4, remQ = randInt(3, 4), remR = randInt(1, 3), remA = remB * remQ + remR;
      return [
        {
          id: 'i3_rem1', islandId: 3, kind: 'remainder_workshop', operation: 'rem_div', topicTag: 'Qoldiqli bo‘lish',
          prompt: 'Qoldiqli Bo‘lish Ustaxonasi: 17 ta olxo‘rini 5 ta savatga teng taqsimlang. Har bir savatga nechtadan tushadi va nechta ortib qoladi?',
          expression: '17 ÷ 5 = ? (qoldiq ?)', answer: 3, remainder: 2, a: 17, b: 5,
          hint: 'Mevalarni savatlarga birma-bir teng sol! Qoldiq har doim bo‘luvchidan (5 dan) kichik bo‘lishi kerak (r < b).',
          inverse: '5 × 3 + 2 = 17 (Formula: a = b · q + r, 2 < 5)',
        },
        {
          id: 'i3_col1', islandId: 3, kind: 'column_algo', operation: 'add', topicTag: 'Ustun shaklida qo‘shish',
          prompt: `Ustun shaklida hisoblang (Qoralama doskadan foydalanishingiz mumkin): ${a2} + ${b2}`,
          expression: `${a2} + ${b2} = ?`, answer: ans2, options: makeOptions(ans2, 20, 300), a: a2, b: b2,
          hint: 'Birliklarni birliklar ostiga, o‘nliklarni o‘nliklar ostiga yoz! 10 dan oshsa, 1 ni tepaga yodda saqla.',
          inverse: `${ans2} − ${b2} = ${a2}`,
        },
        {
          id: 'i3_rem2', islandId: 3, kind: 'remainder_workshop', operation: 'rem_div', topicTag: 'Qoldiqli bo‘lish',
          prompt: `Qoldiqli Bo‘lish Ustaxonasi: ${remA} ta olxo‘rini ${remB} ta savatga teng taqsimlang.`,
          expression: `${remA} ÷ ${remB} = ? (qoldiq ?)`, answer: remQ, remainder: remR, a: remA, b: remB,
          hint: `Har bir savatga teng solib bor. Qolgan olxo‘rilar ${remB} dan kichik bo‘lganda to‘xta!`,
          inverse: `${remB} × ${remQ} + ${remR} = ${remA} (${remR} < ${remB})`,
        },
        {
          id: 'i3_col2', islandId: 3, kind: 'column_algo', operation: 'sub', topicTag: 'Ustun shaklida ayirish',
          prompt: `Arqonli ko‘prik masofasi ${a4} metr. Sayohatchi ${b4} metr yurdi. Yana necha metr qoldi?`,
          expression: `${a4} − ${b4} = ?`, answer: ans4, options: makeOptions(ans4, 20, 50), a: a4, b: b4,
          hint: 'Birlikdan boshla! Yuqori raqam kichik bo‘lsa, qo‘shni xonadan 1 ta qarz ol.',
          inverse: `${ans4} + ${b4} = ${a4}`,
        },
        {
          id: 'i3_rem3', islandId: 3, kind: 'remainder_workshop', operation: 'rem_div', topicTag: 'Qoldiqli bo‘lish',
          prompt: 'Qoldiqli Bo‘lish Ustaxonasi: 19 ta olxo‘rini 6 ta savatga teng taqsimlang.',
          expression: '19 ÷ 6 = ? (qoldiq ?)', answer: 3, remainder: 1, a: 19, b: 6,
          hint: '6 × 3 = 18. 19 dan 18 ni ayirsak, 1 ta olxo‘ri ortib qoladi (1 < 6).',
          inverse: '6 × 3 + 1 = 19 (1 < 6)',
        },
      ];
    }

    // Island 4: Koinot Porti (1000+)
    const a1 = randInt(1200, 1800), b1 = randInt(300, 500), c1 = randInt(2, 3), ans1 = (a1 + b1) * c1;
    const a2 = randInt(1450, 2680), b2 = randInt(1250, 2140), ans2 = a2 + b2;
    const a3 = randInt(1100, 1900), b3 = randInt(200, 400), c3 = randInt(3, 5), ans3 = a3 + b3 * c3;
    const totalKm = randInt(3200, 4800), p1 = randInt(1100, 1600), p2 = randInt(900, 1400), ans4 = totalKm - (p1 + p2);
    const d5 = randInt(4, 6), q5 = randInt(300, 500), a5 = d5 * q5;
    return [
      {
        id: 'i4_1', islandId: 4, kind: 'order_of_ops', operation: 'mixed', topicTag: 'Amallar tartibi (qavslar)',
        prompt: 'Raketa yoqilg‘i hisobi: Qavslar ichidagi amalni birinchi bajarib qiymatni toping.',
        expression: `(${a1} + ${b1}) × ${c1} = ?`, answer: ans1, options: makeOptions(ans1, 200, 1000), a: a1, b: b1,
        hint: `Avval qavs ichini hisobla: ${a1} + ${b1} = ${a1 + b1}. Keyin ${c1} ga ko‘paytir!`,
        inverse: `${ans1} ÷ ${c1} = ${a1 + b1}`,
      },
      {
        id: 'i4_2', islandId: 4, kind: 'column_algo', operation: 'add', topicTag: 'Ko‘p xonali qo‘shish',
        prompt: `Kosmik stansiyaga ${a2} kg va yana ${b2} kg yuk yetkazildi. Jami necha kg yuk bo‘ldi?`,
        expression: `${a2} + ${b2} = ?`, answer: ans2, options: makeOptions(ans2, 100, 2000), a: a2, b: b2,
        hint: 'Qoralama doskani ochib minglik, yuzlik, o‘nlik va birliklarni ustun qilib qo‘sh!',
        inverse: `${ans2} − ${b2} = ${a2}`,
      },
      {
        id: 'i4_3', islandId: 4, kind: 'order_of_ops', operation: 'mixed', topicTag: 'Amallar tartibi',
        prompt: 'Diqqat! Ko‘paytirish qo‘shishdan oldin bajariladi.',
        expression: `${a3} + ${b3} × ${c3} = ?`, answer: ans3, options: makeOptions(ans3, 150, 1000), a: a3, b: b3,
        hint: `Avval ${b3} × ${c3} = ${b3 * c3} ni top, so‘ngra ${a3} ni qo‘sh!`,
        inverse: `${ans3} − ${b3 * c3} = ${a3}`,
      },
      {
        id: 'i4_4', islandId: 4, kind: 'word_problem', operation: 'sub', topicTag: 'Murakkab matnli masalalar',
        prompt: `Kosmik kema ${totalKm} km uchishi kerak. 1-kuni ${p1} km, 2-kuni ${p2} km uchdi. Yana necha km qoldi?`,
        expression: `${totalKm} − (${p1} + ${p2}) = ?`, answer: ans4, options: makeOptions(ans4, 150, 200), a: totalKm, b: p1 + p2,
        hint: `1-qadam: ${p1} + ${p2} = ${p1 + p2}. 2-qadam: ${totalKm} − ${p1 + p2} = ${ans4}!`,
        inverse: `${ans4} + ${p1 + p2} = ${totalKm}`,
      },
      {
        id: 'i4_5', islandId: 4, kind: 'order_of_ops', operation: 'div', topicTag: 'Teskari amallar',
        prompt: `${a5} litr yoqilg‘i ${d5} ta bir xil bakka teng quyildi. Har bir bakda necha litr bor?`,
        expression: `${a5} ÷ ${d5} = ?`, answer: q5, options: makeOptions(q5, 60, 100), a: a5, b: d5,
        hint: `Yuzliklarni bo‘lib ko‘r: ${a5 / 100} yuzlik ÷ ${d5} = ${q5 / 100} yuzlik!`,
        inverse: `${q5} × ${d5} = ${a5}`,
      },
    ];
  }

  function generateAdaptiveHardProblem(islandId) {
    if (islandId === 1) {
      const a = randInt(6, 9), b = randInt(5, 7), c = randInt(3, 5), ans = a + b - c;
      return {
        id: 'adapt_1', islandId: 1, kind: 'word_problem', operation: 'mixed', topicTag: '2 amalli matnli masala', isAdaptiveHard: true,
        prompt: `Bog‘da ${a} ta olma va ${b} ta nok terildi. Ulardan ${c} tasi olindi. Jami nechta meva qoldi?`,
        expression: `${a} + ${b} − ${c} = ?`, answer: ans, options: makeOptions(ans, 3, 2), a, b,
        hint: `Avval ${a} + ${b} = ${a + b}, so‘ngra ${a + b} − ${c} = ${ans}!`,
        inverse: `${ans} + ${c} = ${a + b}`,
      };
    }
    if (islandId === 2) {
      const g = randInt(3, 5), s = randInt(4, 6), add = randInt(12, 24), ans = g * s + add;
      return {
        id: 'adapt_2', islandId: 2, kind: 'word_problem', operation: 'mixed', topicTag: '2 amalli ifoda', isAdaptiveHard: true,
        prompt: `Qal’ada har birida ${s} tadan oltin bo‘lgan ${g} ta sandiq va yana ${add} ta oltin bor. Jami nechta?`,
        expression: `${g} × ${s} + ${add} = ?`, answer: ans, options: makeOptions(ans, 8, 15), a: g, b: s,
        hint: `Avval ko‘paytir: ${g} × ${s} = ${g * s}, keyin ${add} ni qo‘sh!`,
        inverse: `${ans} − ${add} = ${g * s}`,
      };
    }
    if (islandId === 3) {
      const a = randInt(320, 480), b = randInt(150, 260), c = randInt(110, 190), ans = a + b - c;
      return {
        id: 'adapt_3', islandId: 3, kind: 'word_problem', operation: 'mixed', topicTag: '2 amalli masala (1000 ichida)', isAdaptiveHard: true,
        prompt: `Tog‘ bazasiga 1-kuni ${a} kg, 2-kuni ${b} kg meva keltirildi. ${c} kg tarqatildi. Necha kg qoldi?`,
        expression: `(${a} + ${b}) − ${c} = ?`, answer: ans, options: makeOptions(ans, 30, 100), a, b,
        hint: `Avval ${a} + ${b} = ${a + b}, keyin ${c} ni ayir!`,
        inverse: `${ans} + ${c} = ${a + b}`,
      };
    }
    const a = randInt(1500, 2400), b = randInt(250, 450), c = randInt(3, 4), ans = a + b * c;
    return {
      id: 'adapt_4', islandId: 4, kind: 'word_problem', operation: 'mixed', topicTag: 'Murakkab kosmik masala', isAdaptiveHard: true,
      prompt: `Stansiyada ${a} litr suv bor edi. Har biri ${b} litrlik ${c} ta kapsula qo‘shildi. Jami necha litr?`,
      expression: `${a} + ${b} × ${c} = ?`, answer: ans, options: makeOptions(ans, 150, 1500), a, b,
      hint: `Avval ${b} × ${c} = ${b * c}, keyin ${a} ga qo‘sh!`,
      inverse: `${ans} − ${b * c} = ${a}`,
    };
  }

  function generateRemedialProblems(islandId, focusTopic) {
    if (focusTopic === 'Qoldiqli bo‘lish' || islandId === 3) {
      return [
        { a: 13, b: 4 }, { a: 17, b: 5 }, { a: 22, b: 6 },
      ].map(({ a, b }, i) => {
        const q = Math.floor(a / b), r = a % b;
        return {
          id: `rem_fix_${i}`, islandId: 3, kind: 'remainder_workshop', operation: 'rem_div',
          topicTag: 'Qoldiqli bo‘lish (Qayta mashq)',
          prompt: `Qayta mashq: ${a} ta olxo‘rini ${b} ta savatga teng taqsimlang. Qoldiq ${b} dan kichik bo‘lsin!`,
          expression: `${a} ÷ ${b} = ? (qoldiq ?)`, answer: q, remainder: r, a, b,
          hint: `${b} × ${q} = ${b * q}. Qoldiq: ${a} − ${b * q} = ${r} (${r} < ${b}).`,
          inverse: `${b} × ${q} + ${r} = ${a}`,
        };
      });
    }
    return generateIslandProblems(islandId).slice(0, 3);
  }

  /* ------------------------------------------------------------------------
     4. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const defaultProgress = () => ({
    1: { unlocked: true, completed: false, bestAccuracy: 0, stars: 0 },
    2: { unlocked: false, completed: false, bestAccuracy: 0, stars: 0 },
    3: { unlocked: false, completed: false, bestAccuracy: 0, stars: 0 },
    4: { unlocked: false, completed: false, bestAccuracy: 0, stars: 0 },
  });

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...defaultProgress(), ...JSON.parse(raw) };
    } catch (_) {}
    return defaultProgress();
  }

  function saveProgress(p) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch (_) {}
  }

  const state = {
    progress: loadProgress(),
    teacherMode: false,
    view: 'map', // 'map' | 'session' | 'summary'
    session: null,
    speaking: false,
  };

  /* ------------------------------------------------------------------------
     5. HEADER & SCRATCHPAD WIRING
     ------------------------------------------------------------------------ */
  function updateHeader() {
    const totalStars = [1, 2, 3, 4].reduce((s, id) => s + (state.progress[id].stars || 0), 0);
    document.getElementById('header-star-icon').innerHTML = SVG.star(true, 22);
    document.getElementById('total-stars-text').textContent = `${totalStars} / 12`;

    const tBtn = document.getElementById('teacher-mode-btn');
    tBtn.textContent = state.teacherMode ? '👩‍🏫 O‘qituvchi rejimi: YOQIQ' : '👩‍🏫 O‘qituvchi rejimi';
    tBtn.className = state.teacherMode ? 'btn-3d btn-violet' : 'btn-3d btn-neutral';
  }

  function openScratchpad(a = 345, b = 178, op = '+') {
    const modal = document.getElementById('scratchpad-modal');
    document.getElementById('scratchpad-header-icon').innerHTML = SVG.scratchpad(26);
    const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(4, ' ').slice(-4);
    const sa = pad(a), sb = pad(b);
    document.querySelectorAll('[data-rowa]').forEach((el, i) => { el.value = sa[i].trim(); });
    document.querySelectorAll('[data-rowb]').forEach((el, i) => { el.value = sb[i].trim(); });
    document.querySelectorAll('[data-carry]').forEach((el) => { el.value = ''; });
    document.querySelectorAll('[data-res]').forEach((el) => { el.value = ''; });
    document.getElementById('scratch-op-toggle').textContent = op;
    modal.classList.remove('hidden');
  }

  function closeScratchpad() {
    document.getElementById('scratchpad-modal').classList.add('hidden');
  }

  function initStaticListeners() {
    document.getElementById('brand-btn').addEventListener('click', () => {
      Sound.click();
      state.view = 'map';
      render();
    });

    document.getElementById('teacher-mode-btn').addEventListener('click', () => {
      Sound.click();
      state.teacherMode = !state.teacherMode;
      render();
    });

    document.getElementById('scratchpad-close').addEventListener('click', () => { Sound.click(); closeScratchpad(); });
    document.getElementById('scratchpad-done').addEventListener('click', () => { Sound.click(); closeScratchpad(); });
    document.getElementById('scratchpad-clear').addEventListener('click', () => {
      Sound.click();
      document.querySelectorAll('[data-carry], [data-res]').forEach((el) => { el.value = ''; });
    });
    document.getElementById('scratch-op-toggle').addEventListener('click', (e) => {
      Sound.click();
      e.currentTarget.textContent = e.currentTarget.textContent === '+' ? '−' : '+';
    });
    document.getElementById('scratchpad-modal').addEventListener('click', (e) => {
      if (e.target.id === 'scratchpad-modal') closeScratchpad();
    });
  }

  /* ------------------------------------------------------------------------
     6. RENDERING: ISLAND MAP
     ------------------------------------------------------------------------ */
  function renderMap(root) {
    const island3Open = state.teacherMode || state.progress[3].unlocked;

    const cardsHtml = ISLANDS.map((island) => {
      const p = state.progress[island.id];
      const unlocked = state.teacherMode || p.unlocked;
      const starsHtml = [1, 2, 3].map((s) => SVG.star(p.stars >= s, 22)).join('');
      const opsHtml = island.operations.map((op) => SVG.op(op, 30)).join('');

      return `
        <article class="island-card ${unlocked ? '' : 'island-locked'}">
          <div class="island-top theme-${island.id}">
            <div class="island-top-row">
              <span class="range-pill">${island.rangeLabel}</span>
              ${unlocked
                ? `<div class="stars-row">${starsHtml}</div>`
                : `<div class="locked-pill">${SVG.lock(16)} Qulflangan</div>`}
            </div>
            ${SVG.islandScene(island.id)}
            <div class="island-unit-badge" title="Konsentr o‘lchov birligi">${island.unitIcon()}</div>
          </div>

          <div class="island-body">
            <div>
              <div class="island-title-row">
                <h2 class="island-title">${island.id}-Orol: &ldquo;${island.name}&rdquo;</h2>
                ${p.completed ? `<span class="completed-badge">${p.bestAccuracy}% ✓</span>` : ''}
              </div>
              <p class="island-metaphor">${island.metaphor}</p>
              <p class="island-desc">${island.description}</p>
            </div>

            <div class="ops-row">${opsHtml}</div>

            <div class="island-footer">
              ${unlocked
                ? `<button type="button" class="btn-3d btn-blue start-island-btn" data-island="${island.id}">
                     ${p.completed ? 'Qayta mashq qilish →' : 'Sayohatni boshlash →'}
                   </button>`
                : `<div class="locked-notice">🔒 ${island.id - 1}-orolda kamida 80% natija to‘plang</div>`}
            </div>
          </div>
        </article>
      `;
    }).join('');

    root.innerHTML = `
      <section class="hero-banner">
        <div class="hero-left">
          <div class="hero-mascot owl-float">${SVG.owl('happy', 70)}</div>
          <div>
            <span class="hero-badge">1–4-sinf • Konsentrlar metodikasi</span>
            <h1 class="hero-title">Arifmetika Orollari: Konsentrlar Sarguzashti</h1>
            <p class="hero-desc">
              4 ta konsentr oroli bo‘ylab sayohat qiling! Keyingi orolni ochish uchun oldingi orolda kamida
              <strong>80% natija</strong> to‘plang.
            </p>
          </div>
        </div>

        <button
          type="button"
          id="open-workshop-btn"
          class="btn-3d workshop-cta ${island3Open ? 'btn-amber' : 'btn-neutral'}"
          ${island3Open ? '' : 'disabled'}
          title="${island3Open ? 'Maxsus mini-o‘yinni ochish' : '3-Orol ochilgandan so‘ng yoki O‘qituvchi rejimida faollashadi'}"
        >
          ${SVG.op('rem_div', 28)}
          <span>
            Qoldiqli Bo‘lish Ustaxonasi
            <span class="workshop-cta-sub">${island3Open ? 'Maxsus mini-o‘yin →' : '3-Orolda ochiladi 🔒'}</span>
          </span>
        </button>
      </section>

      <section class="islands-grid">${cardsHtml}</section>

      <section class="legend-card">
        <h3 class="legend-title">Xona birliklari va rangli amallar lug‘ati</h3>
        <div class="legend-grid">
          <div class="legend-box">
            <span class="legend-item">${SVG.unit(26)} Birlik (1)</span>
            <span class="legend-item">${SVG.ten(36)} O‘nlik (10)</span>
            <span class="legend-item">${SVG.hundred(32)} Yuzlik (100)</span>
            <span class="legend-item">${SVG.thousand(34)} Minglik (1000)</span>
          </div>
          <div class="legend-box">
            <span class="legend-item" style="color:#047857">${SVG.op('add', 26)} Qo‘shish</span>
            <span class="legend-item" style="color:#C2410C">${SVG.op('sub', 26)} Ayirish</span>
            <span class="legend-item" style="color:#1D4ED8">${SVG.op('mul', 26)} Ko‘paytirish</span>
            <span class="legend-item" style="color:#6D28D9">${SVG.op('div', 26)} Bo‘lish</span>
            <span class="legend-item" style="color:#B45309">${SVG.op('rem_div', 26)} Qoldiqli bo‘lish</span>
          </div>
        </div>
      </section>
    `;

    root.querySelectorAll('.start-island-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.click();
        startSession(Number(btn.dataset.island), false);
      });
    });

    const wBtn = document.getElementById('open-workshop-btn');
    if (wBtn && !wBtn.disabled) {
      wBtn.addEventListener('click', () => {
        Sound.click();
        startSession(3, true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. SESSION LIFECYCLE
     ------------------------------------------------------------------------ */
  function startSession(islandId, workshopOnly, customProblems = null) {
    let problems = customProblems || generateIslandProblems(islandId);
    if (workshopOnly && !customProblems) {
      problems = problems.filter((p) => p.kind === 'remainder_workshop');
    }

    state.view = 'session';
    state.session = {
      islandId,
      workshopOnly,
      problems,
      idx: 0,
      feedback: 'idle', // 'idle' | 'correct' | 'incorrect'
      selectedOpt: null,
      hadWrong: false,
      usedHint: false,
      bundledTen: false,
      flyingStar: false,
      owl: { visible: false, mood: 'happy', title: '', message: '' },
      stats: {
        correctCount: 0,
        wrongCount: 0,
        hintsUsed: 0,
        streak: 0,
        adaptiveTriggered: false,
        wrongTopics: {},
      },
      workshop: initWorkshopState(problems[0]),
    };
    render();
  }

  function initWorkshopState(prob) {
    if (!prob || prob.kind !== 'remainder_workshop') return null;
    return {
      baskets: Array(prob.b).fill(0),
      qInput: '',
      rInput: '',
      overflowAlert: false,
      dragging: false,
    };
  }

  function onCorrect() {
    const s = state.session;
    const prob = s.problems[s.idx];
    s.feedback = 'correct';
    s.flyingStar = true;
    Sound.success();
    launchConfetti();

    const nextStreak = s.hadWrong ? 0 : s.stats.streak + 1;
    if (!s.hadWrong) s.stats.correctCount += 1;
    s.stats.streak = nextStreak;

    const triggerAdaptive = !s.workshopOnly && !s.stats.adaptiveTriggered && nextStreak >= 3 && s.idx < s.problems.length - 1;
    if (triggerAdaptive) {
      s.stats.adaptiveTriggered = true;
      s.problems[s.idx + 1] = generateAdaptiveHardProblem(s.islandId);
    }

    s.owl = {
      visible: true,
      mood: 'celebrate',
      title: triggerAdaptive
        ? '🔥 Ketma-ket 3 ta to‘g‘ri javob! Adaptiv daraja oshdi!'
        : 'Barakalla! To‘g‘ri topdingiz!',
      message: prob.inverse ? `Tekshirish: ${prob.inverse}` : 'Keyingi topshiriqqa tayyormisiz?',
    };
    render();
  }

  function onIncorrect(customHint) {
    const s = state.session;
    const prob = s.problems[s.idx];
    s.feedback = 'incorrect';
    s.hadWrong = true;
    s.stats.wrongCount += 1;
    s.stats.streak = 0;
    s.stats.wrongTopics[prob.topicTag] = (s.stats.wrongTopics[prob.topicTag] || 0) + 1;
    Sound.hint();

    s.owl = {
      visible: true,
      mood: 'hint',
      title: 'Keling, birga o‘ylab ko‘ramiz!',
      message: customHint || prob.hint,
    };
    render();
  }

  function advanceQuestion() {
    const s = state.session;
    Sound.click();
    if (s.idx + 1 < s.problems.length) {
      s.idx += 1;
      s.feedback = 'idle';
      s.selectedOpt = null;
      s.hadWrong = false;
      s.usedHint = false;
      s.bundledTen = false;
      s.flyingStar = false;
      s.owl = { visible: false, mood: 'happy', title: '', message: '' };
      s.workshop = initWorkshopState(s.problems[s.idx]);
      render();
      return;
    }

    // Finish session & compute 1-3 stars rating
    Sound.fanfare();
    launchConfetti();
    const accuracy = Math.round((s.stats.correctCount / s.problems.length) * 100);
    const stars = (accuracy >= 90 && s.stats.hintsUsed === 0) ? 3 : (accuracy >= 75 ? 2 : 1);

    if (!s.workshopOnly) {
      const cur = state.progress[s.islandId];
      cur.completed = cur.completed || accuracy >= 80;
      cur.bestAccuracy = Math.max(cur.bestAccuracy, accuracy);
      cur.stars = Math.max(cur.stars, stars);
      if (accuracy >= 80 && s.islandId < 4) {
        state.progress[s.islandId + 1].unlocked = true;
      }
      saveProgress(state.progress);
    }

    s.finalAccuracy = accuracy;
    s.finalStars = stars;
    state.view = 'summary';
    render();
  }

  /* ------------------------------------------------------------------------
     8. RENDERING: VISUAL MANIPULATIVES & REMAINDER WORKSHOP
     ------------------------------------------------------------------------ */
  function renderVisualManipulative(prob, session) {
    if (prob.kind === 'number_house') {
      const cubes = Array.from({ length: prob.a }, () => SVG.unit(18)).join('');
      return `
        <div class="house-wrap">
          <svg viewBox="0 0 240 86" style="width:100%;height:88px;display:block" fill="none">
            <path d="M12 82L120 10L228 82H12Z" fill="#F97316" stroke="#9A3412" stroke-width="4" stroke-linejoin="round"/>
            <circle cx="120" cy="52" r="24" fill="#FEF3C7" stroke="#92400E" stroke-width="3"/>
            <text x="120" y="61" text-anchor="middle" font-size="26" font-weight="900" fill="#78350F">${prob.b}</text>
          </svg>
          <div class="house-body">
            <div class="house-room">
              <div class="font-display" style="font-size:1.5rem;font-weight:700;color:#047857">${prob.a}</div>
              <div class="items-wrap" style="margin-top:6px">${cubes}</div>
            </div>
            <div class="house-room-unknown">
              <div class="font-display" style="font-size:1.9rem;font-weight:700;color:#2563EB">?</div>
              <span style="font-size:0.72rem;font-weight:800;color:#3B82F6">Noma’lum qism</span>
            </div>
          </div>
        </div>
      `;
    }

    if (prob.kind === 'visual_add_sub') {
      const isApple = prob.itemType === 'apple';
      if (prob.operation === 'add') {
        const itemsA = Array.from({ length: prob.a }, () => isApple ? SVG.apple(false, 28) : SVG.unit(26)).join('');
        const itemsB = Array.from({ length: prob.b }, () => isApple ? SVG.apple(false, 28) : SVG.unit(26)).join('');
        return `
          <div class="visual-panel visual-add">
            <div class="visual-flex">
              <div class="visual-group-box">
                <div class="visual-group-label">${prob.a} ta</div>
                <div class="items-wrap">${itemsA}</div>
              </div>
              <span class="visual-op-sign" style="color:#059669">+</span>
              <div class="visual-group-box">
                <div class="visual-group-label">${prob.b} ta</div>
                <div class="items-wrap">${itemsB}</div>
              </div>
            </div>
          </div>
        `;
      }
      const items = Array.from({ length: prob.a }, (_, i) => {
        const removed = i >= prob.a - prob.b;
        return `<span style="${removed ? 'opacity:0.45' : ''}">${isApple ? SVG.apple(removed, 30) : SVG.unit(26)}</span>`;
      }).join('');
      return `
        <div class="visual-panel visual-sub" style="text-align:center">
          <div class="visual-group-label" style="color:#9A3412">Jami ${prob.a} ta edi → ${prob.b} tasi olib qo‘yildi</div>
          <div class="visual-group-box" style="display:inline-block">
            <div class="items-wrap" style="max-width:340px">${items}</div>
          </div>
        </div>
      `;
    }

    if (prob.kind === 'place_value_ops') {
      const tensA = Math.floor(prob.a / 10), onesA = prob.a % 10;
      const tensB = Math.floor(prob.b / 10), onesB = prob.b % 10;
      const canBundle = prob.operation === 'add' && onesA + onesB >= 10;
      const blockGroup = (val, t, o) => `
        <div class="visual-group-box">
          <div class="visual-group-label">${val} (${t} o‘nlik, ${o} birlik)</div>
          <div style="display:flex;align-items:flex-end;justify-content:center;gap:8px">
            <div style="display:flex;gap:2px">${Array.from({ length: t }, () => SVG.ten(44)).join('')}</div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px">${Array.from({ length: o }, () => SVG.unit(17)).join('')}</div>
          </div>
        </div>
      `;
      return `
        <div class="visual-panel visual-place">
          <div class="visual-flex">
            ${blockGroup(prob.a, tensA, onesA)}
            <span class="visual-op-sign">${prob.operation === 'add' ? '+' : '−'}</span>
            ${blockGroup(prob.b, tensB, onesB)}
          </div>
          ${canBundle ? `
            <div style="text-align:center;margin-top:12px">
              <button type="button" id="bundle-ten-btn" class="btn-3d btn-blue" style="font-size:0.84rem">
                ${session.bundledTen
                  ? `✓ 10 ta birlik 1 ta o‘nlikka bog‘landi! (+1 o‘nlik, qoldi ${(onesA + onesB) % 10} birlik)`
                  : `🧩 10 ta birlikni 1 o‘nlikka bog‘lab ko‘rish (${onesA} + ${onesB} = ${onesA + onesB})`}
              </button>
            </div>
          ` : ''}
        </div>
      `;
    }

    if (prob.kind === 'repeated_add_mul') {
      const isDiv = prob.operation === 'div';
      const boxes = Array.from({ length: prob.groupCount }, (_, i) => `
        <div class="visual-group-box" style="min-width:80px">
          <div class="visual-group-label" style="color:#4F46E5">${i + 1}-guruh</div>
          ${isDiv
            ? `<div class="font-display" style="font-size:1.5rem;font-weight:700;color:#7C3AED">?</div>`
            : `<div class="items-wrap" style="max-width:72px">${Array.from({ length: Math.min(prob.groupSize, 9) }, () => SVG.unit(17)).join('')}</div>`}
        </div>
      `).join('');
      return `
        <div class="visual-panel visual-mul" style="text-align:center">
          <div class="visual-group-label" style="color:#3730A3">
            ${isDiv ? `${prob.a} ta kubikni ${prob.groupCount} ta teng guruhga bo‘lamiz:` : `Takroriy qo‘shish: ${Array(prob.groupCount).fill(prob.groupSize).join(' + ')}`}
          </div>
          <div class="visual-flex">${boxes}</div>
        </div>
      `;
    }

    if (prob.kind === 'column_algo') {
      const big = prob.a >= 1000 || prob.b >= 1000;
      const icon = big ? SVG.thousand(38) : SVG.hundred(36);
      return `
        <div class="visual-panel visual-col">
          <div class="visual-flex">
            <div class="visual-group-box" style="display:flex;align-items:center;gap:10px">
              ${icon}
              <div style="text-align:left">
                <div style="font-size:0.72rem;font-weight:800;color:#64748B">1-son</div>
                <div class="font-display" style="font-size:1.3rem;font-weight:700">${prob.a}</div>
              </div>
            </div>
            <span class="visual-op-sign" style="color:#7C3AED">${prob.operation === 'add' ? '+' : '−'}</span>
            <div class="visual-group-box" style="display:flex;align-items:center;gap:10px">
              ${icon}
              <div style="text-align:left">
                <div style="font-size:0.72rem;font-weight:800;color:#64748B">2-son</div>
                <div class="font-display" style="font-size:1.3rem;font-weight:700">${prob.b}</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="visual-panel visual-space">
        <div class="visual-flex">
          ${SVG.rocketFuel(36)}
          <span style="font-weight:800;color:#0C4A6E;font-size:0.94rem">
            ${prob.isAdaptiveHard
              ? '🚀 Adaptiv daraja: 2 amalli ifodani bosqichma-bosqich yeching!'
              : '🛰️ Amallar tartibi: avval qavslar, so‘ngra × / ÷, keyin + / −!'}
          </span>
        </div>
      </div>
    `;
  }

  function renderRemainderWorkshop(prob, session) {
    const ws = session.workshop;
    const total = prob.a;
    const bCount = prob.b;
    const placed = ws.baskets.reduce((acc, n) => acc + n, 0);
    const leftover = total - placed;
    const allEqual = ws.baskets.every((n) => n === ws.baskets[0]);
    const locked = session.feedback === 'correct';

    const plumsHtml = leftover === 0
      ? `<span style="font-weight:800;color:#047857;font-size:0.9rem">Barcha olxo‘rilar savatlarga taqsimlandi (Qoldiq = 0)!</span>`
      : Array.from({ length: leftover }, (_, i) => `
          <span
            class="plum-item ${ws.dragging ? 'is-dragging' : ''} ${ws.overflowAlert ? 'animate-remainder-blink' : ''}"
            draggable="${!locked}"
            data-plum="${i}"
            title="Savatga sudrab tashlang yoki savat ustiga bosing"
          >${SVG.plum(32)}</span>
        `).join('');

    const basketsHtml = ws.baskets.map((count, i) => `
      <div class="basket-zone ${ws.dragging ? 'dropzone-active' : ''}" data-basket="${i}">
        <span class="basket-label">${i + 1}-savat: ${count} ta</span>
        <div class="basket-plums">${Array.from({ length: count }, () => SVG.plum(22)).join('')}</div>
        ${SVG.basket(56)}
        ${count > 0 && !locked ? `<button type="button" class="basket-minus" data-remove="${i}" title="1 ta olxo‘rini qaytarib olish">−</button>` : ''}
      </div>
    `).join('');

    return `
      <div class="workshop-wrap">
        <div class="plums-tray">
          <div class="tray-header">
            <div class="tray-title">
              Olxo‘rilar patnisi (Qolgani: <strong style="font-size:1.1rem">${leftover}</strong> / ${total})
              ${ws.overflowAlert ? `<span class="overflow-pill">⚠ Qoldiq (${leftover}) ≥ Bo‘luvchi (${bCount})!</span>` : ''}
            </div>
            <div class="tray-actions">
              <button type="button" id="ws-round-btn" class="btn-3d btn-violet" style="font-size:0.82rem;padding:8px 14px" ${locked || leftover < bCount ? 'disabled' : ''}>
                +1 tadan barcha savatga solish
              </button>
              <button type="button" id="ws-reset-btn" class="btn-3d btn-neutral" style="font-size:0.82rem;padding:8px 14px" ${locked || placed === 0 ? 'disabled' : ''}>
                Qaytarish
              </button>
            </div>
          </div>

          <div class="plums-pool">${plumsHtml}</div>
          <p class="tray-tip">💡 Olxo‘rini savatga sudrab tashlang, savat ustiga bosing yoki «+1 tadan barcha savatga solish» tugmasidan foydalaning.</p>
        </div>

        <div class="baskets-grid">${basketsHtml}</div>

        ${!allEqual && placed > 0 ? `<div class="unequal-alert">⚖️ Savatlardagi olxo‘rilar soni teng emas! Har bir savatda bir xil sondagi olxo‘ri bo‘lishi kerak.</div>` : ''}

        <div class="formula-bar">
          <div class="formula-inputs">
            <span style="color:#6D28D9">${total}</span>
            <span>÷</span>
            <span style="color:#B45309">${bCount}</span>
            <span>=</span>
            <input type="number" id="ws-q-input" class="num-input" min="0" max="${total}" value="${ws.qInput}" placeholder="?" ${locked ? 'disabled' : ''} aria-label="Bo‘linma" />
            <span style="font-size:0.95rem;color:#475569">(qoldiq</span>
            <input type="number" id="ws-r-input" class="num-input num-input-rem ${ws.overflowAlert ? 'animate-shake' : ''}" min="0" max="${total}" value="${ws.rInput}" placeholder="?" ${locked ? 'disabled' : ''} aria-label="Qoldiq" />
            <span style="font-size:0.95rem;color:#475569">)</span>
          </div>
          <button type="button" id="ws-check-btn" class="btn-3d btn-emerald" ${locked ? 'disabled' : ''}>Tekshirish ✓</button>
        </div>

        <div class="proof-pills">
          <span class="proof-pill">Qoida: <strong style="color:#6D28D9">a = b · q + r</strong></span>
          <span class="proof-pill">Shart: <strong style="color:#B45309">r &lt; b</strong> (Qoldiq bo‘luvchidan kichik!)</span>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     9. RENDERING: ACTIVE SESSION & SUMMARY
     ------------------------------------------------------------------------ */
  function renderSession(root) {
    const s = state.session;
    const prob = s.problems[s.idx];
    const island = ISLANDS.find((i) => i.id === s.islandId);
    const pct = Math.round(((s.idx + (s.feedback === 'correct' ? 1 : 0)) / s.problems.length) * 100);

    const cardStateClass = s.feedback === 'correct'
      ? 'card-correct'
      : (s.feedback === 'incorrect' ? 'card-incorrect animate-shake' : '');

    let interactiveHtml = '';
    if (prob.kind === 'remainder_workshop') {
      interactiveHtml = renderRemainderWorkshop(prob, s);
    } else {
      const optsHtml = prob.options.map((opt) => {
        let cls = 'btn-3d option-btn';
        if (s.feedback === 'correct' && opt === prob.answer) cls += ' state-correct';
        else if (s.feedback === 'incorrect' && s.selectedOpt === opt) cls += ' state-incorrect';
        return `<button type="button" class="${cls}" data-opt="${opt}" ${s.feedback === 'correct' ? 'disabled' : ''}>${opt}</button>`;
      }).join('');
      interactiveHtml = `
        ${renderVisualManipulative(prob, s)}
        <div class="options-grid">${optsHtml}</div>
      `;
    }

    const owlHtml = s.owl.visible ? `
      <div class="owl-bar owl-${s.owl.mood}" role="status" aria-live="polite">
        <div style="flex-shrink:0">${SVG.owl(s.owl.mood, 58)}</div>
        <div class="owl-content">
          <div class="owl-title">${s.owl.title}</div>
          <div class="owl-msg">${s.owl.message}</div>
        </div>
        <button type="button" id="owl-dismiss" class="btn-3d btn-close" aria-label="Yopish">✕</button>
      </div>
    ` : '';

    root.innerHTML = `
      <div class="session-wrap">
        <div class="session-bar">
          <div class="session-bar-left">
            <button type="button" id="back-map-btn" class="btn-3d btn-neutral">← Xarita</button>
            <div>
              <div class="session-sub">${s.workshopOnly ? 'Maxsus Mini-o‘yin' : `${island.id}-Orol • ${island.rangeLabel}`}</div>
              <h2 class="session-title">${s.workshopOnly ? 'Qoldiqli Bo‘lish Ustaxonasi' : island.name}</h2>
            </div>
          </div>

          <div class="session-bar-right">
            ${s.stats.streak >= 2 ? `<span class="streak-badge">🔥 ${s.stats.streak} ketma-ket!</span>` : ''}
            <div class="star-counter-box">
              ${SVG.star(true, 24)}
              <span>${s.stats.correctCount}</span>
              ${s.flyingStar ? `<span class="flying-star">${SVG.star(true, 28)}</span>` : ''}
            </div>
            <span style="font-weight:900;color:#475569">${s.idx + 1} / ${s.problems.length}</span>
          </div>
        </div>

        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>

        <section class="problem-card ${cardStateClass}">
          <div class="problem-header">
            <div class="topic-wrap">
              ${SVG.op(prob.operation, 36)}
              <span class="topic-tag">
                ${prob.topicTag}
                ${prob.isAdaptiveHard ? '<span class="adaptive-pill">⚡ Adaptiv</span>' : ''}
              </span>
            </div>

            <div class="toolbar">
              <button type="button" id="btn-tts" class="btn-3d tool-btn tool-tts ${state.speaking ? 'speaking' : ''}" title="Topshiriqni ovozli o‘qish (TTS)">
                ${SVG.tts(state.speaking, 22)} <span>O‘qib ber</span>
              </button>
              <button type="button" id="btn-scratch" class="btn-3d tool-btn tool-scratch" title="Qoralama doska (ustun shaklida hisoblash)">
                ${SVG.scratchpad(22)} <span>Qoralama</span>
              </button>
              <button type="button" id="btn-inverse" class="btn-3d tool-btn tool-inverse" title="Teskari amal orqali tekshirish">
                ${SVG.inverse(22)} <span>Tekshirish</span>
              </button>
              <button type="button" id="btn-hint" class="btn-3d tool-btn tool-hint" title="Metodik maslahat">
                ${SVG.bulb(22)} <span>Maslahat</span>
              </button>
            </div>
          </div>

          <p class="problem-prompt">${prob.prompt}</p>
          <div class="expression-box">${prob.expression}</div>

          ${interactiveHtml}

          ${s.feedback === 'correct' ? `
            <div class="next-row">
              <button type="button" id="btn-next" class="btn-3d btn-emerald" style="padding:12px 28px;font-size:1.05rem">
                ${s.idx + 1 < s.problems.length ? 'Keyingi misol →' : 'Natijani ko‘rish 🏆'}
              </button>
            </div>
          ` : ''}
        </section>

        ${owlHtml}
      </div>
    `;

    // Bind session controls
    document.getElementById('back-map-btn').addEventListener('click', () => {
      Sound.click();
      state.view = 'map';
      render();
    });

    document.getElementById('btn-tts').addEventListener('click', () => {
      speakUz(prob.prompt, (active) => {
        state.speaking = active;
        const btn = document.getElementById('btn-tts');
        if (btn) {
          btn.classList.toggle('speaking', active);
          btn.innerHTML = `${SVG.tts(active, 22)} <span>O‘qib ber</span>`;
        }
      });
    });

    document.getElementById('btn-scratch').addEventListener('click', () => {
      Sound.click();
      openScratchpad(prob.a, prob.b, prob.operation === 'sub' ? '−' : '+');
    });

    document.getElementById('btn-inverse').addEventListener('click', () => {
      Sound.click();
      s.owl = {
        visible: true,
        mood: 'happy',
        title: 'Teskari amal bilan tekshirish qoidasi:',
        message: s.feedback === 'correct' && prob.inverse
          ? prob.inverse
          : 'Javobni topgach, teskari amal bilan tekshiring: ayirishni qo‘shish bilan, bo‘lishni ko‘paytirish bilan!',
      };
      render();
    });

    document.getElementById('btn-hint').addEventListener('click', () => {
      Sound.hint();
      if (!s.usedHint) {
        s.usedHint = true;
        s.stats.hintsUsed += 1;
      }
      s.owl = {
        visible: true,
        mood: 'hint',
        title: 'Donishmand Boyo‘g‘li maslahati:',
        message: prob.hint,
      };
      render();
    });

    const dismiss = document.getElementById('owl-dismiss');
    if (dismiss) dismiss.addEventListener('click', () => { s.owl.visible = false; render(); });

    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) nextBtn.addEventListener('click', advanceQuestion);

    const bundleBtn = document.getElementById('bundle-ten-btn');
    if (bundleBtn) bundleBtn.addEventListener('click', () => { Sound.click(); s.bundledTen = !s.bundledTen; render(); });

    // Multiple-choice option buttons
    root.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.feedback === 'correct') return;
        const val = Number(btn.dataset.opt);
        s.selectedOpt = val;
        if (val === prob.answer) onCorrect();
        else onIncorrect();
      });
    });

    // Remainder Workshop interactions
    if (prob.kind === 'remainder_workshop') {
      bindWorkshopEvents(root, prob, s);
    }
  }

  function syncWorkshopInputs(ws, total) {
    const sum = ws.baskets.reduce((a, b) => a + b, 0);
    if (ws.baskets.every((n) => n === ws.baskets[0]) && ws.baskets[0] > 0) {
      ws.qInput = String(ws.baskets[0]);
      ws.rInput = String(total - sum);
    }
  }

  function bindWorkshopEvents(root, prob, s) {
    const ws = s.workshop;
    const locked = s.feedback === 'correct';
    const total = prob.a, bCount = prob.b;

    root.querySelectorAll('.plum-item').forEach((el) => {
      el.addEventListener('dragstart', () => {
        ws.dragging = true;
        el.classList.add('is-dragging');
        root.querySelectorAll('.basket-zone').forEach((z) => z.classList.add('dropzone-active'));
      });
      el.addEventListener('dragend', () => {
        ws.dragging = false;
        el.classList.remove('is-dragging');
        root.querySelectorAll('.basket-zone').forEach((z) => z.classList.remove('dropzone-active'));
      });
    });

    root.querySelectorAll('.basket-zone').forEach((zone) => {
      const idx = Number(zone.dataset.basket);
      zone.addEventListener('dragover', (e) => e.preventDefault());
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        ws.dragging = false;
        const placed = ws.baskets.reduce((a, b) => a + b, 0);
        if (locked || total - placed <= 0) return;
        Sound.click();
        ws.baskets[idx] += 1;
        ws.overflowAlert = false;
        syncWorkshopInputs(ws, total);
        render();
      });
      zone.addEventListener('click', (e) => {
        if (e.target.closest('.basket-minus')) return;
        const placed = ws.baskets.reduce((a, b) => a + b, 0);
        if (locked || total - placed <= 0) return;
        Sound.click();
        ws.baskets[idx] += 1;
        ws.overflowAlert = false;
        syncWorkshopInputs(ws, total);
        render();
      });
    });

    root.querySelectorAll('.basket-minus').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.remove);
        if (locked || ws.baskets[idx] <= 0) return;
        Sound.click();
        ws.baskets[idx] -= 1;
        ws.overflowAlert = false;
        syncWorkshopInputs(ws, total);
        render();
      });
    });

    const roundBtn = document.getElementById('ws-round-btn');
    if (roundBtn) {
      roundBtn.addEventListener('click', () => {
        const placed = ws.baskets.reduce((a, b) => a + b, 0);
        if (locked || total - placed < bCount) return;
        Sound.click();
        ws.baskets = ws.baskets.map((n) => n + 1);
        ws.overflowAlert = false;
        syncWorkshopInputs(ws, total);
        render();
      });
    }

    const resetBtn = document.getElementById('ws-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (locked) return;
        Sound.click();
        ws.baskets = Array(bCount).fill(0);
        ws.qInput = '';
        ws.rInput = '';
        ws.overflowAlert = false;
        render();
      });
    }

    const qIn = document.getElementById('ws-q-input');
    const rIn = document.getElementById('ws-r-input');
    if (qIn) qIn.addEventListener('input', (e) => { ws.qInput = e.target.value; ws.overflowAlert = false; });
    if (rIn) rIn.addEventListener('input', (e) => { ws.rInput = e.target.value; ws.overflowAlert = false; });

    const checkBtn = document.getElementById('ws-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        if (locked) return;
        const q = parseInt(ws.qInput, 10);
        const r = parseInt(ws.rInput, 10);
        if (Number.isNaN(q) || Number.isNaN(r)) {
          onIncorrect('Iltimos, bo‘linma va qoldiq katakchalariga son kiriting yoki olxo‘rilarni savatlarga taqsimlang!');
          return;
        }
        // Didaktik tekshiruv: r >= b
        if (r >= bCount) {
          ws.overflowAlert = true;
          if (q >= 0 && q * bCount <= total) {
            ws.baskets = Array(bCount).fill(q);
          }
          const cmp = r > bCount ? `${r} > ${bCount}` : `${r} = ${bCount}`;
          onIncorrect(`Qoldiq har doim bo‘luvchidan kichik bo‘lishi kerak (${cmp}, yana 1 tadan taqsimlash mumkin!)`);
          return;
        }
        if (q * bCount + r !== total) {
          ws.overflowAlert = false;
          onIncorrect(`Tekshirib ko‘r: ${bCount} × ${q} + ${r} = ${bCount * q + r}, lekin jami olxo‘rilar soni ${total} ta!`);
          return;
        }
        ws.overflowAlert = false;
        ws.baskets = Array(bCount).fill(q);
        onCorrect();
      });
    }
  }

  function renderSummary(root) {
    const s = state.session;
    const island = ISLANDS.find((i) => i.id === s.islandId);
    const acc = s.finalAccuracy;
    const stars = s.finalStars;
    const unlockedNext = !s.workshopOnly && acc >= 80 && s.islandId < 4;
    const topWeak = Object.entries(s.stats.wrongTopics).sort((a, b) => b[1] - a[1])[0]?.[0];

    root.innerHTML = `
      <section class="summary-card">
        ${SVG.owl(stars >= 2 ? 'celebrate' : 'hint', 90)}
        <div>
          <span class="hero-badge" style="background:#DBEAFE;color:#1E40AF">
            ${s.workshopOnly ? 'Qoldiqli Bo‘lish Ustaxonasi' : `${island.id}-Orol: ${island.name}`}
          </span>
          <h2 style="font-size:1.75rem;margin-top:6px">
            ${stars === 3 ? 'A’lo natija! 3 Yulduz!' : stars === 2 ? 'Yaxshi natija! 2 Yulduz!' : 'Yana biroz mashq qilamiz! 1 Yulduz'}
          </h2>
        </div>

        <div class="summary-stars">
          ${[1, 2, 3].map((n) => SVG.star(stars >= n, 52)).join('')}
        </div>

        <div class="metrics-grid">
          <div class="metric-box" style="background:#ECFDF5;border-color:#A7F3D0">
            <div class="metric-label" style="color:#047857">Aniqlik</div>
            <div class="metric-val" style="color:#064E3B">${acc}%</div>
          </div>
          <div class="metric-box" style="background:#EFF6FF;border-color:#BFDBFE">
            <div class="metric-label" style="color:#1D4ED8">Birinchi urinishda</div>
            <div class="metric-val" style="color:#1E3A8A">${s.stats.correctCount} / ${s.problems.length}</div>
          </div>
          <div class="metric-box" style="background:#FFFBEB;border-color:#FDE68A">
            <div class="metric-label" style="color:#B45309">Yordamlar</div>
            <div class="metric-val" style="color:#78350F">${s.stats.hintsUsed}</div>
          </div>
        </div>

        ${unlockedNext ? `<div class="unlock-banner">🎉 Tabriklaymiz! Kamida 80% natija to‘plaganingiz uchun ${s.islandId + 1}-Orol ochildi!</div>` : ''}

        ${stars === 1 ? `
          <div class="remedial-banner">
            🎯 Tavsiya etilgan qayta mashq mavzusi: <u>${topWeak || island.name}</u><br/>
            Natija 75% dan past bo‘ldi. Tizim xato qilingan mavzu bo‘yicha maxsus qo‘shimcha mashqlar tayyorladi!
          </div>
        ` : ''}

        <div class="summary-actions">
          ${stars === 1 ? `<button type="button" id="remedial-btn" class="btn-3d btn-amber">🔁 Xatolar ustida ishlash</button>` : ''}
          <button type="button" id="summary-map-btn" class="btn-3d btn-blue">🗺️ Xaritaga qaytish</button>
        </div>
      </section>
    `;

    const remBtn = document.getElementById('remedial-btn');
    if (remBtn) {
      remBtn.addEventListener('click', () => {
        Sound.click();
        startSession(s.islandId, false, generateRemedialProblems(s.islandId, topWeak));
      });
    }
    document.getElementById('summary-map-btn').addEventListener('click', () => {
      Sound.click();
      state.view = 'map';
      render();
    });
  }

  /* ------------------------------------------------------------------------
     10. MAIN RENDER & BOOTSTRAP
     ------------------------------------------------------------------------ */
  function render() {
    updateHeader();
    const root = document.getElementById('app');
    if (state.view === 'map') renderMap(root);
    else if (state.view === 'session') renderSession(root);
    else renderSummary(root);
  }

  initStaticListeners();
  render();
})();
