window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Scoring = {
  calculateQuestionScore(attempts, usedHint = false, autoRevealed = false) {
    if (autoRevealed) return 0;
    let base = 5;
    if (attempts <= 1) base = 10;
    else if (attempts === 2) base = 7;
    if (usedHint) {
      base = Math.max(2, base - 2);
    }
    return base;
  },

  calculateStars(percentage) {
    if (percentage >= 90) return 3;
    if (percentage >= 70) return 2;
    if (percentage >= 50) return 1;
    return 0;
  },

  getStarLabel(stars) {
    if (stars === 3) return 'A’lo natija! (3 yulduz)';
    if (stars === 2) return 'Yaxshi natija! (2 yulduz)';
    if (stars === 1) return 'Qoniqarli natija! (1 yulduz)';
    return 'Qayta mashq qilish tavsiya etiladi';
  }
};
