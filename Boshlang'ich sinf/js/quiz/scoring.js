(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function calculateScore({ isCorrect, attempts = 1, maxScore = 10 }) {
    if (!isCorrect) return 0;
    if (attempts <= 1) return maxScore;
    if (attempts === 2) return Math.round(maxScore * 0.5);
    return Math.round(maxScore * 0.25);
  }

  async function recordResult({ studentId, classId, lessonId = null, methodId, methodName, topic, score, maxScore, timeSpentSec = 0 }) {
    await IM.state.updateDB((db) => {
      db.results.unshift({
        id: IM.helpers.uid('res'),
        studentId,
        classId,
        lessonId,
        methodId,
        methodName,
        topic: topic || 'Matematika',
        score,
        maxScore,
        timeSpentSec,
        createdAt: new Date().toISOString().slice(0, 10),
        isDemo: false
      });

      if (studentId) {
        const student = db.students.find((s) => s.id === studentId);
        if (student) {
          student.totalScore = (student.totalScore || 0) + score;
          const pct = IM.calculations.calculatePercentage(score, maxScore);
          const earnedStars = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
          student.stars = (student.stars || 0) + earnedStars;
          student.streak = pct >= 60 ? (student.streak || 0) + 1 : 0;
          if (lessonId) student.completedLessons = (student.completedLessons || 0) + 1;
        }
      }
    });
  }

  IM.scoring = { calculateScore, recordResult };
})(window);
