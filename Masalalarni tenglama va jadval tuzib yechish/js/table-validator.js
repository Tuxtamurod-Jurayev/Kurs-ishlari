/**
 * Table Constructor Validator (TZ Section 22.3)
 */
export function validateUserTable(userRows, problem) {
  const expectedRows = problem.expectedTable?.rows || [];
  if (!userRows || userRows.length === 0) {
    return { ok: false, message: 'Jadval kataklarini to‘ldiring.' };
  }

  let hasUnknownMark = false;
  let filledCount = 0;
  let matchedExpected = 0;

  const expectedValues = expectedRows.flat().map((v) => String(v).trim().toLowerCase());

  for (const row of userRows) {
    for (const cell of row) {
      const val = String(cell || '').trim().toLowerCase();
      if (val) {
        filledCount++;
        if (val.includes('?')) hasUnknownMark = true;
        if (expectedValues.includes(val)) matchedExpected++;
      }
    }
  }

  if (!hasUnknownMark) {
    return {
      ok: false,
      message: 'Jadvalda noma’lum qiymat o‘rniga "?" belgisini qo‘yishni unutmang.'
    };
  }

  const minRequired = Math.max(2, Math.floor(expectedValues.length * 0.6));
  if (filledCount < expectedRows.length * 2 || matchedExpected < minRequired) {
    return {
      ok: false,
      message: 'Jadval kataklariga masaladagi ma’lumotlarni to‘g‘ri joylashtiring.'
    };
  }

  return { ok: true, message: 'Jadval to‘g‘ri tuzildi!' };
}
