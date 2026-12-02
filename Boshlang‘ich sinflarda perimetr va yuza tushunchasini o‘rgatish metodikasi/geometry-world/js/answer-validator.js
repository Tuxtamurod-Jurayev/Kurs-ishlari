window.GW = window.GW || {};

GW.answerValidator = {
  validate(question, userInput) {
    if (userInput === null || userInput === undefined || userInput === '') {
      return { valid: false, message: 'Avval javobni kiriting yoki tanlang!' };
    }

    if (question.type === 'choice') {
      const ok = String(userInput).trim() === String(question.correctAnswer).trim();
      return {
        valid: true,
        correct: ok,
        message: ok ? question.explanation : 'Bu variant to‘g‘ri emas, yana o‘ylab ko‘ring!'
      };
    }

    // Numeric + optional unit check
    const val = typeof userInput === 'object' ? userInput.value : userInput;
    const userUnit = typeof userInput === 'object' ? userInput.unit : null;

    if (!GW.validation.isPositiveNumber(val) && Number(val) !== 0) {
      return { valid: false, message: 'Iltimos, musbat son kiriting!' };
    }

    if (userUnit && question.unit && !GW.validation.unitsMatch(userUnit, question.unit)) {
      return {
        valid: true,
        correct: false,
        message: `O‘lchov birligiga e’tibor bering! Perimetr uchun "${question.unit.includes('²') ? 'sm/m' : question.unit}", yuza uchun kvadrat birlik (sm², m²) ishlatiladi.`
      };
    }

    const ok = Number(val) === Number(question.correctAnswer);
    return {
      valid: true,
      correct: ok,
      message: ok
        ? question.explanation
        : `Javobingiz (${val}) to‘g‘ri emas. Yordam tugmasidan foydalanib ko‘ring!`
    };
  }
};
