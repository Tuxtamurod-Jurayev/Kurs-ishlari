// Mathematical validation, balance-scale evaluator, and scoring engine
(function (global) {
  function checkAnswer(userAnswer, correctAnswer) {
    if (userAnswer === null || userAnswer === undefined) return false;
    const trimmed = String(userAnswer).trim();
    if (trimmed === '') return false;
    const parsed = Number(trimmed);
    if (!Number.isFinite(parsed)) return false;
    return parsed === Number(correctAnswer);
  }

  function evaluateSide(expr, xValue) {
    if (expr === null || expr === undefined) return null;
    const x = Number(xValue);
    if (!Number.isFinite(x)) return null;

    const normalized = String(expr)
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/\s+/g, '');

    if (!/^[0-9x+\-*/().]+$/.test(normalized)) {
      return null;
    }

    try {
      const fn = new Function('x', '"use strict"; return (' + normalized + ');');
      const result = fn(x);
      if (typeof result !== 'number' || !Number.isFinite(result)) {
        return null;
      }
      return Math.round(result * 10000) / 10000;
    } catch (e) {
      return null;
    }
  }

  function evaluateEquationSides(equationStr, candidateX) {
    const parts = String(equationStr).split('=');
    if (parts.length !== 2) {
      return { leftValue: null, rightValue: null, isBalanced: false, diff: 0 };
    }
    const leftValue = evaluateSide(parts[0], candidateX);
    const rightValue = evaluateSide(parts[1], candidateX);

    if (leftValue === null || rightValue === null) {
      return { leftValue: leftValue, rightValue: rightValue, isBalanced: false, diff: 0 };
    }

    const diff = leftValue - rightValue;
    return {
      leftValue: leftValue,
      rightValue: rightValue,
      isBalanced: Math.abs(diff) < 1e-6,
      diff: diff,
    };
  }

  function validateQuestion(question) {
    if (!question || !question.equation || question.answer === undefined) return false;
    const res = evaluateEquationSides(question.equation, question.answer);
    return res.leftValue !== null && res.rightValue !== null && res.isBalanced;
  }

  function calculateAnswerReward(newStreak) {
    const base = 10;
    const isStreakBonus = newStreak > 0 && newStreak % 5 === 0;
    const bonus = isStreakBonus ? 20 : 0;
    return {
      base: base,
      bonus: bonus,
      total: base + bonus,
      isStreakBonus: isStreakBonus,
    };
  }

  function calculateLevelOutcome(correctFirstTry, totalQuestions, rawScore) {
    const safeTotal = Math.max(1, totalQuestions);
    const accuracy = Math.round((correctFirstTry / safeTotal) * 100);
    const passed = accuracy >= 70;

    let stars = 0;
    if (correctFirstTry === safeTotal) {
      stars = 3;
    } else if (accuracy >= 85) {
      stars = 2;
    } else if (passed) {
      stars = 1;
    }

    const completionBonus = passed ? 50 : 0;
    return {
      accuracy: accuracy,
      passed: passed,
      stars: stars,
      completionBonus: completionBonus,
      totalScore: rawScore + completionBonus,
    };
  }

  global.MathEngine = {
    checkAnswer: checkAnswer,
    evaluateSide: evaluateSide,
    evaluateEquationSides: evaluateEquationSides,
    validateQuestion: validateQuestion,
    calculateAnswerReward: calculateAnswerReward,
    calculateLevelOutcome: calculateLevelOutcome,
  };
})(window);
