/* ==========================================================================
   INLINE SVG IKONKALAR TIZIMI (Yumshoq burchakli, kengaytirilganda tiniq)
   ========================================================================== */

(function (global) {
  const Icons = {
    robot(mood = 'happy') {
      const mouth =
        mood === 'celebrate'
          ? '<path d="M36 56 Q50 68 64 56 Z" fill="#FDE047" stroke="#1E293B" stroke-width="3" stroke-linejoin="round"/>'
          : mood === 'oops'
            ? '<path d="M40 60 Q50 53 60 60" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>'
            : '<path d="M38 56 Q50 65 62 56" fill="none" stroke="#1E293B" stroke-width="3.5" stroke-linecap="round"/>';
      return `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="50" y1="10" x2="50" y2="24" stroke="#3B82F6" stroke-width="5" stroke-linecap="round"/>
        <circle cx="50" cy="9" r="6" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="20" y="24" width="60" height="52" rx="16" fill="#60A5FA" stroke="#1E293B" stroke-width="3.5"/>
        <rect x="28" y="34" width="44" height="32" rx="10" fill="#EFF6FF" stroke="#1E293B" stroke-width="2.5"/>
        <circle cx="40" cy="46" r="5" fill="#1E293B"/>
        <circle cx="60" cy="46" r="5" fill="#1E293B"/>
        <circle cx="41.5" cy="44.5" r="1.8" fill="#FFFFFF"/>
        <circle cx="61.5" cy="44.5" r="1.8" fill="#FFFFFF"/>
        ${mouth}
        <rect x="11" y="42" width="9" height="16" rx="4" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="80" y="42" width="9" height="16" rx="4" fill="#F59E0B" stroke="#1E293B" stroke-width="2.5"/>
        <rect x="34" y="76" width="32" height="14" rx="6" fill="#3B82F6" stroke="#1E293B" stroke-width="3"/>
      </svg>`;
    },

    avatar(type) {
      if (type === 'bear') {
        return `<svg viewBox="0 0 80 80" fill="none">
          <circle cx="20" cy="22" r="11" fill="#D97706" stroke="#78350F" stroke-width="3"/>
          <circle cx="60" cy="22" r="11" fill="#D97706" stroke="#78350F" stroke-width="3"/>
          <circle cx="40" cy="44" r="26" fill="#F59E0B" stroke="#78350F" stroke-width="3"/>
          <ellipse cx="40" cy="51" rx="12" ry="9" fill="#FEF3C7"/>
          <circle cx="31" cy="39" r="3.5" fill="#1E293B"/>
          <circle cx="49" cy="39" r="3.5" fill="#1E293B"/>
          <ellipse cx="40" cy="47" rx="4.5" ry="3.2" fill="#78350F"/>
          <path d="M35 53 Q40 57 45 53" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
      }
      if (type === 'cat') {
        return `<svg viewBox="0 0 80 80" fill="none">
          <path d="M18 36 L14 14 L34 24 Z" fill="#A855F7" stroke="#581C87" stroke-width="3" stroke-linejoin="round"/>
          <path d="M62 36 L66 14 L46 24 Z" fill="#A855F7" stroke="#581C87" stroke-width="3" stroke-linejoin="round"/>
          <circle cx="40" cy="46" r="24" fill="#C084FC" stroke="#581C87" stroke-width="3"/>
          <circle cx="31" cy="42" r="3.5" fill="#1E293B"/>
          <circle cx="49" cy="42" r="3.5" fill="#1E293B"/>
          <polygon points="37,48 43,48 40,52" fill="#EC4899"/>
          <path d="M34 55 Q40 59 46 55" stroke="#581C87" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
      }
      return this.robot('happy');
    },

    // UI Icons
    home() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5"/><path d="M9 21v-6h6v6"/>
      </svg>`;
    },

    sound(on = true) {
      if (!on) {
        return `<svg viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 010 7"/><path d="M19 5a10 10 0 010 14"/>
      </svg>`;
    },

    hint() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 00-4 12.7V16h8v-1.3A7 7 0 0012 2z" fill="#FEF3C7"/>
      </svg>`;
    },

    restart() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8"/><path d="M3 3v5h5"/>
      </svg>`;
    },

    teacher() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M2 7l10-4 10 4-10 4-10-4z" fill="#DBEAFE"/><path d="M6 9v5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5V9"/><path d="M22 7v6"/>
      </svg>`;
    },

    star(filled = true) {
      return `<svg viewBox="0 0 24 24" fill="${filled ? '#F59E0B' : '#E2E8F0'}" stroke="${filled ? '#B45309' : '#94A3B8'}" stroke-width="1.8" stroke-linejoin="round">
        <polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>
      </svg>`;
    },

    lock() {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <rect x="4" y="11" width="16" height="10" rx="3"/><path d="M8 11V7a4 4 0 018 0v4"/>
      </svg>`;
    },

    trophy() {
      return `<svg viewBox="0 0 48 48" fill="none">
        <path d="M14 8h20v12a10 10 0 01-20 0V8z" fill="#FBBF24" stroke="#B45309" stroke-width="3"/>
        <path d="M14 12H8a4 4 0 004 8h2M34 12h6a4 4 0 01-4 8h-2" stroke="#B45309" stroke-width="3" stroke-linecap="round"/>
        <rect x="20" y="30" width="8" height="8" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>
        <rect x="14" y="38" width="20" height="5" rx="2.5" fill="#D97706"/>
      </svg>`;
    },

    // Counting Objects (0-10)
    object(type) {
      switch (type) {
        case 'apple':
          return `<svg viewBox="0 0 64 64" fill="none">
            <path d="M32 16 C32 9 38 6 42 7" stroke="#15803D" stroke-width="4" stroke-linecap="round"/>
            <ellipse cx="40" cy="13" rx="7" ry="4" transform="rotate(-25 40 13)" fill="#22C55E"/>
            <path d="M32 19 C22 14 12 22 13 35 C14 49 23 57 32 54 C41 57 50 49 51 35 C52 22 42 14 32 19 Z" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
            <path d="M22 28 C20 33 21 38 23 41" stroke="#FCA5A5" stroke-width="3.5" stroke-linecap="round"/>
          </svg>`;
        case 'star':
          return `<svg viewBox="0 0 64 64" fill="none">
            <polygon points="32,6 40,22 58,25 45,37 48,55 32,46 16,55 19,37 6,25 24,22" fill="#FBBF24" stroke="#B45309" stroke-width="3" stroke-linejoin="round"/>
            <circle cx="27" cy="30" r="2.5" fill="#78350F"/><circle cx="37" cy="30" r="2.5" fill="#78350F"/>
            <path d="M28 36 Q32 40 36 36" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`;
        case 'balloon':
          return `<svg viewBox="0 0 64 64" fill="none">
            <ellipse cx="32" cy="25" rx="17" ry="20" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3"/>
            <path d="M24 18 C22 22 22 26 24 29" stroke="#BFDBFE" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="28,45 36,45 32,49" fill="#1D4ED8"/>
            <path d="M32 49 Q37 55 30 60" stroke="#64748B" stroke-width="2.5" stroke-linecap="round"/>
          </svg>`;
        case 'fish':
          return `<svg viewBox="0 0 64 64" fill="none">
            <polygon points="10,20 24,32 10,44" fill="#FB923C" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>
            <ellipse cx="37" cy="32" rx="18" ry="13" fill="#F97316" stroke="#C2410C" stroke-width="3"/>
            <circle cx="45" cy="29" r="3" fill="#FFFFFF"/><circle cx="46" cy="29" r="1.5" fill="#1E293B"/>
            <path d="M33 24 Q37 32 33 40" stroke="#FED7AA" stroke-width="3" stroke-linecap="round"/>
          </svg>`;
        case 'brick':
        default:
          return `<svg viewBox="0 0 64 64" fill="none">
            <rect x="14" y="14" width="12" height="8" rx="3" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/>
            <rect x="38" y="14" width="12" height="8" rx="3" fill="#EC4899" stroke="#9D174D" stroke-width="2.5"/>
            <rect x="8" y="21" width="48" height="28" rx="7" fill="#F472B6" stroke="#9D174D" stroke-width="3"/>
          </svg>`;
      }
    },

    basket() {
      return `<svg viewBox="0 0 120 84" fill="none" style="width:130px;height:92px;">
        <path d="M26 36 C26 10 94 10 94 36" stroke="#B45309" stroke-width="7" stroke-linecap="round"/>
        <path d="M16 36 H104 L92 74 C90 78 86 80 82 80 H38 C34 80 30 78 28 74 Z" fill="#F59E0B" stroke="#92400E" stroke-width="4" stroke-linejoin="round"/>
        <line x1="24" y1="52" x2="96" y2="52" stroke="#92400E" stroke-width="3"/>
        <line x1="42" y1="36" x2="46" y2="80" stroke="#92400E" stroke-width="3"/>
        <line x1="60" y1="36" x2="60" y2="80" stroke="#92400E" stroke-width="3"/>
        <line x1="78" y1="36" x2="74" y2="80" stroke="#92400E" stroke-width="3"/>
      </svg>`;
    },

    locomotive() {
      return `<svg viewBox="0 0 100 90" fill="none" style="width:92px;height:82px;">
        <rect x="16" y="16" width="14" height="24" rx="4" fill="#334155"/>
        <circle cx="23" cy="10" r="6" fill="#E2E8F0"/>
        <circle cx="34" cy="6" r="4" fill="#F1F5F9"/>
        <rect x="10" y="34" width="52" height="36" rx="8" fill="#EF4444" stroke="#991B1B" stroke-width="3"/>
        <rect x="52" y="20" width="38" height="50" rx="8" fill="#2563EB" stroke="#1E3A8A" stroke-width="3"/>
        <rect x="60" y="28" width="22" height="18" rx="4" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2.5"/>
        <circle cx="26" cy="74" r="10" fill="#1E293B" stroke="#CBD5E1" stroke-width="3"/>
        <circle cx="52" cy="74" r="10" fill="#1E293B" stroke="#CBD5E1" stroke-width="3"/>
        <circle cx="78" cy="74" r="10" fill="#1E293B" stroke="#CBD5E1" stroke-width="3"/>
      </svg>`;
    },

    // Crocodile comparison signs (<, >, =)
    crocSign(sign) {
      if (sign === '<') {
        return `<svg viewBox="0 0 70 54" fill="none">
          <path d="M56 8 L14 27 L56 46" stroke="#15803D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <polygon points="34,18 42,22 36,25" fill="#FFFFFF"/>
          <polygon points="34,36 42,32 36,29" fill="#FFFFFF"/>
          <circle cx="48" cy="14" r="5" fill="#FEF08A" stroke="#15803D" stroke-width="2"/>
          <circle cx="49" cy="14" r="2" fill="#1E293B"/>
        </svg>`;
      }
      if (sign === '>') {
        return `<svg viewBox="0 0 70 54" fill="none">
          <path d="M14 8 L56 27 L14 46" stroke="#15803D" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <polygon points="36,18 28,22 34,25" fill="#FFFFFF"/>
          <polygon points="36,36 28,32 34,29" fill="#FFFFFF"/>
          <circle cx="22" cy="14" r="5" fill="#FEF08A" stroke="#15803D" stroke-width="2"/>
          <circle cx="21" cy="14" r="2" fill="#1E293B"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 70 54" fill="none">
        <line x1="14" y1="19" x2="56" y2="19" stroke="#2563EB" stroke-width="9" stroke-linecap="round"/>
        <line x1="14" y1="35" x2="56" y2="35" stroke="#2563EB" stroke-width="9" stroke-linecap="round"/>
      </svg>`;
    },

    // Base-10 Blocks
    oneCube(size = 26) {
      return `<svg width="${size}" height="${size}" viewBox="0 0 28 28" fill="none">
        <rect x="2" y="2" width="24" height="24" rx="5" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>
        <rect x="6" y="6" width="6" height="6" rx="2" fill="#FEF3C7" opacity="0.8"/>
      </svg>`;
    },

    tenRod(height = 110) {
      const w = Math.round(height * 0.22);
      let cells = '';
      for (let i = 0; i < 10; i++) {
        cells += `<rect x="2" y="${2 + i * 12}" width="20" height="12" rx="2" fill="#22C55E" stroke="#15803D" stroke-width="1.8"/>`;
      }
      return `<svg width="${w}" height="${height}" viewBox="0 0 24 124" fill="none">${cells}</svg>`;
    },

    hundredFlat(size = 96) {
      let lines = '';
      for (let i = 1; i < 10; i++) {
        lines += `<line x1="${i * 10}" y1="0" x2="${i * 10}" y2="100" stroke="#6D28D9" stroke-width="1"/>`;
        lines += `<line x1="0" y1="${i * 10}" x2="100" y2="${i * 10}" stroke="#6D28D9" stroke-width="1"/>`;
      }
      return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" fill="none">
        <rect x="1" y="1" width="98" height="98" rx="6" fill="#A78BFA" stroke="#5B21B6" stroke-width="2.5"/>
        ${lines}
      </svg>`;
    }
  };

  global.Icons = Icons;
})(window);
