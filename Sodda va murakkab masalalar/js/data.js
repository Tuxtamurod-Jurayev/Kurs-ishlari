// Game Worlds, Levels, Practice Categories (88 tasks), and Campaign Questions (70 tasks)
(function (global) {
  const WORLDS = [
    {
      id: 'island',
      name: 'Boshlang‘ich orol',
      subtitle: 'Oson daraja',
      description: 'Oddiy qo‘shish va ayirish tenglamalarini yechib, orol xazinasini toping!',
      color: '#10b981',
      bgGradient: 'linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)',
      badge: '🏝️',
      levelIds: [1, 2],
    },
    {
      id: 'forest',
      name: 'Matematik o‘rmon',
      subtitle: 'O‘rta daraja',
      description: 'Ko‘paytirish va bo‘lish tenglamalari bilan sirli o‘rmon yo‘llarini oching!',
      color: '#0ea5e9',
      bgGradient: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
      badge: '🌲',
      levelIds: [3, 4],
    },
    {
      id: 'mountains',
      name: 'Sirli tog‘lar',
      subtitle: 'Murakkab daraja',
      description: 'Ikki amalli va murakkab tenglamalarni yengib, tog‘ cho‘qqisiga chiqing!',
      color: '#8b5cf6',
      bgGradient: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)',
      badge: '⛰️',
      levelIds: [5, 7],
    },
    {
      id: 'castle',
      name: 'Bilimlar qal’asi',
      subtitle: 'Ekspert daraja',
      description: 'Matnli masalalardan tenglama tuzing va Bilimlar qal’asining g‘olibi bo‘ling!',
      color: '#f59e0b',
      bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
      badge: '🏰',
      levelIds: [6],
    },
  ];

  const LEVELS = [
    {
      id: 1,
      worldId: 'island',
      title: '1-daraja: Oddiy qo‘shish',
      description: 'Tarozini muvozanatga keltirib, qo‘shishga oid noma’lum sonni toping.',
      taskCount: 10,
      mechanic: 'scale',
      mechanicLabel: 'Tarozi muvozanati',
      icon: '⚖️',
      accent: '#10b981',
    },
    {
      id: 2,
      worldId: 'island',
      title: '2-daraja: Oddiy ayirish',
      description: 'Raqamli bloklarni to‘g‘ri joylashtirib, ayirish tenglamalarini yeching.',
      taskCount: 10,
      mechanic: 'blocks',
      mechanicLabel: 'Raqamli bloklar',
      icon: '🧩',
      accent: '#059669',
    },
    {
      id: 3,
      worldId: 'forest',
      title: '3-daraja: Ko‘paytirish',
      description: 'To‘g‘ri javobni topib, o‘rmondagi sirli eshiklarni birma-bir oching!',
      taskCount: 10,
      mechanic: 'door',
      mechanicLabel: 'Sirli eshik',
      icon: '🚪',
      accent: '#0ea5e9',
    },
    {
      id: 4,
      worldId: 'forest',
      title: '4-daraja: Bo‘lish',
      description: 'Tezkor poyga mashinasini haydab, bo‘lish tenglamalarida marraga yeting!',
      taskCount: 10,
      mechanic: 'race',
      mechanicLabel: 'Matematik poyga',
      icon: '🏎️',
      accent: '#0284c7',
    },
    {
      id: 5,
      worldId: 'mountains',
      title: '5-daraja: Ikki amalli tenglamalar',
      description: 'Amallar tartibini saqlab, ikki amalli tenglamalarda tarozini tenglang.',
      taskCount: 10,
      mechanic: 'scale',
      mechanicLabel: 'Tarozi muvozanati',
      icon: '⛰️',
      accent: '#8b5cf6',
    },
    {
      id: 6,
      worldId: 'castle',
      title: '6-daraja: Matnli masalalar',
      description: 'Matnli masalani o‘qing, tenglama tuzing va noma’lum sonni toping!',
      taskCount: 10,
      mechanic: 'word_builder',
      mechanicLabel: 'Tenglama tuzish',
      icon: '📜',
      accent: '#f59e0b',
    },
    {
      id: 7,
      worldId: 'mountains',
      title: '7-daraja: Murakkab tenglamalar',
      description: 'Eng qiyin tenglamalarni yechib, qal’a eshiklarini oching!',
      taskCount: 10,
      mechanic: 'door',
      mechanicLabel: 'Sirli eshik',
      icon: '👑',
      accent: '#7c3aed',
    },
  ];

  const MECHANICS = [
    { id: 'scale', name: 'Tarozi muvozanati', icon: '⚖️' },
    { id: 'blocks', name: 'Raqamli bloklar', icon: '🧩' },
    { id: 'door', name: 'Sirli eshik', icon: '🚪' },
    { id: 'race', name: 'Matematik poyga', icon: '🏎️' },
  ];

  const PRACTICE_CATEGORIES = [
    {
      id: 'addition',
      title: 'Qo‘shishga oid tenglamalar',
      icon: '➕',
      color: '#10b981',
      bg: '#ecfdf5',
      description: 'Noma’lum qo‘shiluvchini topishga doir 20 dan ortiq mashqlar.',
    },
    {
      id: 'subtraction',
      title: 'Ayirishga oid tenglamalar',
      icon: '➖',
      color: '#3b82f6',
      bg: '#eff6ff',
      description: 'Kamayuvchi yoki ayriluvchini topishga doir 20 dan ortiq mashqlar.',
    },
    {
      id: 'multiplication',
      title: 'Ko‘paytirishga oid tenglamalar',
      icon: '✖️',
      color: '#8b5cf6',
      bg: '#f5f3ff',
      description: 'Noma’lum ko‘paytuvchini topishga doir 20 dan ortiq mashqlar.',
    },
    {
      id: 'division',
      title: 'Bo‘lishga oid tenglamalar',
      icon: '➗',
      color: '#f59e0b',
      bg: '#fffbeb',
      description: 'Bo‘linuvchi yoki bo‘luvchini topishga doir 20 dan ortiq mashqlar.',
    },
  ];

  function makeAdditionBank() {
    const pairs = [
      [2, 7], [3, 8], [4, 9], [5, 11], [6, 13],
      [7, 15], [8, 12], [9, 16], [5, 14], [4, 17],
      [10, 18], [11, 20], [6, 19], [12, 25], [8, 21],
      [13, 27], [15, 30], [9, 24], [14, 29], [16, 35],
      [7, 22], [18, 40],
    ];
    return pairs.map(function (pair, idx) {
      const k = pair[0];
      const sum = pair[1];
      const ans = sum - k;
      const isLeftX = idx % 2 === 0;
      const eq = isLeftX ? 'x + ' + k + ' = ' + sum : k + ' + x = ' + sum;
      return {
        id: 'add-' + (idx + 1),
        category: 'Qo‘shish',
        equation: eq,
        answer: ans,
        hint: 'Noma’lum qo‘shiluvchini topish uchun yig‘indidan (' + sum + ') ma’lum qo‘shiluvchini (' + k + ') ayiring.',
        steps: [
          'Tenglama: ' + eq,
          'x = ' + sum + ' − ' + k,
          'x = ' + ans,
          'Tekshirish: ' + (isLeftX ? ans + ' + ' + k : k + ' + ' + ans) + ' = ' + sum + ' ✓',
        ],
      };
    });
  }

  function makeSubtractionBank() {
    const items = [
      ['x-k', 3, 6], ['x-k', 2, 5], ['x-k', 4, 8], ['x-k', 5, 7],
      ['k-x', 12, 5], ['k-x', 15, 9], ['x-k', 6, 9], ['x-k', 7, 11],
      ['k-x', 18, 7], ['k-x', 20, 8], ['x-k', 8, 14], ['x-k', 9, 13],
      ['k-x', 24, 11], ['k-x', 25, 16], ['x-k', 11, 15], ['x-k', 12, 18],
      ['k-x', 30, 14], ['k-x', 28, 19], ['x-k', 14, 16], ['x-k', 15, 22],
      ['k-x', 35, 21], ['x-k', 17, 20],
    ];
    return items.map(function (it, idx) {
      const type = it[0];
      const k = it[1];
      const r = it[2];
      if (type === 'x-k') {
        const ans = k + r;
        const eq = 'x − ' + k + ' = ' + r;
        return {
          id: 'sub-' + (idx + 1),
          category: 'Ayirish',
          equation: eq,
          answer: ans,
          hint: 'Kamayuvchini topish uchun ayirmaga (' + r + ') ayriluvchini (' + k + ') qo‘shing.',
          steps: ['Tenglama: ' + eq, 'x = ' + r + ' + ' + k, 'x = ' + ans, 'Tekshirish: ' + ans + ' − ' + k + ' = ' + r + ' ✓'],
        };
      }
      const ans = k - r;
      const eq = k + ' − x = ' + r;
      return {
        id: 'sub-' + (idx + 1),
        category: 'Ayirish',
        equation: eq,
        answer: ans,
        hint: 'Ayriluvchini topish uchun kamayuvchidan (' + k + ') ayirmani (' + r + ') ayiring.',
        steps: ['Tenglama: ' + eq, 'x = ' + k + ' − ' + r, 'x = ' + ans, 'Tekshirish: ' + k + ' − ' + ans + ' = ' + r + ' ✓'],
      };
    });
  }

  function makeMultiplicationBank() {
    const pairs = [
      [2, 6], [3, 4], [2, 8], [3, 5], [4, 4],
      [5, 3], [4, 6], [5, 5], [6, 3], [7, 4],
      [3, 9], [4, 8], [6, 5], [7, 6], [8, 4],
      [9, 3], [5, 8], [6, 7], [8, 6], [9, 5],
      [7, 8], [9, 7],
    ];
    return pairs.map(function (pair, idx) {
      const xVal = pair[0];
      const k = pair[1];
      const prod = xVal * k;
      const isLeftX = idx % 2 === 0;
      const eq = isLeftX ? 'x × ' + k + ' = ' + prod : k + ' × x = ' + prod;
      return {
        id: 'mul-' + (idx + 1),
        category: 'Ko‘paytirish',
        equation: eq,
        answer: xVal,
        hint: 'Noma’lum ko‘paytuvchini topish uchun ko‘paytmani (' + prod + ') ma’lum ko‘paytuvchiga (' + k + ') bo‘ling.',
        steps: [
          'Tenglama: ' + eq,
          'x = ' + prod + ' ÷ ' + k,
          'x = ' + xVal,
          'Tekshirish: ' + (isLeftX ? xVal + ' × ' + k : k + ' × ' + xVal) + ' = ' + prod + ' ✓',
        ],
      };
    });
  }

  function makeDivisionBank() {
    const items = [
      ['x/k', 3, 4], ['x/k', 2, 6], ['x/k', 4, 5], ['x/k', 5, 3],
      ['d/x', 4, 3], ['d/x', 5, 4], ['x/k', 3, 7], ['x/k', 6, 4],
      ['d/x', 6, 5], ['d/x', 3, 8], ['x/k', 4, 8], ['x/k', 5, 7],
      ['d/x', 7, 4], ['d/x', 8, 3], ['x/k', 6, 6], ['x/k', 7, 5],
      ['d/x', 9, 4], ['d/x', 6, 7], ['x/k', 8, 5], ['x/k', 9, 4],
      ['d/x', 8, 6], ['x/k', 4, 9],
    ];
    return items.map(function (it, idx) {
      const type = it[0];
      const a = it[1];
      const q = it[2];
      if (type === 'x/k') {
        const ans = a * q;
        const eq = 'x ÷ ' + a + ' = ' + q;
        return {
          id: 'div-' + (idx + 1),
          category: 'Bo‘lish',
          equation: eq,
          answer: ans,
          hint: 'Bo‘linuvchini topish uchun bo‘linmani (' + q + ') bo‘luvchiga (' + a + ') ko‘paytiring.',
          steps: ['Tenglama: ' + eq, 'x = ' + q + ' × ' + a, 'x = ' + ans, 'Tekshirish: ' + ans + ' ÷ ' + a + ' = ' + q + ' ✓'],
        };
      }
      const dividend = a * q;
      const eq = dividend + ' ÷ x = ' + q;
      return {
        id: 'div-' + (idx + 1),
        category: 'Bo‘lish',
        equation: eq,
        answer: a,
        hint: 'Bo‘luvchini topish uchun bo‘linuvchini (' + dividend + ') bo‘linmaga (' + q + ') bo‘ling.',
        steps: ['Tenglama: ' + eq, 'x = ' + dividend + ' ÷ ' + q, 'x = ' + a, 'Tekshirish: ' + dividend + ' ÷ ' + a + ' = ' + q + ' ✓'],
      };
    });
  }

  const EQUATIONS_BY_CATEGORY = {
    addition: makeAdditionBank(),
    subtraction: makeSubtractionBank(),
    multiplication: makeMultiplicationBank(),
    division: makeDivisionBank(),
  };

  const LEVEL_QUESTIONS = {
    1: EQUATIONS_BY_CATEGORY.addition.slice(0, 10),
    2: EQUATIONS_BY_CATEGORY.subtraction.slice(0, 10),
    3: EQUATIONS_BY_CATEGORY.multiplication.slice(0, 10),
    4: EQUATIONS_BY_CATEGORY.division.slice(0, 10),
    5: [
      { id: 'l5-1', category: 'Ikki amalli', equation: 'x + 5 − 2 = 10', answer: 7, hint: 'Avval 5 − 2 = 3 ni hisoblang: x + 3 = 10.', steps: ['x + 3 = 10', 'x = 10 − 3 = 7', 'Tekshirish: 7 + 5 − 2 = 10 ✓'] },
      { id: 'l5-2', category: 'Ikki amalli', equation: 'x × 3 + 4 = 19', answer: 5, hint: 'Avval 19 − 4 = 15 ni toping, keyin 15 ÷ 3.', steps: ['x × 3 = 15', 'x = 15 ÷ 3 = 5', 'Tekshirish: 5 × 3 + 4 = 19 ✓'] },
      { id: 'l5-3', category: 'Ikki amalli', equation: 'x ÷ 2 + 6 = 11', answer: 10, hint: 'Avval 11 − 6 = 5 ni toping, keyin 5 × 2.', steps: ['x ÷ 2 = 5', 'x = 5 × 2 = 10', 'Tekshirish: 10 ÷ 2 + 6 = 11 ✓'] },
      { id: 'l5-4', category: 'Ikki amalli', equation: 'x × 2 − 3 = 11', answer: 7, hint: 'Avval 11 + 3 = 14 ni toping, keyin 14 ÷ 2.', steps: ['x × 2 = 14', 'x = 14 ÷ 2 = 7', 'Tekshirish: 7 × 2 − 3 = 11 ✓'] },
      { id: 'l5-5', category: 'Ikki amalli', equation: 'x − 4 + 7 = 15', answer: 12, hint: '−4 + 7 = +3, demak x + 3 = 15.', steps: ['x + 3 = 15', 'x = 15 − 3 = 12', 'Tekshirish: 12 − 4 + 7 = 15 ✓'] },
      { id: 'l5-6', category: 'Ikki amalli', equation: 'x × 4 + 2 = 22', answer: 5, hint: 'Avval 22 − 2 = 20, keyin 20 ÷ 4.', steps: ['x × 4 = 20', 'x = 20 ÷ 4 = 5', 'Tekshirish: 5 × 4 + 2 = 22 ✓'] },
      { id: 'l5-7', category: 'Ikki amalli', equation: 'x ÷ 3 − 2 = 4', answer: 18, hint: 'Avval 4 + 2 = 6, keyin 6 × 3.', steps: ['x ÷ 3 = 6', 'x = 6 × 3 = 18', 'Tekshirish: 18 ÷ 3 − 2 = 4 ✓'] },
      { id: 'l5-8', category: 'Ikki amalli', equation: 'x × 5 − 5 = 25', answer: 6, hint: 'Avval 25 + 5 = 30, keyin 30 ÷ 5.', steps: ['x × 5 = 30', 'x = 30 ÷ 5 = 6', 'Tekshirish: 6 × 5 − 5 = 25 ✓'] },
      { id: 'l5-9', category: 'Ikki amalli', equation: 'x + 8 − 3 = 17', answer: 12, hint: '8 − 3 = 5, demak x + 5 = 17.', steps: ['x + 5 = 17', 'x = 17 − 5 = 12', 'Tekshirish: 12 + 8 − 3 = 17 ✓'] },
      { id: 'l5-10', category: 'Ikki amalli', equation: 'x ÷ 4 + 5 = 12', answer: 28, hint: 'Avval 12 − 5 = 7, keyin 7 × 4.', steps: ['x ÷ 4 = 7', 'x = 7 × 4 = 28', 'Tekshirish: 28 ÷ 4 + 5 = 12 ✓'] },
    ],
    6: [
      { id: 'l6-1', category: 'Matnli masala', story: 'Dilshodda bir nechta qalam bor edi. Unga yana 5 ta qalam berildi. Natijada uning qalamlari 12 ta bo‘ldi. Dastlab Dilshodda nechta qalam bo‘lgan?', unknownLabel: 'Dastlabki qalamlar soni (x)', operator: '+', rightNum: 5, resultNum: 12, equation: 'x + 5 = 12', answer: 7, hint: 'Dastlab x ta qalam bor edi, 5 ta qo‘shilib 12 bo‘ldi.', steps: ['Tenglama: x + 5 = 12', 'x = 12 − 5 = 7', 'Tekshirish: 7 + 5 = 12 ✓'] },
      { id: 'l6-2', category: 'Matnli masala', story: 'Savatda bir nechta olma bor edi. Ali 4 ta olmani yedi va savatda 9 ta olma qoldi. Dastlab savatda nechta olma bo‘lgan?', unknownLabel: 'Savatdagi dastlabki olmalar (x)', operator: '−', rightNum: 4, resultNum: 9, equation: 'x − 4 = 9', answer: 13, hint: 'x ta olmadandan 4 tasi kamayib, 9 ta qoldi.', steps: ['Tenglama: x − 4 = 9', 'x = 9 + 4 = 13', 'Tekshirish: 13 − 4 = 9 ✓'] },
      { id: 'l6-3', category: 'Matnli masala', story: 'Har bir qutida bir xil sondagi kitob bor. 3 ta qutida jami 18 ta kitob bor. Bitta qutida nechta kitob bor?', unknownLabel: 'Bitta qutidagi kitoblar (x)', operator: '×', rightNum: 3, resultNum: 18, equation: 'x × 3 = 18', answer: 6, hint: 'Bitta qutida x ta kitob bo‘lsa, 3 ta qutida x × 3 = 18.', steps: ['Tenglama: x × 3 = 18', 'x = 18 ÷ 3 = 6', 'Tekshirish: 6 × 3 = 18 ✓'] },
      { id: 'l6-4', category: 'Matnli masala', story: 'Madinada bir nechta konfet bor edi. U konfetlarini 4 ta do‘stiga teng bo‘lib berdi va har biriga 5 tadan tegdi. Madinada nechta konfet bo‘lgan?', unknownLabel: 'Jami konfetlar soni (x)', operator: '÷', rightNum: 4, resultNum: 5, equation: 'x ÷ 4 = 5', answer: 20, hint: 'Jami konfetlarni (x) 4 ga bo‘lganda 5 chiqdi.', steps: ['Tenglama: x ÷ 4 = 5', 'x = 5 × 4 = 20', 'Tekshirish: 20 ÷ 4 = 5 ✓'] },
      { id: 'l6-5', category: 'Matnli masala', story: 'Avtobusda bir nechta yo‘lovchi bor edi. Bekatda yana 8 ta yo‘lovchi chiqdi va jami 23 kishi bo‘ldi. Dastlab avtobusda nechta yo‘lovchi bo‘lgan?', unknownLabel: 'Dastlabki yo‘lovchilar (x)', operator: '+', rightNum: 8, resultNum: 23, equation: 'x + 8 = 23', answer: 15, hint: 'Dastlab x kishi bor edi, 8 kishi qo‘shilib 23 bo‘ldi.', steps: ['Tenglama: x + 8 = 23', 'x = 23 − 8 = 15', 'Tekshirish: 15 + 8 = 23 ✓'] },
      { id: 'l6-6', category: 'Matnli masala', story: 'Bog‘da bir nechta daraxt bor edi. Kuzda 6 ta ko‘chat qurib qoldi va 14 ta daraxt qoldi. Dastlab bog‘da nechta daraxt bo‘lgan?', unknownLabel: 'Dastlabki daraxtlar (x)', operator: '−', rightNum: 6, resultNum: 14, equation: 'x − 6 = 14', answer: 20, hint: 'x ta daraxtdan 6 tasi kamayib, 14 ta qoldi.', steps: ['Tenglama: x − 6 = 14', 'x = 14 + 6 = 20', 'Tekshirish: 20 − 6 = 14 ✓'] },
      { id: 'l6-7', category: 'Matnli masala', story: 'Bir daftar narxi noma’lum. Jasur 5 ta bir xil daftar sotib olib, jami 30 ming so‘m to‘ladi. Bitta daftar necha ming so‘m turadi?', unknownLabel: 'Bitta daftar narxi (x)', operator: '×', rightNum: 5, resultNum: 30, equation: 'x × 5 = 30', answer: 6, hint: 'Bitta daftar x ming so‘m bo‘lsa, 5 tasi x × 5 = 30.', steps: ['Tenglama: x × 5 = 30', 'x = 30 ÷ 5 = 6', 'Tekshirish: 6 × 5 = 30 ✓'] },
      { id: 'l6-8', category: 'Matnli masala', story: 'O‘qituvchi bir nechta rasmni 3 ta guruhga teng taqsimladi. Har bir guruhga 8 tadan rasm tushdi. Jami nechta rasm bo‘lgan?', unknownLabel: 'Jami rasmlar soni (x)', operator: '÷', rightNum: 3, resultNum: 8, equation: 'x ÷ 3 = 8', answer: 24, hint: 'Jami rasmlar (x) 3 ga bo‘linganda 8 chiqdi.', steps: ['Tenglama: x ÷ 3 = 8', 'x = 8 × 3 = 24', 'Tekshirish: 24 ÷ 3 = 8 ✓'] },
      { id: 'l6-9', category: 'Matnli masala', story: 'Kutubxona javonida bir nechta ertak kitobi bor edi. Yana 9 ta yangi kitob qo‘yildi va jami 25 ta kitob bo‘ldi. Dastlab nechta kitob bo‘lgan?', unknownLabel: 'Dastlabki kitoblar (x)', operator: '+', rightNum: 9, resultNum: 25, equation: 'x + 9 = 25', answer: 16, hint: 'x ta kitobga 9 ta qo‘shilib, 25 ta bo‘ldi.', steps: ['Tenglama: x + 9 = 25', 'x = 25 − 9 = 16', 'Tekshirish: 16 + 9 = 25 ✓'] },
      { id: 'l6-10', category: 'Matnli masala', story: 'Bir nechta qush simyog‘ochda o‘tirgan edi. 7 tasi uchib ketgandan keyin 11 ta qush qoldi. Dastlab nechta qush bo‘lgan?', unknownLabel: 'Dastlabki qushlar (x)', operator: '−', rightNum: 7, resultNum: 11, equation: 'x − 7 = 11', answer: 18, hint: 'x ta qushdan 7 tasi uchib ketdi va 11 ta qoldi.', steps: ['Tenglama: x − 7 = 11', 'x = 11 + 7 = 18', 'Tekshirish: 18 − 7 = 11 ✓'] },
    ],
    7: [
      { id: 'l7-1', category: 'Murakkab', equation: '25 − x × 2 = 9', answer: 8, hint: 'Avval x × 2 = 25 − 9 = 16 ni toping, keyin 16 ÷ 2.', steps: ['x × 2 = 16', 'x = 16 ÷ 2 = 8', 'Tekshirish: 25 − 8 × 2 = 9 ✓'] },
      { id: 'l7-2', category: 'Murakkab', equation: '(x + 4) × 2 = 18', answer: 5, hint: 'Avval x + 4 = 18 ÷ 2 = 9 ni toping.', steps: ['x + 4 = 9', 'x = 9 − 4 = 5', 'Tekshirish: (5 + 4) × 2 = 18 ✓'] },
      { id: 'l7-3', category: 'Murakkab', equation: '30 − x × 3 = 12', answer: 6, hint: 'x × 3 = 30 − 12 = 18, keyin 18 ÷ 3.', steps: ['x × 3 = 18', 'x = 18 ÷ 3 = 6', 'Tekshirish: 30 − 6 × 3 = 12 ✓'] },
      { id: 'l7-4', category: 'Murakkab', equation: '(x − 3) × 4 = 20', answer: 8, hint: 'x − 3 = 20 ÷ 4 = 5, keyin 5 + 3.', steps: ['x − 3 = 5', 'x = 5 + 3 = 8', 'Tekshirish: (8 − 3) × 4 = 20 ✓'] },
      { id: 'l7-5', category: 'Murakkab', equation: '36 ÷ x + 5 = 14', answer: 4, hint: '36 ÷ x = 14 − 5 = 9, keyin 36 ÷ 9.', steps: ['36 ÷ x = 9', 'x = 36 ÷ 9 = 4', 'Tekshirish: 36 ÷ 4 + 5 = 14 ✓'] },
      { id: 'l7-6', category: 'Murakkab', equation: '40 − x ÷ 2 = 34', answer: 12, hint: 'x ÷ 2 = 40 − 34 = 6, keyin 6 × 2.', steps: ['x ÷ 2 = 6', 'x = 6 × 2 = 12', 'Tekshirish: 40 − 12 ÷ 2 = 34 ✓'] },
      { id: 'l7-7', category: 'Murakkab', equation: '(x + 6) ÷ 3 = 5', answer: 9, hint: 'x + 6 = 5 × 3 = 15, keyin 15 − 6.', steps: ['x + 6 = 15', 'x = 15 − 6 = 9', 'Tekshirish: (9 + 6) ÷ 3 = 5 ✓'] },
      { id: 'l7-8', category: 'Murakkab', equation: '2 × x + 7 = 23', answer: 8, hint: '2 × x = 23 − 7 = 16, keyin 16 ÷ 2.', steps: ['2 × x = 16', 'x = 16 ÷ 2 = 8', 'Tekshirish: 2 × 8 + 7 = 23 ✓'] },
      { id: 'l7-9', category: 'Murakkab', equation: '45 − x × 4 = 17', answer: 7, hint: 'x × 4 = 45 − 17 = 28, keyin 28 ÷ 4.', steps: ['x × 4 = 28', 'x = 28 ÷ 4 = 7', 'Tekshirish: 45 − 7 × 4 = 17 ✓'] },
      { id: 'l7-10', category: 'Murakkab', equation: '(x − 2) ÷ 4 = 6', answer: 26, hint: 'x − 2 = 6 × 4 = 24, keyin 24 + 2.', steps: ['x − 2 = 24', 'x = 24 + 2 = 26', 'Tekshirish: (26 − 2) ÷ 4 = 6 ✓'] },
    ],
  };

  function generateBlockOptions(correctAnswer, count) {
    const ans = Number(correctAnswer);
    const set = new Set([ans]);
    const offsets = [-3, -2, -1, 1, 2, 3, 4, -4, 5, 6];
    let i = 0;
    while (set.size < (count || 6) && i < offsets.length) {
      const candidate = ans + offsets[i];
      if (candidate >= 1) set.add(candidate);
      i += 1;
    }
    let extra = ans + 7;
    while (set.size < (count || 6)) {
      set.add(extra++);
    }
    return Array.from(set).sort(function (a, b) {
      return a - b;
    });
  }

  function pickQuestions(pool, count) {
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy.slice(0, Math.min(count || 10, copy.length));
  }

  global.GameData = {
    WORLDS: WORLDS,
    LEVELS: LEVELS,
    MECHANICS: MECHANICS,
    PRACTICE_CATEGORIES: PRACTICE_CATEGORIES,
    EQUATIONS_BY_CATEGORY: EQUATIONS_BY_CATEGORY,
    LEVEL_QUESTIONS: LEVEL_QUESTIONS,
    generateBlockOptions: generateBlockOptions,
    pickQuestions: pickQuestions,
  };
})(window);
