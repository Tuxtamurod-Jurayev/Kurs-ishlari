/**
 * scoring.js — Ball, bonus va mukofotlar tizimi
 */
window.ScoringSystem = (function () {
  const POINTS = {
    FIRST_TRY: 10,
    SECOND_TRY: 5,
    STAGE_COMPLETE: 50,
    STREAK_FIVE: 20,
    PERFECT_STAGE: 30
  };

  const ACHIEVEMENTS = [
    {
      id: 'mass_master',
      title: 'Massa bilimdoni',
      desc: '1-bosqich (Massa oroli) ni muvaffaqiyatli yakunlang',
      icon: 'fa-weight-hanging',
      stageId: 1
    },
    {
      id: 'capacity_master',
      title: 'Suv laboratoriyasi ustasi',
      desc: '2-bosqich (Sig‘im ko‘li) ni muvaffaqiyatli yakunlang',
      icon: 'fa-glass-water',
      stageId: 2
    },
    {
      id: 'length_master',
      title: 'Uzunlik eksperti',
      desc: '3-bosqich (Uzunlik shahri) ni muvaffaqiyatli yakunlang',
      icon: 'fa-ruler',
      stageId: 3
    },
    {
      id: 'distance_master',
      title: 'Sayohatchi',
      desc: '4-bosqich (Masofa yo‘li) ni muvaffaqiyatli yakunlang',
      icon: 'fa-route',
      stageId: 4
    },
    {
      id: 'time_master',
      title: 'Vaqt nazoratchisi',
      desc: '5-bosqich (Vaqt minorasi) ni muvaffaqiyatli yakunlang',
      icon: 'fa-clock',
      stageId: 5
    },
    {
      id: 'area_master',
      title: 'Geometriya ustasi',
      desc: '6-bosqich (Yuza bog‘i) ni muvaffaqiyatli yakunlang',
      icon: 'fa-shapes',
      stageId: 6
    },
    {
      id: 'champion',
      title: 'Miqdorlar chempioni',
      desc: '8-bosqich (Yakuniy sinov) ni muvaffaqiyatli yakunlang',
      icon: 'fa-crown',
      stageId: 8
    }
  ];

  function calculateStars(accuracyPct) {
    if (accuracyPct >= 90) return 3;
    if (accuracyPct >= 75) return 2;
    if (accuracyPct >= 70) return 1;
    return 0;
  }

  function getAchievementForStage(stageId) {
    return ACHIEVEMENTS.find(a => a.stageId === stageId) || null;
  }

  return {
    POINTS,
    ACHIEVEMENTS,
    calculateStars,
    getAchievementForStage
  };
})();
