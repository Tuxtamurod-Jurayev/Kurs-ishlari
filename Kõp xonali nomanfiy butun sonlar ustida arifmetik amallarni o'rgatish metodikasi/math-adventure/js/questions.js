(function (global) {
  const recentSignatures = new Set();

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function rangeByDifficulty(difficulty) {
    switch (Number(difficulty)) {
      case 1: return [10, 99];          // 2-digit
      case 2: return [100, 999];        // 3-digit
      case 3: return [1000, 9999];      // 4-digit
      case 4: return [10000, 99999];    // 5-digit
      case 5:
      default: return [100000, 999999]; // 6-digit
    }
  }

  function rememberSignature(sig) {
    if (recentSignatures.has(sig)) return false;
    recentSignatures.add(sig);
    if (recentSignatures.size > 120) {
      const first = recentSignatures.values().next().value;
      recentSignatures.delete(first);
    }
    return true;
  }

  function generatePlaceValueQuestion(difficulty) {
    const [min, max] = rangeByDifficulty(Math.max(2, Math.min(5, difficulty + 1)));
    let n = randInt(min, max);
    if (difficulty >= 5 && Math.random() < 0.45) {
      n = randInt(1000000, 4999999);
    }
    return {
      id: `pv_${Date.now()}_${Math.random()}`,
      type: 'placeValue',
      opKey: 'placeValue',
      difficulty,
      number: n,
      answer: n,
      prompt: 'Sonni xona birliklari ustunlariga joylashtiring va tarkibiy qismlarga ajrating:'
    };
  }

  function generateAdditionQuestion(difficulty, opts = {}) {
    const [min, max] = rangeByDifficulty(difficulty);
    let a, b, c;
    let attempts = 0;

    do {
      a = randInt(min, max);
      b = randInt(min, max);
      c = opts.threeOperands ? randInt(Math.max(10, Math.floor(min / 2)), Math.floor(max / 2)) : null;

      if (opts.requireCarry) {
        const hasCarry = ((a % 10) + (b % 10) >= 10) || (((Math.floor(a / 10) % 10) + (Math.floor(b / 10) % 10)) >= 10);
        if (!hasCarry && attempts < 15) {
          attempts++;
          continue;
        }
      }
      attempts++;
    } while (!rememberSignature(`add_${a}_${b}_${c || ''}`) && attempts < 25);

    const operands = c !== null ? [a, b, c] : [a, b];
    const sum = operands.reduce((acc, v) => acc + v, 0);

    return {
      id: `add_${Date.now()}_${Math.random()}`,
      type: opts.interactive ? 'columnAdd' : 'direct',
      opKey: 'add',
      symbol: '+',
      difficulty,
      operands,
      answer: sum,
      checkByInverse: Boolean(opts.checkByInverse),
      prompt: opts.threeOperands
        ? 'Uchta ko‘p xonali sonni xona birliklari bo‘yicha qo‘shing:'
        : 'Ko‘p xonali sonlarni ustun shaklida bosqichma-bosqich qo‘shing:'
    };
  }

  function generateSubtractionQuestion(difficulty, opts = {}) {
    const [min, max] = rangeByDifficulty(difficulty);
    let a, b;
    let attempts = 0;

    do {
      a = randInt(min + Math.floor((max - min) * 0.25), max);
      b = randInt(min, a - 1);

      if (opts.allowZeroBorrow && difficulty >= 3) {
        const thousands = randInt(2, 9);
        const lastDigit = randInt(1, 5);
        a = thousands * Math.pow(10, difficulty) + lastDigit;
        b = randInt(Math.pow(10, difficulty - 1), a - 10);
      } else if (opts.requireBorrow) {
        if ((a % 10) >= (b % 10) && attempts < 15) {
          attempts++;
          continue;
        }
      }
      attempts++;
    } while ((a <= b || !rememberSignature(`sub_${a}_${b}`)) && attempts < 25);

    return {
      id: `sub_${Date.now()}_${Math.random()}`,
      type: opts.interactive ? 'columnSub' : 'direct',
      opKey: 'sub',
      symbol: '−',
      difficulty,
      operands: [a, b],
      answer: a - b,
      checkByInverse: Boolean(opts.checkByInverse),
      prompt: 'Ko‘p xonali sonlarni ustun shaklida ayiring (kerak bo‘lsa qarz oling):'
    };
  }

  function generateMultiplicationQuestion(difficulty, opts = {}) {
    let aMin = 12, aMax = 99, bMin = 2, bMax = 9;
    if (difficulty === 2) { aMin = 100; aMax = 999; bMin = 2; bMax = 9; }
    if (difficulty === 3) { aMin = 100; aMax = 999; bMin = 11; bMax = 99; }
    if (difficulty === 4) { aMin = 1000; aMax = 9999; bMin = 11; bMax = 99; }
    if (difficulty >= 5) { aMin = 1000; aMax = 9999; bMin = 102; bMax = 399; }

    if (opts.multiplierDigits === 1) { bMin = 2; bMax = 9; }
    if (opts.multiplierDigits === 2) { bMin = 12; bMax = 98; }
    if (opts.multiplierDigits === 3) { bMin = 105; bMax = 345; }

    let a, b, attempts = 0;
    do {
      a = randInt(aMin, aMax);
      b = randInt(bMin, bMax);
      attempts++;
    } while (!rememberSignature(`mul_${a}_${b}`) && attempts < 25);

    return {
      id: `mul_${Date.now()}_${Math.random()}`,
      type: opts.interactive ? 'columnMul' : 'direct',
      opKey: 'mul',
      symbol: '×',
      difficulty,
      operands: [a, b],
      answer: a * b,
      prompt: 'Ko‘paytirishni bosqichma-bosqich (qisman ko‘paytmalar orqali) bajaring:'
    };
  }

  function generateDivisionQuestion(difficulty, opts = {}) {
    let bMin = 2, bMax = 9;
    let qMin = 12, qMax = 99;
    if (difficulty === 2) { qMin = 105; qMax = 499; }
    if (difficulty === 3) { bMin = 11; bMax = 35; qMin = 12; qMax = 99; }
    if (difficulty === 4) { bMin = 12; bMax = 48; qMin = 102; qMax = 450; }
    if (difficulty >= 5) { bMin = 15; bMax = 75; qMin = 120; qMax = 999; }

    if (opts.divisorDigits === 1) { bMin = 2; bMax = 9; }
    if (opts.divisorDigits === 2) { bMin = 12; bMax = 45; }

    let a, b, q, r, attempts = 0;
    do {
      b = randInt(bMin, bMax);
      q = randInt(qMin, qMax);
      r = opts.withRemainder ? randInt(1, b - 1) : 0;
      a = b * q + r;
      attempts++;
    } while (!rememberSignature(`div_${a}_${b}`) && attempts < 25);

    return {
      id: `div_${Date.now()}_${Math.random()}`,
      type: opts.interactive ? 'longDiv' : 'direct',
      opKey: 'div',
      symbol: '÷',
      difficulty,
      operands: [a, b],
      answer: q,
      remainder: r,
      withRemainder: Boolean(opts.withRemainder),
      prompt: opts.withRemainder
        ? 'Qoldiqli bo‘lishni bosqichma-bosqich bajaring (bo‘linma va qoldiqni toping):'
        : 'Bo‘lish amalini bosqichma-bosqich bajaring:'
    };
  }

  function generateWordProblem(difficulty, preferredOp = null) {
    const scale = Math.pow(10, Math.max(1, Math.min(4, difficulty)));
    const templates = [
      () => {
        const a = randInt(12, 85) * scale;
        const b = randInt(10, 45) * scale;
        return {
          category: 'Ombordagi mahsulotlar',
          opSymbol: '+',
          operands: [a, b],
          answer: a + b,
          text: `Kutubxonada ${global.MathApp.Arithmetic.formatNumber(a)} ta kitob bor edi. Yana ${global.MathApp.Arithmetic.formatNumber(b)} ta kitob olib kelindi. Kutubxonada jami nechta kitob bo‘ldi?`
        };
      },
      () => {
        const a = randInt(25, 95) * scale;
        const b = randInt(10, Math.floor(a / scale) - 5) * scale;
        return {
          category: 'Pul va xarid hisoblari',
          opSymbol: '−',
          operands: [a, b],
          answer: a - b,
          text: `Do‘kon kassasida ${global.MathApp.Arithmetic.formatNumber(a)} so‘m bor edi. Tovar sotib olish uchun ${global.MathApp.Arithmetic.formatNumber(b)} so‘m sarflandi. Kassada qancha pul qoldi?`
        };
      },
      () => {
        const speed = randInt(45, 95);
        const hours = randInt(3, 14);
        return {
          category: 'Masofa va yo‘l hisoblash',
          opSymbol: '×',
          operands: [speed, hours],
          answer: speed * hours,
          text: `Poyezd soatiga ${speed} km tezlik bilan ${hours} soat yo‘l yurdi. Poyezd jami necha kilometr masofa bosib o‘tdi?`
        };
      },
      () => {
        const groups = randInt(6, 24);
        const perGroup = randInt(15, 65) * Math.max(1, Math.floor(scale / 10));
        const total = groups * perGroup;
        return {
          category: 'Guruhlarga teng taqsimlash',
          opSymbol: '÷',
          operands: [total, groups],
          answer: perGroup,
          text: `${global.MathApp.Arithmetic.formatNumber(total)} ta olma ${groups} ta qutiga teng taqsimlandi. Har bir qutiga nechtadan olma tushdi?`
        };
      },
      () => {
        const perHour = randInt(120, 450);
        const hours = randInt(8, 24);
        return {
          category: 'Ishlab chiqarish va mahsuldorlik',
          opSymbol: '×',
          operands: [perHour, hours],
          answer: perHour * hours,
          text: `Zavodda 1 soatda ${perHour} ta detal ishlab chiqariladi. ${hours} soat davomida jami nechta detal tayyorlanadi?`
        };
      },
      () => {
        const t1 = randInt(120, 480);
        const t2 = randInt(90, 320);
        return {
          category: 'Vaqt va davomiylik',
          opSymbol: '+',
          operands: [t1, t2],
          answer: t1 + t2,
          text: `Avtobus birinchi kuni ${t1} daqiqa, ikkinchi kuni esa ${t2} daqiqa yo‘l yurdi. Avtobus ikki kunda jami necha daqiqa yo‘lda bo‘lgan?`
        };
      },
      () => {
        const total = randInt(30, 90) * scale;
        const sold = randInt(10, 25) * scale;
        return {
          category: 'Mahsulotlar sonini aniqlash',
          opSymbol: '−',
          operands: [total, sold],
          answer: total - sold,
          text: `Bog‘dan ${global.MathApp.Arithmetic.formatNumber(total)} kg hosil yig‘ib olindi. Shundan ${global.MathApp.Arithmetic.formatNumber(sold)} kg bozorga jo‘natildi. Necha kilogramm hosil qoldi?`
        };
      }
    ];

    let picked;
    if (preferredOp) {
      const map = { add: '+', sub: '−', mul: '×', div: '÷' };
      const targetSym = map[preferredOp];
      const filtered = templates.map((fn) => fn()).filter((item) => item.opSymbol === targetSym);
      picked = filtered.length > 0 ? filtered[randInt(0, filtered.length - 1)] : templates[randInt(0, templates.length - 1)]();
    } else {
      picked = templates[randInt(0, templates.length - 1)]();
    }

    return {
      id: `word_${Date.now()}_${Math.random()}`,
      type: 'word',
      opKey: 'word',
      difficulty,
      category: picked.category,
      expectedOp: picked.opSymbol,
      operands: picked.operands,
      answer: picked.answer,
      story: picked.text,
      prompt: 'Masalani diqqat bilan o‘qing, mos amalni tanlang va javobni hisoblang:'
    };
  }

  function generateQuestion(params) {
    const {
      operation = 'add',
      difficulty = 1,
      interactive = true,
      requireCarry = false,
      requireBorrow = false,
      allowZeroBorrow = false,
      threeOperands = false,
      withRemainder = false,
      multiplierDigits = null,
      divisorDigits = null,
      checkByInverse = false
    } = params || {};

    switch (operation) {
      case 'placeValue':
        return generatePlaceValueQuestion(difficulty);
      case 'add':
        return generateAdditionQuestion(difficulty, { interactive, requireCarry, threeOperands, checkByInverse });
      case 'sub':
        return generateSubtractionQuestion(difficulty, { interactive, requireBorrow, allowZeroBorrow, checkByInverse });
      case 'mul':
        return generateMultiplicationQuestion(difficulty, { interactive, multiplierDigits });
      case 'div':
        return generateDivisionQuestion(difficulty, { interactive, withRemainder, divisorDigits });
      case 'word':
        return generateWordProblem(difficulty);
      case 'mixed': {
        const ops = ['add', 'sub', 'mul', 'div'];
        return generateQuestion({ ...params, operation: ops[randInt(0, ops.length - 1)] });
      }
      default:
        return generateAdditionQuestion(difficulty, { interactive });
    }
  }

  global.MathApp = global.MathApp || {};
  global.MathApp.Questions = {
    generateQuestion,
    generateWordProblem
  };
})(window);
