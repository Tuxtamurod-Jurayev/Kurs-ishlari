(function (global) {
  const PLACE_NAMES = [
    { name: 'Birlik', value: 1 },
    { name: 'O‘nlik', value: 10 },
    { name: 'Yuzlik', value: 100 },
    { name: 'Minglik', value: 1000 },
    { name: 'O‘n minglik', value: 10000 },
    { name: 'Yuz minglik', value: 100000 },
    { name: 'Millionlik', value: 1000000 }
  ];

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function parseNonNegativeInt(raw) {
    if (raw === null || raw === undefined) return null;
    const cleaned = String(raw).replace(/\s+/g, '').trim();
    if (!/^\d+$/.test(cleaned)) return null;
    if (cleaned.length > 15) {
      return BigInt(cleaned);
    }
    const num = Number(cleaned);
    if (!Number.isSafeInteger(num) || num < 0) return null;
    return num;
  }

  function decomposePlaceValue(num) {
    const str = String(num);
    const len = str.length;
    const columns = [];
    for (let i = 0; i < len; i++) {
      const digit = Number(str[i]);
      const powerIdx = len - 1 - i;
      const meta = PLACE_NAMES[powerIdx] || { name: `10^${powerIdx}`, value: Math.pow(10, powerIdx) };
      columns.push({
        indexFromLeft: i,
        powerIndex: powerIdx,
        placeName: meta.name,
        placeValue: meta.value,
        digit,
        expandedValue: digit * meta.value
      });
    }
    return columns;
  }

  function getAdditionSteps(operands) {
    const strs = operands.map((n) => String(n));
    const maxLen = Math.max(...strs.map((s) => s.length));
    const padded = strs.map((s) => s.padStart(maxLen, '0'));
    const steps = [];
    let carry = 0;

    for (let col = maxLen - 1; col >= 0; col--) {
      const digits = padded.map((s) => Number(s[col]));
      const colSum = digits.reduce((acc, d) => acc + d, 0) + carry;
      const resultDigit = colSum % 10;
      const nextCarry = Math.floor(colSum / 10);
      const placeIdx = maxLen - 1 - col;
      steps.push({
        colIndex: col,
        placeName: (PLACE_NAMES[placeIdx] && PLACE_NAMES[placeIdx].name) || `${placeIdx + 1}-xona`,
        digits,
        carryIn: carry,
        colSum,
        resultDigit,
        carryOut: nextCarry
      });
      carry = nextCarry;
    }

    if (carry > 0) {
      steps.push({
        colIndex: -1,
        placeName: (PLACE_NAMES[maxLen] && PLACE_NAMES[maxLen].name) || 'Yangi xona',
        digits: operands.map(() => 0),
        carryIn: carry,
        colSum: carry,
        resultDigit: carry,
        carryOut: 0,
        isOverflowColumn: true
      });
    }

    const total = operands.reduce((acc, v) => acc + v, 0);
    return { maxLen, total, steps };
  }

  function getSubtractionSteps(a, b) {
    const strA = String(a);
    const maxLen = strA.length;
    const strB = String(b).padStart(maxLen, '0');
    const topDigits = strA.split('').map(Number);
    const botDigits = strB.split('').map(Number);
    const workingTop = [...topDigits];
    const steps = [];

    for (let col = maxLen - 1; col >= 0; col--) {
      let top = workingTop[col];
      const bot = botDigits[col];
      let borrowedFrom = null;
      const borrowChain = [];

      if (top < bot) {
        let k = col - 1;
        while (k >= 0 && workingTop[k] === 0) {
          k--;
        }
        if (k >= 0) {
          borrowedFrom = k;
          for (let j = k; j < col; j++) {
            const before = workingTop[j];
            workingTop[j] = before - 1;
            workingTop[j + 1] += 10;
            borrowChain.push({ fromCol: j, toCol: j + 1, newFromVal: workingTop[j], newToVal: workingTop[j + 1] });
          }
          top = workingTop[col];
        }
      }

      const diff = top - bot;
      const placeIdx = maxLen - 1 - col;
      steps.push({
        colIndex: col,
        placeName: (PLACE_NAMES[placeIdx] && PLACE_NAMES[placeIdx].name) || `${placeIdx + 1}-xona`,
        originalTop: topDigits[col],
        effectiveTop: top,
        bot,
        diff,
        needsBorrow: borrowedFrom !== null,
        borrowChain
      });
    }

    return {
      maxLen,
      topDigits,
      botDigits,
      difference: a - b,
      steps
    };
  }

  function getMultiplicationSteps(a, b) {
    const strB = String(b);
    const partials = [];
    for (let i = strB.length - 1; i >= 0; i--) {
      const digit = Number(strB[i]);
      const shift = strB.length - 1 - i;
      const rawProduct = a * digit;
      const shiftedProduct = rawProduct * Math.pow(10, shift);
      partials.push({
        multiplierDigit: digit,
        shift,
        rawProduct,
        shiftedProduct,
        placeName: (PLACE_NAMES[shift] && PLACE_NAMES[shift].name) || `10^${shift}`
      });
    }
    return {
      a,
      b,
      partials,
      product: a * b
    };
  }

  function getDivisionSteps(a, b) {
    const strA = String(a);
    const steps = [];
    let current = 0;
    let quotientDigits = '';

    for (let i = 0; i < strA.length; i++) {
      current = current * 10 + Number(strA[i]);
      if (quotientDigits.length === 0 && current < b && i < strA.length - 1) {
        continue;
      }
      const qDigit = Math.floor(current / b);
      const product = qDigit * b;
      const remainder = current - product;
      steps.push({
        stepIndex: steps.length,
        partialDividend: current,
        quotientDigit: qDigit,
        product,
        remainder,
        nextDigit: i + 1 < strA.length ? Number(strA[i + 1]) : null
      });
      quotientDigits += String(qDigit);
      current = remainder;
    }

    if (steps.length === 0) {
      steps.push({
        stepIndex: 0,
        partialDividend: a,
        quotientDigit: 0,
        product: 0,
        remainder: a,
        nextDigit: null
      });
      quotientDigits = '0';
    }

    const quotient = Number(quotientDigits);
    const remainder = a % b;
    return {
      a,
      b,
      quotient,
      remainder,
      steps,
      isValidEquation: a === b * quotient + remainder && remainder >= 0 && remainder < b
    };
  }

  global.MathApp = global.MathApp || {};
  global.MathApp.Arithmetic = {
    PLACE_NAMES,
    formatNumber,
    parseNonNegativeInt,
    decomposePlaceValue,
    getAdditionSteps,
    getSubtractionSteps,
    getMultiplicationSteps,
    getDivisionSteps
  };
})(window);
