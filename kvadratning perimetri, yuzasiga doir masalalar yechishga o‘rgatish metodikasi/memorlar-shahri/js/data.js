/* ==========================================================================
   data.js — SVG qahramonlar, zonalar, masalalar, jadval va diagnostik test bazasi
   ========================================================================== */

const GAME_DATA = (() => {
  // Optimallashtirilgan SVG sprit yordamchilari
  function icon(name, cls = 'ico-sm') {
    return `<svg class="ico ${cls}" aria-hidden="true"><use href="#ico-${name}"/></svg>`;
  }

  function starsHTML(earned, max = 3, cls = 'ico-sm') {
    let html = '<span class="stars-inline">';
    for (let i = 0; i < max; i++) {
      html += icon(i < earned ? 'star' : 'star-empty', cls);
    }
    return html + '</span>';
  }

  // Inline SVG: Usta Me'mor qahramoni
  const USTA_MEMOR_SVG = `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <circle cx="50" cy="54" r="36" fill="#DBEAFE" stroke="#3B82F6" stroke-width="3"/>
      <!-- Kaska (Me'mor dubulg'asi) -->
      <path d="M22 44 C22 20, 78 20, 78 44 Z" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>
      <rect x="16" y="42" width="68" height="8" rx="4" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>
      <rect x="44" y="24" width="12" height="18" rx="3" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
      <!-- Yuz -->
      <circle cx="50" cy="60" r="21" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
      <!-- Ko'zlar -->
      <circle cx="42" cy="57" r="3.2" fill="#0F172A"/>
      <circle cx="58" cy="57" r="3.2" fill="#0F172A"/>
      <circle cx="43" cy="56" r="1" fill="#FFF"/>
      <circle cx="59" cy="56" r="1" fill="#FFF"/>
      <!-- Tabassum -->
      <path d="M42 66 Q50 74 58 66" fill="none" stroke="#92400E" stroke-width="3" stroke-linecap="round"/>
      <!-- Chizg'ich belgisi -->
      <rect x="66" y="68" width="22" height="10" rx="2" transform="rotate(-25 66 68)" fill="#10B981" stroke="#047857" stroke-width="2"/>
    </svg>
  `;

  // Inline SVG: Shoshqaloq Robot (3-Zona detektiv uchun)
  const ROBOT_SVG = `
    <svg viewBox="0 0 100 100" width="100%" height="100%">
      <line x1="50" y1="10" x2="50" y2="24" stroke="#64748B" stroke-width="4"/>
      <circle cx="50" cy="10" r="5" fill="#EF4444"/>
      <rect x="22" y="24" width="56" height="48" rx="12" fill="#E2E8F0" stroke="#475569" stroke-width="3"/>
      <rect x="30" y="34" width="40" height="18" rx="6" fill="#1E293B"/>
      <circle cx="41" cy="43" r="4.5" fill="#38BDF8"/>
      <circle cx="59" cy="43" r="4.5" fill="#F59E0B"/>
      <path d="M38 60 L44 56 L50 60 L56 56 L62 60" fill="none" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <rect x="14" y="40" width="8" height="16" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
      <rect x="78" y="40" width="8" height="16" rx="3" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
      <rect x="32" y="72" width="36" height="16" rx="5" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/>
    </svg>
  `;

  // 4 ta Me'mor avatari
  const AVATARS = [
    {
      id: 'girl',
      name: 'Me’mor Qiz',
      svg: `<svg viewBox="0 0 64 64" width="54" height="54">
        <circle cx="32" cy="34" r="24" fill="#FCE7F3" stroke="#EC4899" stroke-width="2.5"/>
        <path d="M14 28 C14 12, 50 12, 50 28 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
        <rect x="10" y="26" width="44" height="5" rx="2.5" fill="#FBBF24" stroke="#B45309" stroke-width="2"/>
        <circle cx="32" cy="38" r="14" fill="#FDE68A"/>
        <circle cx="27" cy="36" r="2.2" fill="#0F172A"/><circle cx="37" cy="36" r="2.2" fill="#0F172A"/>
        <path d="M27 43 Q32 48 37 43" fill="none" stroke="#92400E" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'boy',
      name: 'Me’mor Bola',
      svg: `<svg viewBox="0 0 64 64" width="54" height="54">
        <circle cx="32" cy="34" r="24" fill="#DBEAFE" stroke="#3B82F6" stroke-width="2.5"/>
        <path d="M14 28 C14 12, 50 12, 50 28 Z" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/>
        <rect x="10" y="26" width="44" height="5" rx="2.5" fill="#60A5FA" stroke="#1D4ED8" stroke-width="2"/>
        <circle cx="32" cy="38" r="14" fill="#FDE68A"/>
        <circle cx="27" cy="36" r="2.2" fill="#0F172A"/><circle cx="37" cy="36" r="2.2" fill="#0F172A"/>
        <path d="M27 43 Q32 48 37 43" fill="none" stroke="#92400E" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'engineer',
      name: 'Muhandis',
      svg: `<svg viewBox="0 0 64 64" width="54" height="54">
        <circle cx="32" cy="34" r="24" fill="#D1FAE5" stroke="#10B981" stroke-width="2.5"/>
        <path d="M14 28 C14 12, 50 12, 50 28 Z" fill="#10B981" stroke="#047857" stroke-width="2"/>
        <rect x="10" y="26" width="44" height="5" rx="2.5" fill="#34D399" stroke="#047857" stroke-width="2"/>
        <circle cx="32" cy="38" r="14" fill="#FDE68A"/>
        <rect x="22" y="33" width="8" height="6" rx="2" fill="none" stroke="#0F172A" stroke-width="2"/>
        <rect x="34" y="33" width="8" height="6" rx="2" fill="none" stroke="#0F172A" stroke-width="2"/>
        <line x1="30" y1="36" x2="34" y2="36" stroke="#0F172A" stroke-width="2"/>
        <path d="M27 44 Q32 48 37 44" fill="none" stroke="#92400E" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'bot',
      name: 'Robot-Me’mor',
      svg: `<svg viewBox="0 0 64 64" width="54" height="54">
        <circle cx="32" cy="34" r="24" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="2.5"/>
        <rect x="18" y="18" width="28" height="26" rx="6" fill="#CBD5E1" stroke="#475569" stroke-width="2.5"/>
        <rect x="22" y="24" width="20" height="9" rx="3" fill="#1E293B"/>
        <circle cx="27" cy="28.5" r="2.5" fill="#38BDF8"/><circle cx="37" cy="28.5" r="2.5" fill="#38BDF8"/>
        <line x1="26" y1="38" x2="38" y2="38" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`
    }
  ];

  // Shahar xaritasi zonalari
  const ZONES = [
    {
      id: 'zone1',
      tag: '1-ZONA • II.A BO‘LIM',
      title: 'Panjara ustaxonasi',
      desc: 'Perimetr tushunchasi, P = (a + b) × 2 va P = a × 4 formulalarini keltirib chiqarish.',
      theme: 'zone-theme-p',
      icon: icon('perimeter', 'ico-lg'),
      levels: [
        { id: '1.1', title: '1.1. Bog‘ni o‘ra! (Perimetr chizish)' },
        { id: '1.2', title: '1.2. Formulani o‘zing kashf et!' },
        { id: '1.3', title: '1.3. Tezkor hisob (Amaliy masalalar)' }
      ]
    },
    {
      id: 'zone2',
      tag: '2-ZONA • II.B BO‘LIM',
      title: 'Katta qurilish maydoni',
      desc: 'Yuza (S), plitka terish, interaktiv jadval va murakkab chizmalar yordamida masala yechish.',
      theme: 'zone-theme-s',
      icon: icon('area', 'ico-lg'),
      levels: [
        { id: '2.1', title: '2.1. Polga plitka ter! (Yuza)' },
        { id: '2.2', title: '2.2. Me’mor jadvali (Teskari masalalar)' },
        { id: '2.3', title: '2.3. Murakkab chizma (Taqqoslash va L-shakl)' }
      ]
    },
    {
      id: 'zone3',
      tag: '3-ZONA • II.C BO‘LIM',
      title: 'Xatolar detektivi va Baholash',
      desc: 'Tipik xatolarni lupa bilan topib tuzatish va 10 savollik yakuniy diagnostik sinov.',
      theme: 'zone-theme-c',
      icon: icon('detective', 'ico-lg'),
      levels: [
        { id: '3.1', title: '3.1. Xatoni top va tuzat! (4 ta ssenariy)' },
        { id: '3.2', title: '3.2. Yakuniy Diagnostik Sinov (10 savol)' }
      ]
    },
    {
      id: 'zone4',
      tag: '4-ZONA • III. XULOSA',
      title: 'Bosh Me’mor diplomi',
      desc: 'Barcha bo‘limlar bo‘yicha natijalarni ko‘ring va shaxsiy Faxriy Diplomingizni chop eting!',
      theme: 'zone-theme-d',
      icon: icon('trophy', 'ico-lg'),
      levels: [
        { id: '4.1', title: 'Faxriy Diplomni ochish va chop etish' }
      ]
    }
  ];

  // 1.3-bosqich: Tezkor hisob (3 ta amaliy masala)
  const STAGE_1_3_PROBLEMS = [
    {
      id: 'p1',
      text: 'Tomoni 6 sm bo‘lgan kvadrat shaklidagi rasm ramkasi uchun qancha uzunlikda yog‘och reykasi kerak?',
      shape: 'square',
      a: 6,
      b: 6,
      unit: 'sm',
      answer: 24,
      unitOptions: ['sm', 'sm²', 'dm', 'm'],
      hint: 'Kvadratning 4 ta teng tomoni bor: P = a × 4 = 6 × 4.'
    },
    {
      id: 'p2',
      text: 'Bo‘yi 8 m, eni 5 m bo‘lgan to‘g‘ri to‘rtburchak shaklidagi hovuz atrofini to‘siq bilan o‘rash kerak. To‘siq uzunligini toping.',
      shape: 'rect',
      a: 8,
      b: 5,
      unit: 'm',
      answer: 26,
      unitOptions: ['m', 'm²', 'sm', 'dm'],
      hint: 'To‘g‘ri to‘rtburchak perimetri: P = (a + b) × 2 = (8 + 5) × 2.'
    },
    {
      id: 'p3',
      text: 'Bo‘yi 7 dm, eni 3 dm bo‘lgan o‘quv doskasi chetiga lenta yopishtirildi. Jami qancha lenta ketdi?',
      shape: 'rect',
      a: 7,
      b: 3,
      unit: 'dm',
      answer: 20,
      unitOptions: ['dm', 'dm²', 'sm', 'm'],
      hint: 'Avval bo‘yi va enini qo‘shing (7 + 3), so‘ng 2 ga ko‘paytiring!'
    }
  ];

  // 2.2-bosqich: Me'mor jadvali
  const STAGE_2_2_TABLE = [
    {
      id: 'row1',
      name: '1-xona (To‘rtburchak)',
      isSquare: false,
      a: 6, b: 4, p: 20, s: 24,
      unit: 'm',
      given: { a: true, b: true, p: false, s: false },
      hint: 'P = (6 + 4) × 2 = 20 m; S = 6 × 4 = 24 m².'
    },
    {
      id: 'row2',
      name: '2-xona (Teskari masala)',
      isSquare: false,
      a: 5, b: 3, p: 16, s: 15,
      unit: 'm',
      given: { a: true, b: false, p: true, s: false },
      hint: 'Avval yarim perimetrni toping: 16 : 2 = 8 m. So‘ng enini toping: b = 8 − 5 = 3 m. Yuzasi: 5 × 3 = 15 m².'
    },
    {
      id: 'row3',
      name: 'Kvadrat xona',
      isSquare: true,
      a: 5, b: 5, p: 20, s: 25,
      unit: 'm',
      given: { a: false, b: true, p: true, s: false },
      hint: 'Kvadratning 4 tomoni teng: a = P : 4 = 20 : 4 = 5 m. Yuzasi: S = 5 × 5 = 25 m².'
    }
  ];

  // 3.1-bosqich: Xatolar detektivi (4 ta tipik xato ssenariysi)
  const STAGE_3_1_BUGS = [
    {
      id: 'bug1',
      title: '1-xato: Perimetr va yuzani adashtirish',
      problem: 'Bo‘yi 5 sm, eni 3 sm bo‘lgan to‘g‘ri to‘rtburchakning PERIMETRINI toping.',
      diagram: { type: 'rect', a: 5, b: 3, unit: 'sm', highlight: 'perimeter' },
      tokens: ['P =', '5', '×', '3', '=', '15', 'sm'],
      bugIndex: 2,
      bugPrompt: 'Robot perimetr topishda qayerda xato qildi? Lupa bilan noto‘g‘ri belgini bosing!',
      fixPrompt: 'To‘g‘ri topdingiz! Robot ko‘paytirish (×) orqali yuzani hisoblab qo‘ygan. Perimetrning to‘g‘ri yechimini tanlang:',
      fixOptions: [
        { label: '(5 + 3) × 2 = 16 sm', correct: true },
        { label: '5 + 3 = 8 sm', correct: false, reason: 'Bu faqat 2 ta tomon yig‘indisi!' },
        { label: '5 × 3 = 15 sm²', correct: false, reason: 'Bu yuza (S), bizga perimetr (P) kerak!' }
      ],
      fixedDisplay: 'P = (5 + 3) × 2 = 16 sm'
    },
    {
      id: 'bug2',
      title: '2-xato: Faqat 2 ta tomonni qo‘shish',
      problem: 'Bo‘yi 5 sm, eni 3 sm to‘rtburchakning PERIMETRINI toping.',
      diagram: { type: 'rect-half', a: 5, b: 3, unit: 'sm' },
      tokens: ['P =', '5 + 3', '=', '8', 'sm'],
      bugIndex: 1,
      bugPrompt: 'Chizmaga qarang: 2 ta tomon ochiq qolgan! Robot qayerda xato qildi?',
      fixPrompt: 'Ofarin! Robot faqat 2 ta tomonni qo‘shgan. Qolgan 2 tomonni ham hisoblash uchun nima qilish kerak?',
      fixOptions: [
        { label: '(5 + 3) × 2 = 16 sm', correct: true },
        { label: '(5 + 3) × 4 = 32 sm', correct: false, reason: '4 ga faqat kvadratning bitta tomoni ko‘paytiriladi.' },
        { label: '5 + 3 + 5 = 13 sm', correct: false, reason: 'Yana bitta 3 sm tomon qolib ketdi!' }
      ],
      fixedDisplay: 'P = (5 + 3) × 2 = 16 sm'
    },
    {
      id: 'bug3',
      title: '3-xato: O‘lchov birligi xatosi',
      problem: 'Tomoni 4 sm bo‘lgan kvadratning YUZASINI toping.',
      diagram: { type: 'square', a: 4, b: 4, unit: 'sm', highlight: 'area' },
      tokens: ['S =', '4 × 4', '=', '16', 'sm'],
      bugIndex: 4,
      bugPrompt: 'Hisob-kitob to‘g‘ri, lekin yozuvda bitta muhim xato bor! Uni toping:',
      fixPrompt: 'Barakalla! Yuza oddiy uzunlik birligida (sm) o‘lchanmaydi. To‘g‘ri birlikni tanlang:',
      fixOptions: [
        { label: '16 sm² (kvadrat santimetr)', correct: true },
        { label: '16 dm', correct: false, reason: 'dm — uzunlik birligi, yuza uchun kvadrat birlik kerak.' },
        { label: '16 m', correct: false, reason: 'm — uzunlik birligi, yuza uchun sm² bo‘lishi kerak.' }
      ],
      fixedDisplay: 'S = 4 × 4 = 16 sm²'
    },
    {
      id: 'bug4',
      title: '4-xato: Turli birliklarni almashtirmaslik',
      problem: 'Bo‘yi 1 dm, eni 4 sm bo‘lgan to‘rtburchakning PERIMETRINI toping.',
      diagram: { type: 'rect-mixed', aLabel: '1 dm', bLabel: '4 sm' },
      tokens: ['P =', '(1 + 4)', '× 2', '=', '10', 'sm'],
      bugIndex: 1,
      bugPrompt: 'Diqqat! 1 dm va 4 sm ni to‘g‘ridan-to‘g‘ri qo‘shish mumkinmi? Xato qismni bosing!',
      fixPrompt: 'Ajoyib detektiv! Avval 1 dm = 10 sm ga aylantirish kerak edi. Endi to‘g‘ri yechimni tanlang:',
      fixOptions: [
        { label: '1 dm = 10 sm → (10 + 4) × 2 = 28 sm', correct: true },
        { label: '1 dm = 100 sm → (100 + 4) × 2 = 208 sm', correct: false, reason: '1 dm = 10 sm (100 sm emas, 1 m = 100 sm).' },
        { label: '(1 + 4) × 2 = 10 dm', correct: false, reason: '4 sm ni dm deb qo‘shib bo‘lmaydi!' }
      ],
      fixedDisplay: '1 dm = 10 sm → P = (10 + 4) × 2 = 28 sm'
    }
  ];

  // Xato kategoriyalari (Diagnostik hisobot uchun)
  const ERROR_CATEGORIES = {
    p_vs_s: { label: 'Perimetr va yuzani farqlash', practiceStage: '1.3' },
    formula: { label: 'Formulalarni qo‘llash', practiceStage: '1.2' },
    units: { label: 'O‘lchov birliklari (sm va sm²)', practiceStage: '3.1' },
    inverse: { label: 'Teskari masalalar (noma’lum tomon)', practiceStage: '2.2' },
    unit_conv: { label: 'Turli birliklarni aylantirish', practiceStage: '3.1' }
  };

  // 3.2-bosqich: 10 ta vizual diagnostik savol
  const QUIZ_QUESTIONS = [
    {
      id: 'q1',
      category: 'formula',
      text: 'Tomoni 7 sm bo‘lgan kvadratning perimetri qancha?',
      diagram: { type: 'square', a: 7, b: 7, unit: 'sm', highlight: 'perimeter' },
      options: ['28 sm', '49 sm²', '14 sm', '28 sm²'],
      correctIndex: 0
    },
    {
      id: 'q2',
      category: 'p_vs_s',
      text: 'Bo‘yi 6 m, eni 4 m bo‘lgan xonaning YUZASI qancha?',
      diagram: { type: 'rect', a: 6, b: 4, unit: 'm', highlight: 'area' },
      options: ['20 m', '24 m²', '10 m²', '24 m'],
      correctIndex: 1
    },
    {
      id: 'q3',
      category: 'formula',
      text: 'To‘g‘ri to‘rtburchak perimetrini topish formulasini belgilang:',
      diagram: { type: 'rect', a: 'a', b: 'b', unit: '', highlight: 'perimeter' },
      options: ['P = a × b', 'P = a + b', 'P = (a + b) × 2', 'P = a × 4'],
      correctIndex: 2
    },
    {
      id: 'q4',
      category: 'units',
      text: 'Qaysi birlik faqat YUZA (S) ni o‘lchash uchun ishlatiladi?',
      diagram: { type: 'square', a: 1, b: 1, unit: 'sm', highlight: 'area' },
      options: ['sm', 'dm', 'm', 'sm²'],
      correctIndex: 3
    },
    {
      id: 'q5',
      category: 'p_vs_s',
      text: 'Bo‘yi 8 sm, eni 3 sm to‘rtburchakning PERIMETRI qancha?',
      diagram: { type: 'rect', a: 8, b: 3, unit: 'sm', highlight: 'perimeter' },
      options: ['11 sm', '22 sm', '24 sm', '24 sm²'],
      correctIndex: 1
    },
    {
      id: 'q6',
      category: 'inverse',
      text: 'Kvadratning perimetri 36 sm. Uning bitta tomoni uzunligi qancha?',
      diagram: { type: 'square', a: '?', b: '?', unit: 'sm', highlight: 'perimeter', extra: 'P = 36 sm' },
      options: ['9 sm', '6 sm', '18 sm', '12 sm'],
      correctIndex: 0
    },
    {
      id: 'q7',
      category: 'inverse',
      text: 'To‘g‘ri to‘rtburchakning yuzasi 32 sm², bo‘yi 8 sm. Uning eni qancha?',
      diagram: { type: 'rect', a: 8, b: '?', unit: 'sm', highlight: 'area', extra: 'S = 32 sm²' },
      options: ['24 sm', '4 sm', '8 sm', '4 sm²'],
      correctIndex: 1
    },
    {
      id: 'q8',
      category: 'inverse',
      text: 'To‘rtburchakning perimetri 20 m, bo‘yi 6 m. Enini toping:',
      diagram: { type: 'rect', a: 6, b: '?', unit: 'm', highlight: 'perimeter', extra: 'P = 20 m' },
      options: ['14 m', '4 m', '7 m', '5 m'],
      correctIndex: 1
    },
    {
      id: 'q9',
      category: 'unit_conv',
      text: 'Bo‘yi 1 dm, eni 5 sm bo‘lgan to‘rtburchakning yuzasini sm² da toping:',
      diagram: { type: 'rect-mixed', aLabel: '1 dm', bLabel: '5 sm' },
      options: ['5 sm²', '15 sm²', '50 sm²', '30 sm²'],
      correctIndex: 2
    },
    {
      id: 'q10',
      category: 'p_vs_s',
      text: 'Tomoni 4 sm kvadrat va 6×2 sm to‘rtburchak haqida qaysi fikr to‘g‘ri?',
      diagram: { type: 'compare-4x4-6x2' },
      options: [
        'Perimetrlari ham, yuzalari ham teng',
        'Perimetrlari teng (16 sm), yuzalari har xil (16 sm² va 12 sm²)',
        'Yuzalari teng, perimetrlari har xil',
        'Ikkalasining ham yuzasi 16 sm²'
      ],
      correctIndex: 1
    }
  ];

  return {
    icon,
    starsHTML,
    USTA_MEMOR_SVG,
    ROBOT_SVG,
    AVATARS,
    ZONES,
    STAGE_1_3_PROBLEMS,
    STAGE_2_2_TABLE,
    STAGE_3_1_BUGS,
    ERROR_CATEGORIES,
    QUIZ_QUESTIONS
  };
})();
