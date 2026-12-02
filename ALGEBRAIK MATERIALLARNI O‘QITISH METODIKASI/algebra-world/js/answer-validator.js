window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.AnswerValidator = {
  check(question, userAnswer) {
    if (userAnswer === null || userAnswer === undefined || String(userAnswer).trim() === '') {
      return {
        validInput: false,
        isCorrect: false,
        message: 'Iltimos, avval javobni kiriting yoki tanlang!'
      };
    }

    const expected = question.answer;
    let isCorrect = false;

    if (typeof expected === 'number') {
      const parsed = window.AlgebraWorld.Validation.parseNumericAnswer(userAnswer);
      if (parsed === null) {
        return {
          validInput: false,
          isCorrect: false,
          message: 'Iltimos, sonli javob kiriting!'
        };
      }
      isCorrect = Math.abs(parsed - expected) < 1e-6;
    } else {
      isCorrect = String(userAnswer).trim() === String(expected).trim();
    }

    return {
      validInput: true,
      isCorrect,
      message: isCorrect
        ? `Barakalla! ${question.explanation || ''}`
        : 'Yaqin keldingiz! Qayta urinib ko‘ring yoki yordam tugmasidan foydalaning.'
    };
  }
};
