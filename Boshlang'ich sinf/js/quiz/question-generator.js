(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function generateMathQuestion({ topic = 'addition', difficulty = 'easy', grade = 2 }) {
    let a, b, answer, expr, explanation;

    const ranges = {
      easy: [5, 25],
      medium: [25, 350],
      hard: [250, 4500]
    };
    const [min, max] = ranges[difficulty] || ranges.easy;

    if (topic === 'subtraction') {
      a = randInt(min + 10, max);
      b = randInt(min, a - 1);
      answer = a - b;
      expr = `${a} − ${b} = ?`;
      explanation = `${a} dan ${b} ayirilsa, ${answer} hosil bo'ladi.`;
    } else if (topic === 'multiplication') {
      const mMax = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 10 : 20;
      a = randInt(2, mMax);
      b = randInt(2, 10);
      answer = a * b;
      expr = `${a} × ${b} = ?`;
      explanation = `${a} ni ${b} marta qo'shsak ${answer} chiqadi.`;
    } else if (topic === 'division') {
      const dMax = difficulty === 'easy' ? 5 : difficulty === 'medium' ? 10 : 15;
      b = randInt(2, dMax);
      answer = randInt(2, dMax);
      a = b * answer;
      expr = `${a} ÷ ${b} = ?`;
      explanation = `${b} × ${answer} = ${a} bo'lgani uchun ${a} ÷ ${b} = ${answer}.`;
    } else {
      a = randInt(min, max);
      b = randInt(min, max);
      answer = a + b;
      expr = `${a} + ${b} = ?`;
      explanation = `${a} ga ${b} qo'shilsa, ${answer} hosil bo'ladi.`;
    }

    const distractors = new Set([String(answer)]);
    while (distractors.size < 4) {
      const offset = randInt(-12, 12) || 3;
      const cand = Math.max(0, answer + offset);
      distractors.add(String(cand));
    }

    const topicLabels = {
      addition: 'Qo‘shish',
      subtraction: 'Ayirish',
      multiplication: 'Ko‘paytirish',
      division: 'Bo‘lish'
    };

    return {
      id: IM.helpers.uid('gen'),
      type: 'multiple-choice',
      question: expr,
      options: IM.helpers.shuffle(Array.from(distractors)),
      correctAnswer: String(answer),
      explanation,
      points: difficulty === 'easy' ? 10 : difficulty === 'medium' ? 15 : 20,
      difficulty,
      grade: Number(grade),
      topic: topicLabels[topic] || 'Matematika',
      methodId: 'quiz',
      timeLimit: 45,
      isDemo: false
    };
  }

  function generateSet(opts, count = 5) {
    return Array.from({ length: count }, () => generateMathQuestion(opts));
  }

  IM.questionGenerator = { generateMathQuestion, generateSet };
})(window);
