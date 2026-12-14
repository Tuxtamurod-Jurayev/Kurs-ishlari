(function (global) {
  'use strict';

  function parseIntegerInput(raw) {
    if (raw === null || raw === undefined) {
      return { valid: false, error: 'Javob bo‘sh bo‘lmasligi kerak!' };
    }
    const trimmed = String(raw).trim();
    if (trimmed === '') {
      return { valid: false, error: 'Iltimos, javobni kiriting!' };
    }
    if (!/^-?\d+$/.test(trimmed)) {
      return { valid: false, error: 'Faqat butun son kiriting (raqamlardan foydalaning)!' };
    }
    const num = Number(trimmed);
    if (!Number.isSafeInteger(num)) {
      return { valid: true, value: BigInt(trimmed), isBigInt: true };
    }
    return { valid: true, value: num, isBigInt: false };
  }

  function compute(a, b, op) {
    const useBig = typeof a === 'bigint' || typeof b === 'bigint' ||
      Math.abs(Number(a)) > 1e14 || Math.abs(Number(b)) > 1e14;

    if (useBig) {
      const ba = BigInt(a);
      const bb = BigInt(b);
      switch (op) {
        case '+': return { value: (ba + bb).toString(), isBigInt: true };
        case '-': return { value: (ba - bb).toString(), isBigInt: true };
        case '*': return { value: (ba * bb).toString(), isBigInt: true };
        case '/':
          if (bb === 0n) return { error: 'Nolga bo‘lish mumkin emas!' };
          return {
            quotient: (ba / bb).toString(),
            remainder: (ba % bb).toString(),
            isBigInt: true
          };
        default:
          return { error: 'Noma’lum amal' };
      }
    }

    const na = Number(a);
    const nb = Number(b);
    switch (op) {
      case '+': return { value: na + nb, isBigInt: false };
      case '-': return { value: na - nb, isBigInt: false };
      case '*': return { value: na * nb, isBigInt: false };
      case '/':
        if (nb === 0) return { error: 'Nolga bo‘lish mumkin emas!' };
        return {
          quotient: Math.trunc(na / nb),
          remainder: na % nb,
          isBigInt: false
        };
      default:
        return { error: 'Noma’lum amal' };
    }
  }

  function validateRemainder(rem, divisor) {
    if (divisor === 0) return { valid: false, error: 'Bo‘luvchi nol bo‘lishi mumkin emas!' };
    if (rem < 0 || rem >= divisor) {
      return {
        valid: false,
        error: `Qoldiq 0 dan kichik bo‘lmasligi va bo‘luvchidan (${divisor}) kichik bo‘lishi kerak!`
      };
    }
    return { valid: true };
  }

  function getInverseCheck(a, b, op, result) {
    switch (op) {
      case '+':
        return {
          prompt: `${a} + ${b} = ${result} ekanini ayirish orqali tekshiring:`,
          expr: `${result} − ${b} =`,
          expected: a
        };
      case '-':
        return {
          prompt: `${a} − ${b} = ${result} ekanini qo‘shish orqali tekshiring:`,
          expr: `${result} + ${b} =`,
          expected: a
        };
      case '*':
        if (b === 0) return null;
        return {
          prompt: `${a} × ${b} = ${result} ekanini bo‘lish orqali tekshiring:`,
          expr: `${result} ÷ ${b} =`,
          expected: a
        };
      case '/':
        return {
          prompt: `${a} ÷ ${b} = ${result} ekanini ko‘paytirish orqali tekshiring:`,
          expr: `${result} × ${b} =`,
          expected: a
        };
      default:
        return null;
    }
  }

  function opSymbol(op) {
    switch (op) {
      case '+': return '+';
      case '-': return '−';
      case '*': return '×';
      case '/': return '÷';
      default: return op;
    }
  }

  function opName(op) {
    switch (op) {
      case '+': return 'Qo‘shish';
      case '-': return 'Ayirish';
      case '*': return 'Ko‘paytirish';
      case '/': return 'Bo‘lish';
      default: return op;
    }
  }

  function explainStepByStep(a, b, op) {
    const res = compute(a, b, op);
    if (res.error) return [res.error];

    if (op === '+') {
      return [
        `${a} soniga ${b} sonini qo‘shamiz.`,
        `Sonlar chizig‘ida ${a} dan boshlab o‘ngga ${b} qadam yuramiz.`,
        `Natija (yig‘indi): ${a} + ${b} = ${res.value}.`
      ];
    }
    if (op === '-') {
      return [
        `${a} (kamayuvchi) dan ${b} (ayiriluvchi) ni ayiramiz.`,
        `Sonlar chizig‘ida ${a} dan boshlab chapga ${b} qadam qaytamiz.`,
        `Natija (ayirma): ${a} − ${b} = ${res.value}.`
      ];
    }
    if (op === '*') {
      const terms = a <= 6 ? Array(a).fill(b).join(' + ') + ` = ${res.value}` : `${a} ta ${b} ning yig‘indisi`;
      return [
        `${a} × ${b} — bu ${b} sonini ${a} marta qo‘shish demakdir.`,
        `Yig‘indi ko‘rinishida: ${terms}.`,
        `Natija (ko‘paytma): ${res.value}.`
      ];
    }
    if (op === '/') {
      if (res.remainder === 0) {
        return [
          `${a} ta narsani ${b} ta teng guruhga bo‘lamiz.`,
          `Tekshirish: ${res.quotient} × ${b} = ${a}.`,
          `Har bir guruhga ${res.quotient} tadan to‘g‘ri keladi.`
        ];
      }
      return [
        `${a} ni ${b} ga bo‘lganda eng yaqin bo‘linuvchi: ${res.quotient} × ${b} = ${res.quotient * b}.`,
        `Ortib qolgan qism (qoldiq): ${a} − ${res.quotient * b} = ${res.remainder}.`,
        `Natija: bo‘linma ${res.quotient}, qoldiq ${res.remainder}.`
      ];
    }
    return [];
  }

  global.ArithmeticEngine = {
    parseIntegerInput,
    compute,
    validateRemainder,
    getInverseCheck,
    opSymbol,
    opName,
    explainStepByStep
  };
})(window);
