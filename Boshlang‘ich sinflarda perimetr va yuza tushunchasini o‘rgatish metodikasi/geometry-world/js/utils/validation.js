window.GW = window.GW || {};

GW.validation = {
  isPositiveNumber(val) {
    const num = Number(val);
    return Number.isFinite(num) && num > 0;
  },

  isUnitArea(unit) {
    return ['sm²', 'dm²', 'm²', 'kvadrat birlik', 'katak'].includes(unit);
  },

  isUnitLength(unit) {
    return ['mm', 'sm', 'dm', 'm', 'birlik'].includes(unit);
  },

  unitsMatch(userUnit, expectedUnit) {
    if (!expectedUnit) return true;
    if (!userUnit) return true;
    return userUnit.trim().toLowerCase() === expectedUnit.trim().toLowerCase();
  }
};
