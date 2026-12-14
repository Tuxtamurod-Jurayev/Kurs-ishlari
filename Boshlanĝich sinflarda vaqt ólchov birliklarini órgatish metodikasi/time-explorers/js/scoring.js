/**
 * Ball, yulduzlar va qiyinlik darajasi hisobi (TZ §6.3, §10)
 */

export const SCORE_VALUES = {
  basic: 10,
  clock: 15,
  interval: 20,
  complex: 25,
  firstAttemptBonus: 5,
  noHelpBonus: 5,
  miniGameComplete: 30
};

export function calculateTaskScore(task, { firstAttempt = false, usedHelp = false } = {}) {
  let base = Number(task.points || SCORE_VALUES.basic);
  if (!task.points) {
    if (task.type === 'set-clock' || task.type === 'read-clock' || task.type === 'minute-wheel') {
      base = SCORE_VALUES.clock;
    } else if (task.type === 'interval') {
      base = SCORE_VALUES.interval;
    } else if (task.difficulty >= 3) {
      base = SCORE_VALUES.complex;
    }
  }
  const attemptBonus = firstAttempt ? SCORE_VALUES.firstAttemptBonus : 0;
  const helpBonus = !usedHelp ? SCORE_VALUES.noHelpBonus : 0;
  return {
    base,
    attemptBonus,
    helpBonus,
    total: base + attemptBonus + helpBonus
  };
}

export function calculateStars(percent) {
  const p = Number(percent);
  if (p >= 90) return 3;
  if (p >= 70) return 2;
  if (p >= 50) return 1;
  return 0;
}

/**
 * Avtomatik qiyinlik darajasi (TZ §6.3)
 */
export function getNextDifficultyTier(percent) {
  if (percent >= 90) return { level: 3, label: 'Murakkab' };
  if (percent >= 70) return { level: 2, label: 'O‘rta' };
  if (percent >= 50) return { level: 1, label: 'Oson va o‘rta' };
  return { level: 1, label: 'Tushuntirish va qayta mashq' };
}
