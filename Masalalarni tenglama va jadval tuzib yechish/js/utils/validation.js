export function isNonEmpty(val) {
  return val !== null && val !== undefined && String(val).trim() !== '';
}

export function isValidNumberInput(val) {
  if (!isNonEmpty(val)) return false;
  const num = Number(String(val).replace(',', '.').trim());
  return Number.isFinite(num);
}

export function parseNumberInput(val) {
  return Number(String(val).replace(',', '.').trim());
}
