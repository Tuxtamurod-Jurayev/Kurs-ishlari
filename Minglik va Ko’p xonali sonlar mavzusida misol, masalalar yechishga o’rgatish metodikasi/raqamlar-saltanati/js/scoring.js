/**
 * scoring.js — Ball, ketma-ketlik bonusi va yulduzcha hisoblash tizimi.
 */
(function (RS) {
  'use strict';

  function calculateStars(percent) {
    if (percent >= 95) return 3;
    if (percent >= 80) return 2;
    if (percent >= 70) return 1;
    return 0;
  }

  function createSessionTracker(totalQuestions) {
    return {
      totalQuestions,
      firstTryCorrect: 0,
      secondTryCorrect: 0,
      wrongCount: 0,
      streak: 0,
      maxStreak: 0,
      streakBonuses: 0,
      sessionScore: 0
    };
  }

  function recordCorrect(tracker, attemptNumber) {
    let points = 0;
    let bonusMsg = '';

    if (attemptNumber === 1) {
      points += 10;
      tracker.firstTryCorrect += 1;
      tracker.streak += 1;
      if (tracker.streak > tracker.maxStreak) {
        tracker.maxStreak = tracker.streak;
      }
      if (tracker.streak > 0 && tracker.streak % 5 === 0) {
        points += 20;
        tracker.streakBonuses += 1;
        bonusMsg = '5 ta ketma-ket to‘g‘ri javob! +20 bonus ball!';
      }
    } else {
      points += 5;
      tracker.secondTryCorrect += 1;
      tracker.streak = 0;
    }

    tracker.sessionScore += points;
    return { points, bonusMsg };
  }

  function recordWrong(tracker) {
    tracker.wrongCount += 1;
    tracker.streak = 0;
  }

  function finalizeSession(tracker, minPassPercent = 70) {
    const solvedCorrect = tracker.firstTryCorrect + tracker.secondTryCorrect;
    const percent = tracker.totalQuestions > 0
      ? Math.round((solvedCorrect / tracker.totalQuestions) * 100)
      : 0;
    const stars = calculateStars(percent);
    const passed = percent >= minPassPercent;

    let completionBonus = 0;
    let errorFreeBonus = 0;

    if (passed) {
      completionBonus = 50;
      if (tracker.wrongCount === 0 && tracker.secondTryCorrect === 0) {
        errorFreeBonus = 30;
      }
    }

    const totalEarned = tracker.sessionScore + completionBonus + errorFreeBonus;

    return {
      totalQuestions: tracker.totalQuestions,
      solvedCorrect,
      firstTryCorrect: tracker.firstTryCorrect,
      secondTryCorrect: tracker.secondTryCorrect,
      wrongCount: tracker.wrongCount,
      percent,
      stars,
      passed,
      completionBonus,
      errorFreeBonus,
      totalEarned
    };
  }

  RS.Scoring = {
    calculateStars,
    createSessionTracker,
    recordCorrect,
    recordWrong,
    finalizeSession
  };
})(window.RS = window.RS || {});
