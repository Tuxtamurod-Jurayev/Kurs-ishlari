(function (global) {
  'use strict';

  const REGIONS = [
    {
      id: 'add',
      name: 'Qo‘shish bog‘i',
      desc: 'Miqdorlarni birlashtirish, sonlar chizig‘i va ustun shaklida qo‘shish.',
      emoji: '🌳',
      color: '#22C55E',
      bg: '#DCFCE7',
      stagesCount: 6
    },
    {
      id: 'sub',
      name: 'Ayirish vodiysi',
      desc: 'Miqdorlarni kamaytirish, farqni topish va qarz olish usuli.',
      emoji: '⛰️',
      color: '#EF476F',
      bg: '#FFE4E9',
      stagesCount: 6
    },
    {
      id: 'mul',
      name: 'Ko‘paytirish fabrikasi',
      desc: 'Teng qo‘shiluvchilar, jadval va geometrik joylashuv.',
      emoji: '🏭',
      color: '#F59E0B',
      bg: '#FEF3C7',
      stagesCount: 6
    },
    {
      id: 'div',
      name: 'Bo‘lish g‘ori',
      desc: 'Teng taqsimlash, guruhlash va qoldiqli bo‘lish.',
      emoji: '💎',
      color: '#4361EE',
      bg: '#E0E7FF',
      stagesCount: 6
    },
    {
      id: 'props',
      name: 'Amallar xossalari laboratoriyasi',
      desc: 'O‘rin almashtirish, guruhlash, taqsimot, 0 va 1 qoidalari.',
      emoji: '🧪',
      color: '#7950D8',
      bg: '#F3E8FF',
      stagesCount: 6
    },
    {
      id: 'inv',
      name: 'Teskari amallar maydoni',
      desc: 'Qo‘shish-ayirish va ko‘paytirish-bo‘lish bog‘lanishi.',
      emoji: '🔄',
      color: '#0EA5E9',
      bg: '#E0F2FE',
      stagesCount: 6
    },
    {
      id: 'word',
      name: 'Matematik masalalar shahri',
      desc: 'Xarid, vaqt, masofa va kundalik hayotiy masalalar.',
      emoji: '🏙️',
      color: '#EC4899',
      bg: '#FCE7F3',
      stagesCount: 6
    },
    {
      id: 'mixed',
      name: 'Aralash amallar sinov maydoni',
      desc: 'Barcha amallarni birlashtiruvchi yakuniy sinovlar.',
      emoji: '🏆',
      color: '#D97706',
      bg: '#FEF3C7',
      stagesCount: 6
    }
  ];

  const AVATARS = [
    { id: '🦊', name: 'Tulki', minStars: 0 },
    { id: '🦉', name: 'Boyo‘g‘li', minStars: 0 },
    { id: '🦁', name: 'Sher', minStars: 5 },
    { id: '🐼', name: 'Panda', minStars: 12 },
    { id: '🦄', name: 'Yakkashox', minStars: 25 },
    { id: '🚀', name: 'Kosmonavt', minStars: 40 }
  ];

  const FRAMES = [
    { id: 'default', name: 'Moviy', minStars: 0 },
    { id: 'green', name: 'Yashil', minStars: 6 },
    { id: 'purple', name: 'Binafsha', minStars: 15 },
    { id: 'gold', name: 'Oltin', minStars: 30 }
  ];

  const TITLES = [
    { name: 'Boshlovchi', minScore: 0 },
    { name: 'Yosh Hisobchi', minScore: 100 },
    { name: 'Amallar Ustasi', minScore: 300 },
    { name: 'Matematika Bilimdoni', minScore: 700 },
    { name: 'Professor', minScore: 1500 }
  ];

  function getTitleForScore(score) {
    let title = TITLES[0].name;
    for (const t of TITLES) {
      if (score >= t.minScore) title = t.name;
    }
    return title;
  }

  function getStageKey(regionId, stageIndex) {
    return `${regionId}_${stageIndex}`;
  }

  function isStageUnlocked(state, regionId, stageIndex) {
    if (!state.unlockedRegions.includes(regionId)) return false;
    if (stageIndex === 0) return true;
    return Boolean(state.completedStages[getStageKey(regionId, stageIndex - 1)]);
  }

  function getRegionStars(state, regionId) {
    const region = REGIONS.find((r) => r.id === regionId);
    if (!region) return 0;
    let total = 0;
    for (let i = 0; i < region.stagesCount; i++) {
      const rec = state.completedStages[getStageKey(regionId, i)];
      if (rec) total += rec.stars || 0;
    }
    return total;
  }

  function getRegionCompletedCount(state, regionId) {
    const region = REGIONS.find((r) => r.id === regionId);
    if (!region) return 0;
    let count = 0;
    for (let i = 0; i < region.stagesCount; i++) {
      if (state.completedStages[getStageKey(regionId, i)]) count++;
    }
    return count;
  }

  function recordTaskResult(state, opCategory, isCorrect, elapsedMs) {
    state.stats.totalTasks += 1;
    if (isCorrect) {
      state.stats.correctTasks += 1;
    } else {
      state.stats.wrongTasks += 1;
      state.stats.mistakeHistory.push(opCategory);
      if (state.stats.mistakeHistory.length > 20) {
        state.stats.mistakeHistory.shift();
      }
    }
    state.stats.totalTimeMs += Math.max(0, elapsedMs || 0);

    const bucket = state.stats.byOp[opCategory] || state.stats.byOp.mixed;
    bucket.total += 1;
    if (isCorrect) bucket.correct += 1;
  }

  function completeStage(state, regionId, stageIndex, accuracyPct) {
    const key = getStageKey(regionId, stageIndex);
    let earnedStars = 1;
    if (accuracyPct >= 100) earnedStars = 3;
    else if (accuracyPct >= 90) earnedStars = 2;

    const prev = state.completedStages[key];
    if (!prev) {
      state.completedStages[key] = { stars: earnedStars, bestAccuracy: accuracyPct };
      state.stars += earnedStars;
    } else {
      if (earnedStars > prev.stars) {
        state.stars += earnedStars - prev.stars;
        prev.stars = earnedStars;
      }
      if (accuracyPct > prev.bestAccuracy) {
        prev.bestAccuracy = accuracyPct;
      }
    }

    // Unlock next region when stage 2 (index 1) or higher is completed in current region
    const regionIdx = REGIONS.findIndex((r) => r.id === regionId);
    if (regionIdx >= 0 && regionIdx + 1 < REGIONS.length && stageIndex >= 1) {
      const nextRegionId = REGIONS[regionIdx + 1].id;
      if (!state.unlockedRegions.includes(nextRegionId)) {
        state.unlockedRegions.push(nextRegionId);
      }
    }

    // Update player level based on total stars
    state.level = Math.max(1, 1 + Math.floor(state.stars / 4));
    state.lastLocation = { regionId, stageIndex };

    return earnedStars;
  }

  function hasRepeatedMistakes(state, opCategory) {
    const recent = state.stats.mistakeHistory.slice(-5);
    return recent.filter((x) => x === opCategory).length >= 3;
  }

  global.ProgressManager = {
    REGIONS,
    AVATARS,
    FRAMES,
    TITLES,
    getTitleForScore,
    getStageKey,
    isStageUnlocked,
    getRegionStars,
    getRegionCompletedCount,
    recordTaskResult,
    completeStage,
    hasRepeatedMistakes
  };
})(window);
