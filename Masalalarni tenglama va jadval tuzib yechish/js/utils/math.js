export function roundTo(num, decimals = 2) {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

export function nearlyEqual(a, b, eps = 1e-6) {
  return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= eps;
}

export function extractNumbers(text) {
  const matches = String(text).match(/\d+/g);
  return matches ? matches.map(Number) : [];
}
