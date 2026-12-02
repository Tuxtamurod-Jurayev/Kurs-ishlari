import { verifyEquation, normalizeExpression } from './math-parser.js';
import { extractNumbers } from './utils/math.js';

/**
 * Semantic Equation Validator (TZ Section 22.2)
 * Rejects tautologies (e.g., x = x) and ensures x is uniquely solved by problem.answer
 */
export function validateUserEquation(userEq, problem) {
  const norm = normalizeExpression(userEq);
  if (!norm.includes('=')) {
    return { ok: false, stage: 'structure', message: 'Tenglamada "=" (tenglik) belgisi bo‘lishi shart.' };
  }
  if (!norm.includes('x')) {
    return { ok: false, stage: 'unknown', message: 'Noma’lum miqdorni "x" belgisi bilan ifodalang.' };
  }

  const checkCorrect = verifyEquation(norm, problem.answer);
  if (!checkCorrect.valid) {
    return {
      ok: false,
      stage: 'relation',
      message: checkCorrect.reason || 'Tuzilgan tenglama masala shartiga mos kelmadi. Sonlar va amallarni tekshiring.'
    };
  }

  // Reject tautologies like x + 1 = x + 1
  const checkOther = verifyEquation(norm, problem.answer + 3);
  if (checkOther.valid) {
    return {
      ok: false,
      stage: 'tautology',
      message: 'Tenglama aniq bitta noma’lum qiymatni topishga xizmat qilishi kerak.'
    };
  }

  // Ensure at least the problem's given numbers appear in the equation
  const expectedNums = extractNumbers(problem.equation);
  const userNums = extractNumbers(norm);
  const missing = expectedNums.filter((n) => !userNums.includes(n));
  if (missing.length > 0 && expectedNums.length > 0) {
    return {
      ok: false,
      stage: 'numbers',
      message: `Masaladagi berilgan sonlardan (${missing.join(', ')}) foydalanishni unutmang.`
    };
  }

  return { ok: true, message: 'Tenglama masala mazmuniga to‘liq mos keladi!' };
}
