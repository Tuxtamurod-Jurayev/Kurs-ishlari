import { nearlyEqual } from './utils/math.js';
import { isValidNumberInput, parseNumberInput } from './utils/validation.js';

export function validateFinalAnswer(rawInput, expectedAnswer) {
  if (!isValidNumberInput(rawInput)) {
    return { ok: false, message: 'Iltimos, javob sifatida son kiriting.' };
  }
  const num = parseNumberInput(rawInput);
  if (nearlyEqual(num, expectedAnswer)) {
    return { ok: true, value: num, message: 'Ajoyib! Javob to‘g‘ri!' };
  }
  return {
    ok: false,
    value: num,
    message: 'Hisoblash natijasi to‘g‘ri chiqmadi. Yechimni yana bir bor tekshirib ko‘ring.'
  };
}
