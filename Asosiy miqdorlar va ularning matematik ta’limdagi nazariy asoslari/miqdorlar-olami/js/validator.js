/**
 * validator.js — Matematik konvertatsiya algoritmlari va javoblarni tekshirish
 */
window.MathValidator = (function () {
  const lengthUnits = { mm: 0.001, cm: 0.01, dm: 0.1, m: 1, km: 1000 };
  const massUnits = { mg: 0.000001, g: 0.001, kg: 1, sr: 100, centner: 100, t: 1000, ton: 1000 };
  const capacityUnits = { ml: 1, l: 1000 };
  const timeUnits = { s: 1, sekund: 1, min: 60, minut: 60, h: 3600, soat: 3600, sutka: 86400, hafta: 604800 };
  const areaUnits = { cm2: 1, dm2: 100, m2: 10000, km2: 10000000000 };

  function convertLength(value, from, to) {
    const meters = value * lengthUnits[from];
    return Number((meters / lengthUnits[to]).toFixed(6));
  }

  function convertMass(value, from, to) {
    const kg = value * massUnits[from];
    return Number((kg / massUnits[to]).toFixed(6));
  }

  function convertCapacity(value, from, to) {
    const ml = value * capacityUnits[from];
    return Number((ml / capacityUnits[to]).toFixed(6));
  }

  function convertTime(value, from, to) {
    const sec = value * timeUnits[from];
    return Number((sec / timeUnits[to]).toFixed(6));
  }

  function convertArea(value, from, to) {
    const cm2 = value * areaUnits[from];
    return Number((cm2 / areaUnits[to]).toFixed(6));
  }

  function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  }

  function daysInYear(year) {
    return isLeapYear(year) ? 366 : 365;
  }

  function normalizeText(val) {
    return String(val ?? '')
      .trim()
      .toLowerCase()
      .replace(/,/g, '.')
      .replace(/\s+/g, ' ');
  }

  function validateAnswer(question, userInput) {
    const expected = question.answer;

    if (question.inputType === 'numeric') {
      const cleaned = normalizeText(userInput).replace(/[^\d.-]/g, '');
      if (cleaned === '') return false;
      const num = parseFloat(cleaned);
      if (Number.isNaN(num)) return false;
      return Math.abs(num - Number(expected)) < 1e-4;
    }

    if (question.inputType === 'interactive') {
      return Boolean(userInput && userInput.isCorrect);
    }

    // Choice or text
    return normalizeText(userInput) === normalizeText(expected);
  }

  return {
    lengthUnits,
    massUnits,
    capacityUnits,
    timeUnits,
    areaUnits,
    convertLength,
    convertMass,
    convertCapacity,
    convertTime,
    convertArea,
    isLeapYear,
    daysInYear,
    validateAnswer
  };
})();
