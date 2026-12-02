/**
 * Avtomatik javob tekshirish tizimi (TZ 5.2)
 * Son va o‘lchov birligining mosligini ham qat’iy tekshiradi (20 sm != 20 sm²).
 */

export function normalizeUnit(unit) {
  if (!unit) return '';
  return String(unit).trim().toLowerCase().replace(/\s+/g, '');
}

/**
 * Oddiy va o‘lchov birlikli javoblarni tekshiradi.
 */
export function validateAnswer(task, userValue, userUnit = null) {
  if (task.type === 'choice') {
    const ok = String(userValue).trim() === String(task.answer).trim();
    return {
      isCorrect: ok,
      message: ok ? 'Barakalla! To‘g‘ri javob!' : 'Javob noto‘g‘ri, qayta urinib ko‘ring.',
    };
  }

  if (task.type === 'number') {
    const parsed = Number(String(userValue).replace(',', '.').trim());
    if (Number.isNaN(parsed)) {
      return { isCorrect: false, message: 'Iltimos, to‘g‘ri son kiriting.' };
    }

    if (task.unit && userUnit !== null) {
      if (normalizeUnit(userUnit) !== normalizeUnit(task.unit)) {
        return {
          isCorrect: false,
          message: `O‘lchov birligiga e’tibor bering! To‘g‘ri birlik: ${task.unit}.`,
        };
      }
    }

    const ok = Math.abs(parsed - Number(task.answer)) < 0.001;
    return {
      isCorrect: ok,
      message: ok ? 'Ajoyib! Hisobingiz aniq chiqdi.' : 'Natija mos kelmadi, formulani qayta tekshiring.',
    };
  }

  if (task.type === 'geometry') {
    const ok = Boolean(userValue?.valid);
    return {
      isCorrect: ok,
      message: ok ? 'Zo‘r! Shartga to‘liq mos shakl yasadingiz.' : (userValue?.reason || 'Shakl talabga mos emas.'),
    };
  }

  return { isCorrect: false, message: 'Noma’lum topshiriq turi.' };
}

/**
 * Perimetr va yuza birliklari bir xil emasligini tekshiruvchi yordamchi.
 */
export function isUnitCompatible(expectedUnit, givenUnit) {
  if (!expectedUnit) return true;
  return normalizeUnit(expectedUnit) === normalizeUnit(givenUnit);
}
