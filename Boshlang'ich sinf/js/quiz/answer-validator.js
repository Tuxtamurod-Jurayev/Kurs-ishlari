(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function normalize(val) {
    return String(val ?? '')
      .trim()
      .replace(/\s+/g, '')
      .toLowerCase();
  }

  function validateAnswer(task, userAnswer) {
    if (!task) return { isCorrect: false, message: 'Topshiriq topilmadi.' };

    if (task.type === 'multi-select') {
      const expected = (Array.isArray(task.correctAnswer) ? task.correctAnswer : String(task.correctAnswer).split(','))
        .map(normalize)
        .filter(Boolean)
        .sort();
      const actual = (Array.isArray(userAnswer) ? userAnswer : [])
        .map(normalize)
        .filter(Boolean)
        .sort();
      const isCorrect = expected.length === actual.length && expected.every((v, i) => v === actual[i]);
      return { isCorrect };
    }

    if (task.type === 'open') {
      const text = String(userAnswer || '').trim();
      return { isCorrect: text.length >= 3, isManualReview: true };
    }

    const isCorrect = normalize(userAnswer) === normalize(task.correctAnswer);
    return { isCorrect };
  }

  IM.answerValidator = { validateAnswer };
})(window);
