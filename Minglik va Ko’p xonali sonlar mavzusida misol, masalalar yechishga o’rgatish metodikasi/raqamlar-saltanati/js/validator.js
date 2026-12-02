/**
 * validator.js — Barcha o‘yin modullari uchun matematik javoblarni aniq tekshirish.
 */
(function (RS) {
  'use strict';

  function formatNumber(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  function parseNumericInput(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? val : NaN;
    const cleaned = String(val || '').replace(/\s+/g, '').trim();
    if (!/^-?\d+$/.test(cleaned)) return NaN;
    const num = Number(cleaned);
    return Number.isSafeInteger(num) ? num : NaN;
  }

  function validatePlaceValue(question, userDigits) {
    // userDigits: array from highest place to lowest place (left to right)
    const expected = question.digits; // array of integers
    if (!Array.isArray(userDigits) || userDigits.length !== expected.length) {
      return { correct: false, message: 'Barcha xona kataklarini to‘ldiring.' };
    }

    const wrongPlaces = [];
    for (let i = 0; i < expected.length; i++) {
      if (Number(userDigits[i]) !== expected[i]) {
        wrongPlaces.push(`${question.places[i].label} xonasida ${expected[i]} bo‘lishi kerak`);
      }
    }

    if (wrongPlaces.length === 0) {
      return {
        correct: true,
        message: `Barakalla! ${question.expanded} = ${formatNumber(question.number)}.`
      };
    }

    return {
      correct: false,
      message: `Xatolik: ${wrongPlaces[0]}.`
    };
  }

  function validateCompare(question, userAnswer) {
    const correct = userAnswer === question.answer;
    return {
      correct,
      message: correct
        ? `To‘g‘ri! ${formatNumber(question.a)} ${question.answer} ${formatNumber(question.b)}.`
        : `Noto‘g‘ri. ${question.explanation}`
    };
  }

  function validateOrder(question, userOrder) {
    if (!Array.isArray(userOrder) || userOrder.length !== question.answer.length) {
      return { correct: false, message: 'Barcha sonlarni tartib bilan tanlang.' };
    }
    const correct = question.answer.every((v, idx) => Number(userOrder[idx]) === v);
    return {
      correct,
      message: correct
        ? `Ajoyib! Tartib to‘g‘ri: ${question.answer.map(formatNumber).join(' → ')}.`
        : `Noto‘g‘ri. To‘g‘ri tartib: ${question.answer.map(formatNumber).join(', ')}.`
    };
  }

  function validateBuildMax(question, userNumberStr) {
    const parsed = parseNumericInput(userNumberStr);
    if (Number.isNaN(parsed)) {
      return { correct: false, message: 'Iltimos, to‘liq son kiriting.' };
    }
    const correct = parsed === question.answer;
    return {
      correct,
      message: correct
        ? `Zo‘r! Eng katta son — ${formatNumber(question.answer)}.`
        : `Noto‘g‘ri. Raqamlarni kattadan kichikka tering: ${formatNumber(question.answer)}.`
    };
  }

  function validateArithmetic(question, userAnswer, userRemainder = 0) {
    const val = parseNumericInput(userAnswer);
    if (Number.isNaN(val)) {
      return { correct: false, message: 'Iltimos, son kiriting.' };
    }

    if (question.hasRemainder) {
      const rem = parseNumericInput(userRemainder);
      if (Number.isNaN(rem)) {
        return { correct: false, message: 'Qoldiqni ham kiriting.' };
      }
      const correct = val === question.answer && rem === question.remainder;
      return {
        correct,
        message: correct
          ? `To‘g‘ri! ${formatNumber(question.a)} ÷ ${question.b} = ${formatNumber(question.answer)} (qoldiq ${question.remainder}).`
          : `Noto‘g‘ri. ${question.explanation}`
      };
    }

    const correct = val === question.answer;
    return {
      correct,
      message: correct
        ? `Barakalla! Javob: ${formatNumber(question.answer)}.`
        : `Noto‘g‘ri. ${question.explanation}`
    };
  }

  function validateMaze(question, selectedChoice) {
    const correct = String(selectedChoice) === String(question.answer);
    return {
      correct,
      message: correct
        ? `To‘g‘ri yo‘l! ${question.explanation}`
        : `Bu yo‘l berk! ${question.explanation}`
    };
  }

  function validateTreasure(question, selectedOps, userAnswer) {
    const opsMatch = Array.isArray(selectedOps) &&
      selectedOps.length === question.ops.length &&
      selectedOps.every((op, i) => op === question.ops[i]);

    const val = parseNumericInput(userAnswer);
    if (!opsMatch) {
      return {
        correct: false,
        message: 'Amallar ketma-ketligi noto‘g‘ri tanlandi. Masala shartini qayta o‘qing!'
      };
    }
    if (Number.isNaN(val)) {
      return { correct: false, message: 'Yakuniy javobni son ko‘rinishida kiriting.' };
    }
    const correct = val === question.answer;
    return {
      correct,
      message: correct
        ? `Xazina ochildi! ${question.explanation}`
        : `Amallar to‘g‘ri, lekin hisoblashda xatolik bor. ${question.explanation}`
    };
  }

  RS.Validator = {
    formatNumber,
    parseNumericInput,
    validatePlaceValue,
    validateCompare,
    validateOrder,
    validateBuildMax,
    validateArithmetic,
    validateMaze,
    validateTreasure
  };
})(window.RS = window.RS || {});
