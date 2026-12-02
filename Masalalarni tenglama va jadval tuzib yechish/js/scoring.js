/**
 * Scoring & Stars System (TZ Section 17 & 22.4)
 */
export function calculateTaskScore(isCorrect, attempts = 1, maxScore = 100) {
  if (!isCorrect) return 0;
  if (attempts <= 1) return maxScore;
  if (attempts === 2) return Math.round(maxScore * 0.7);
  return Math.round(maxScore * 0.5);
}

export function calculateStars(percent) {
  if (percent >= 90) return 3;
  if (percent >= 70) return 2;
  if (percent >= 50) return 1;
  return 0;
}

export function getDetectiveRank(totalStars) {
  if (totalStars >= 18) return 'Bosh Detektiv';
  if (totalStars >= 12) return 'Katta Izquvar';
  if (totalStars >= 6) return 'Matematik Izquvar';
  return 'Yosh Detektiv';
}
