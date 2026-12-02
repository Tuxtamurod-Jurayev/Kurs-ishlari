window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Validation = {
  sanitizeName(name, maxLen = 30) {
    return String(name || '')
      .trim()
      .replace(/\s+/g, ' ')
      .slice(0, maxLen);
  },

  isValidGrade(grade) {
    const g = Number(grade);
    return Number.isInteger(g) && g >= 1 && g <= 4;
  },

  parseNumericAnswer(raw) {
    if (raw === null || raw === undefined) return null;
    const cleaned = String(raw).trim().replace(',', '.');
    if (cleaned === '') return null;
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : null;
  }
};
