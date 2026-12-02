/**
 * generator.js — Matematik topshiriqlarni avtomatik generatsiya qilish.
 * Har bir topshiriq uchun to‘g‘ri javob, yechish izohi va qiyinlik darajasi saqlanadi.
 */
(function (RS) {
  'use strict';

  const PLACE_NAMES = [
    { key: 'birlik', label: 'Birlik', power: 1 },
    { key: 'onlik', label: 'O‘nlik', power: 10 },
    { key: 'yuzlik', label: 'Yuzlik', power: 100 },
    { key: 'minglik', label: 'Minglik', power: 1000 },
    { key: 'onming', label: 'O‘n minglik', power: 10000 },
    { key: 'yuzming', label: 'Yuz minglik', power: 100000 },
    { key: 'million', label: 'Millionlik', power: 1000000 },
    { key: 'onmillion', label: 'O‘n millionlik', power: 10000000 },
    { key: 'yuzmillion', label: 'Yuz millionlik', power: 100000000 }
  ];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function fmt(n) {
    return RS.Validator.formatNumber(n);
  }

  function decomposeNumber(num) {
    const str = String(num);
    const len = str.length;
    const digits = [];
    const places = [];
    const terms = [];

    for (let i = 0; i < len; i++) {
      const d = Number(str[i]);
      const placeIdx = len - 1 - i;
      const place = PLACE_NAMES[placeIdx] || { key: 'birlik', label: `10^${placeIdx}`, power: Math.pow(10, placeIdx) };
      digits.push(d);
      places.push({
        key: place.key,
        colorKey: placeIdx >= 6 ? 'million' : place.key,
        label: place.label,
        power: place.power
      });
      terms.push(fmt(d * place.power));
    }

    return {
      digits,
      places,
      expanded: terms.join(' + ')
    };
  }

  function generatePlaceValue(difficulty) {
    // difficulty 1: 3-digit (100-999), 2: 3-4 digit with zeros, 3: 4-7 digit
    let num;
    if (difficulty === 1) {
      num = randInt(100, 999);
    } else if (difficulty === 2) {
      const templates = [
        () => randInt(1, 9) * 100 + randInt(1, 9),          // e.g. 405
        () => randInt(1, 9) * 1000 + randInt(1, 9),         // e.g. 1008
        () => randInt(1, 9) * 100 + randInt(1, 9) * 10,     // e.g. 570
        () => randInt(100, 999)
      ];
      num = templates[randInt(0, templates.length - 1)]();
    } else {
      const digitCounts = [4, 5, 6, 7];
      const dCount = digitCounts[randInt(0, digitCounts.length - 1)];
      const min = Math.pow(10, dCount - 1);
      const max = Math.pow(10, dCount) - 1;
      num = randInt(min, max);
      if (Math.random() < 0.35 && dCount >= 5) {
        // Introduce zeros like 50 020
        num = randInt(1, 9) * Math.pow(10, dCount - 1) + randInt(1, 9) * 10 + randInt(0, 9);
      }
    }

    const info = decomposeNumber(num);
    const bankDigits = shuffle([...info.digits, randInt(0, 9), randInt(0, 9)]).slice(0, Math.min(10, info.digits.length + 2));

    return {
      type: 'place_value',
      signature: `pv-${num}`,
      difficulty,
      prompt: `${fmt(num)} sonini xona birliklariga ajrating`,
      number: num,
      digits: info.digits,
      places: info.places,
      expanded: info.expanded,
      bankDigits,
      explanation: `${fmt(num)} = ${info.expanded}`
    };
  }

  function generateCompare(difficulty) {
    const maxVal = difficulty === 1 ? 999 : difficulty === 2 ? 9999 : 999999;
    const minVal = difficulty === 1 ? 100 : difficulty === 2 ? 1000 : 10000;
    let a = randInt(minVal, maxVal);
    let b;

    if (Math.random() < 0.15) {
      b = a; // equal case
    } else {
      // Often make close numbers like 45 678 vs 45 876
      if (Math.random() < 0.6 && a >= 100) {
        const delta = [1, 10, 100, -1, -10, -100][randInt(0, 5)];
        b = Math.max(minVal, a + delta);
      } else {
        b = randInt(minVal, maxVal);
      }
    }

    const answer = a > b ? '>' : a < b ? '<' : '=';
    return {
      type: 'compare',
      signature: `cmp-${a}-${b}`,
      difficulty,
      prompt: 'Ikki sonni taqqoslang va mos belgini tanlang:',
      a,
      b,
      answer,
      explanation: a === b
        ? `${fmt(a)} va ${fmt(b)} o‘zaro teng.`
        : `${fmt(Math.max(a, b))} soni ${fmt(Math.min(a, b))} dan katta.`
    };
  }

  function generateOrder(difficulty) {
    const minVal = difficulty <= 2 ? 100 : 1000;
    const maxVal = difficulty <= 2 ? 999 : 99999;
    const set = new Set();
    while (set.size < 3) {
      set.add(randInt(minVal, maxVal));
    }
    const numbers = Array.from(set);
    const ascending = Math.random() < 0.6;
    const sorted = numbers.slice().sort((x, y) => (ascending ? x - y : y - x));

    return {
      type: 'order',
      signature: `ord-${numbers.join('-')}-${ascending}`,
      difficulty,
      prompt: ascending
        ? 'Sonlarni o‘sish tartibida (kichikdan kattaga) joylashtiring:'
        : 'Sonlarni kamayish tartibida (kattadan kichikka) joylashtiring:',
      numbers: shuffle(numbers),
      ascending,
      answer: sorted,
      explanation: `To‘g‘ri tartib: ${sorted.map(fmt).join(', ')}.`
    };
  }

  function generateBuildMax(difficulty) {
    const count = difficulty <= 2 ? 3 : difficulty === 3 ? 4 : 5;
    const digits = [];
    for (let i = 0; i < count; i++) {
      digits.push(randInt(i === 0 ? 1 : 0, 9));
    }
    const sortedDesc = digits.slice().sort((a, b) => b - a);
    const answer = Number(sortedDesc.join(''));

    return {
      type: 'build_max',
      signature: `bmax-${digits.join('')}`,
      difficulty,
      prompt: 'Berilgan raqamlardan eng katta sonni yasang:',
      digits: shuffle(digits),
      answer,
      explanation: `Eng katta sonni yasash uchun raqamlarni kattadan kichikka terish kerak: ${fmt(answer)}.`
    };
  }

  function generateArithmetic(difficulty, forcedOp = null) {
    const ops = difficulty <= 2 ? ['+', '-'] : ['+', '-', '*', '/'];
    const op = forcedOp || ops[randInt(0, ops.length - 1)];

    let a, b, answer, remainder = 0, hasRemainder = false, explanation = '';

    if (op === '+') {
      const max = difficulty <= 2 ? 899 : 25000;
      const min = difficulty <= 2 ? 110 : 1100;
      a = randInt(min, max);
      b = randInt(min, max);
      answer = a + b;
      explanation = `${fmt(a)} + ${fmt(b)} = ${fmt(answer)}. Birlikdan boshlab xonalar bo‘yicha qo‘shamiz.`;
    } else if (op === '-') {
      const max = difficulty <= 2 ? 999 : 30000;
      const min = difficulty <= 2 ? 200 : 2000;
      a = randInt(min, max);
      b = randInt(Math.floor(min / 2), a); // Manfiy natija bo'lmaydi!
      answer = a - b;
      explanation = `${fmt(a)} − ${fmt(b)} = ${fmt(answer)}.`;
    } else if (op === '*') {
      a = difficulty <= 2 ? randInt(12, 99) : randInt(105, 999);
      b = randInt(2, 9);
      answer = a * b;
      explanation = `${fmt(a)} × ${b} = ${fmt(answer)}.`;
    } else {
      // Division: exact first, sometimes with remainder on higher difficulty
      b = randInt(2, 9); // Nolga bo'lish yo'q!
      const q = difficulty <= 2 ? randInt(12, 99) : randInt(110, 1200);
      if (difficulty >= 3 && Math.random() < 0.35) {
        hasRemainder = true;
        remainder = randInt(1, b - 1);
        a = b * q + remainder;
        answer = q;
        explanation = `${fmt(a)} ÷ ${b} = ${fmt(q)} (qoldiq ${remainder}).`;
      } else {
        a = b * q;
        answer = q;
        explanation = `${fmt(a)} ÷ ${b} = ${fmt(q)}.`;
      }
    }

    const opSymbol = op === '*' ? '×' : op === '/' ? '÷' : op === '-' ? '−' : '+';
    return {
      type: 'bridge',
      signature: `arith-${op}-${a}-${b}`,
      difficulty,
      prompt: 'Ko‘prikni qurish uchun misolni yeching:',
      op,
      opSymbol,
      a,
      b,
      answer,
      hasRemainder,
      remainder,
      explanation
    };
  }

  function generateMaze(difficulty) {
    const min = difficulty === 1 ? 100 : 1000;
    const max = difficulty === 1 ? 999 : 99999;
    const num = randInt(min, max);
    const info = decomposeNumber(num);
    const targetIdx = randInt(0, info.places.length - 1);
    const targetPlace = info.places[targetIdx];
    const correctDigit = info.digits[targetIdx];

    const wrongChoices = new Set();
    info.digits.forEach((d) => {
      if (d !== correctDigit) wrongChoices.add(d);
    });
    while (wrongChoices.size < 2) {
      const r = randInt(0, 9);
      if (r !== correctDigit) wrongChoices.add(r);
    }

    const options = shuffle([correctDigit, ...Array.from(wrongChoices).slice(0, 2)]);

    return {
      type: 'maze',
      signature: `maze-${num}-${targetIdx}`,
      difficulty,
      prompt: `${fmt(num)} sonida ${targetPlace.label.toLowerCase()} xonasidagi raqam qaysi?`,
      number: num,
      options,
      answer: correctDigit,
      explanation: `${fmt(num)} sonida ${targetPlace.label.toLowerCase()} xonasida ${correctDigit} raqami turibdi.`
    };
  }

  function generateTreasure(difficulty, wordProblemsPool, usedIds) {
    const pool = wordProblemsPool && wordProblemsPool.length ? wordProblemsPool : [];
    const filtered = pool.filter((p) => !usedIds.has(p.id));
    const source = filtered.length ? filtered : pool;
    const picked = source[randInt(0, source.length - 1)];
    if (picked) usedIds.add(picked.id);

    return {
      type: 'treasure',
      signature: `wp-${picked.id}-${Math.random().toString(36).slice(2, 6)}`,
      difficulty,
      prompt: 'Sirli xazinani ochish uchun masalani yeching:',
      text: picked.text,
      ops: picked.ops,
      numbers: picked.numbers,
      answer: picked.answer,
      unit: picked.unit,
      explanation: picked.explanation
    };
  }

  function generateForLevel(levelConfig, wordProblemsPool) {
    const tasks = [];
    const seen = new Set();
    const usedWpIds = new Set();
    const count = levelConfig.questionCount;
    const modes = levelConfig.modes;
    const difficulty = levelConfig.id <= 2 ? 1 : levelConfig.id <= 4 ? 2 : 3;

    let attempts = 0;
    while (tasks.length < count && attempts < count * 8) {
      attempts += 1;
      const mode = modes[tasks.length % modes.length];
      let q;

      switch (mode) {
        case 'place_value':
          q = generatePlaceValue(levelConfig.id === 1 ? 1 : levelConfig.id === 2 ? 2 : 3);
          break;
        case 'compare':
          q = generateCompare(difficulty);
          break;
        case 'order':
          q = generateOrder(difficulty);
          break;
        case 'build_max':
          q = generateBuildMax(difficulty);
          break;
        case 'bridge':
          q = generateArithmetic(difficulty);
          break;
        case 'maze':
          q = generateMaze(levelConfig.id === 1 ? 1 : 2);
          break;
        case 'treasure':
          q = generateTreasure(difficulty, wordProblemsPool, usedWpIds);
          break;
        default:
          q = generateArithmetic(difficulty);
      }

      if (!seen.has(q.signature)) {
        seen.add(q.signature);
        tasks.push(q);
      }
    }

    return tasks;
  }

  RS.Generator = {
    decomposeNumber,
    generateForLevel
  };
})(window.RS = window.RS || {});
