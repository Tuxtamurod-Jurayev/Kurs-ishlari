/**
 * Avtomatik 3 bosqichli yordam tizimi (TZ 5.4)
 * 1-xato: Yo‘naltiruvchi savol
 * 2-xato: Qisqa nazariy izoh
 * 3-xato: Animatsiyali SVG namuna (javobni kiritmasdan!)
 */

const CONCEPT_EXPLANATIONS = Object.freeze({
  triangle: 'Uchburchak — 3 ta tomoni va 3 ta uchi bo‘lgan ko‘pburchak.',
  square: 'Kvadrat — barcha 4 tomoni teng va barcha burchaklari 90° bo‘lgan to‘rtburchak. P = 4×a, S = a×a.',
  rectangle: 'To‘g‘ri to‘rtburchak — qarama-qarshi tomonlari teng to‘rtburchak. P = 2×(a+b), S = a×b.',
  'square-perimeter': 'Kvadratning perimetri uning 4 ta teng tomoni yig‘indisidir: P = 4 × a.',
  'rect-perimeter': 'To‘g‘ri to‘rtburchakning perimetri: P = 2 × (a + b).',
  'rect-area': 'To‘g‘ri to‘rtburchakning yuzasi: S = a × b (kvadrat birlikda).',
  'square-area-intro': 'Kvadratning yuzasi: S = a × a (kvadrat birlikda).',
  'angle-types': 'O‘tkir burchak 90° dan kichik, to‘g‘ri burchak 90°, o‘tmas burchak 90° dan katta va 180° dan kichik.',
  'cm-to-mm': '1 santimetr (sm) = 10 millimetr (mm).',
  'mm-to-cm': '10 millimetr (mm) = 1 santimetr (sm).',
  lines: 'Kesmaning 2 ta oxirgi nuqtasi bor. Nurning 1 ta boshlang‘ich nuqtasi bor. To‘g‘ri chiziq cheksiz.',
});

export function getProgressiveHelp(task, wrongCount) {
  const tier = Math.min(Math.max(wrongCount, 1), 3);

  if (tier === 1) {
    return {
      tier: 1,
      title: '1-yordam: Yo‘naltiruvchi savol',
      text: task.hint || 'Shaklning tomonlari, burchaklari yoki o‘lchov birligiga diqqat bilan qarang.',
      svgDemo: null,
    };
  }

  if (tier === 2) {
    const concept = CONCEPT_EXPLANATIONS[task.topic] || task.hint || 'Asosiy qoidani eslang va qayta hisoblang.';
    return {
      tier: 2,
      title: '2-yordam: Qisqa izoh',
      text: concept,
      svgDemo: null,
    };
  }

  return {
    tier: 3,
    title: '3-yordam: Ko‘rgazmali namuna',
    text: 'Namunaga qarab o‘z javobingizni mustaqil toping:',
    svgDemo: buildDemoSvg(task.topic),
  };
}

function buildDemoSvg(topic) {
  if (topic && topic.includes('angle')) {
    return `
      <svg viewBox="0 0 220 110" width="220" height="110" aria-label="Burchak namunasi">
        <line x1="30" y1="90" x2="180" y2="90" stroke="#4361EE" stroke-width="4" stroke-linecap="round"/>
        <line x1="30" y1="90" x2="30" y2="20" stroke="#22C55E" stroke-width="4" stroke-linecap="round" class="anim-draw"/>
        <rect x="30" y="74" width="16" height="16" fill="none" stroke="#EF476F" stroke-width="2"/>
        <text x="52" y="76" font-size="13" font-weight="700" fill="#1F2937">90° to‘g‘ri</text>
      </svg>`;
  }
  if (topic && (topic.includes('rect') || topic.includes('square') || topic.includes('perimeter') || topic.includes('area'))) {
    return `
      <svg viewBox="0 0 220 110" width="220" height="110" aria-label="Perimetr va yuza namunasi">
        <rect x="35" y="20" width="130" height="65" rx="4" fill="#E8EEFF" stroke="#4361EE" stroke-width="4" class="anim-draw"/>
        <text x="92" y="15" font-size="12" font-weight="700" fill="#1F2937">a</text>
        <text x="174" y="56" font-size="12" font-weight="700" fill="#1F2937">b</text>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 220 100" width="220" height="100" aria-label="Geometrik namuna">
      <polygon points="110,12 45,86 175,86" fill="#FFF7DF" stroke="#F59E0B" stroke-width="4" class="anim-draw"/>
      <circle cx="110" cy="12" r="5" fill="#EF476F"/>
      <circle cx="45" cy="86" r="5" fill="#EF476F"/>
      <circle cx="175" cy="86" r="5" fill="#EF476F"/>
    </svg>`;
}
