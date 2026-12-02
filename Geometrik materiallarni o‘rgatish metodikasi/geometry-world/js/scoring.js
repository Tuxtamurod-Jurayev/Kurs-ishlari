/**
 * Baholash va yulduzlar hisobi (TZ 9)
 */

export const SCORE_RULES = Object.freeze({
  correct: 10,
  drawing: 20,
  hard: 25,
  firstTryBonus: 5,
  noHintBonus: 5,
  miniGameFinish: 30,
});

/**
 * Topshiriq uchun olingan ballni hisoblaydi.
 */
export function calculateTaskPoints({
  taskType = 'choice',
  difficulty = 'easy',
  attempts = 1,
  usedHint = false,
} = {}) {
  let base = SCORE_RULES.correct;
  if (taskType === 'draw' || taskType === 'constructor') {
    base = SCORE_RULES.drawing;
  } else if (difficulty === 'hard') {
    base = SCORE_RULES.hard;
  }

  let bonus = 0;
  if (attempts === 1) bonus += SCORE_RULES.firstTryBonus;
  if (!usedHint) bonus += SCORE_RULES.noHintBonus;
  return base + bonus;
}

/**
 * Foiz natijaga ko‘ra yulduzlar sonini qaytaradi (TZ 9).
 */
export function calculateStars(percent) {
  if (percent >= 90) return 3;
  if (percent >= 70) return 2;
  if (percent >= 50) return 1;
  return 0;
}

/**
 * 9-hudud chempionati darajasini aniqlaydi (TZ 3.9).
 */
export function getChampionshipRank(percent) {
  if (percent >= 90) return 'Geometriya chempioni';
  if (percent >= 75) return 'Geometriya ustasi';
  if (percent >= 55) return 'Shakllar bilimdoni';
  return 'Boshlovchi';
}
