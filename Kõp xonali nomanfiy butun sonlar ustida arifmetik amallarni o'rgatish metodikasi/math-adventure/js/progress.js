(function (global) {
  const REGIONS = [
    {
      id: 'addition',
      name: 'Qo‘shish shahri',
      icon: '🏙️',
      color: '#4361EE',
      description: 'Ko‘p xonali sonlarni ustun shaklida va xona birliklari bo‘yicha qo‘shish',
      operation: 'add',
      stages: [
        { num: 1, topic: 'Xona birliklari bo‘yicha qo‘shish', difficulty: 1, interactive: true },
        { num: 2, topic: 'Ustun shaklida qo‘shish (2 xonali)', difficulty: 1, interactive: true },
        { num: 3, topic: 'O‘nlikdan o‘tib qo‘shish', difficulty: 2, interactive: true, requireCarry: true },
        { num: 4, topic: 'Yuzlikdan o‘tib qo‘shish', difficulty: 2, interactive: true, requireCarry: true },
        { num: 5, topic: 'Minglikdan o‘tib qo‘shish', difficulty: 3, interactive: true, requireCarry: true },
        { num: 6, topic: 'Uchta sonni qo‘shish', difficulty: 3, interactive: true, threeOperands: true },
        { num: 7, topic: 'Qo‘shishning xossalari', difficulty: 3, interactive: false },
        { num: 8, topic: 'Natijani ayirish bilan tekshirish', difficulty: 4, interactive: true, checkByInverse: true },
        { num: 9, topic: '5 xonali sonlarni qo‘shish', difficulty: 4, interactive: true, requireCarry: true },
        { num: 10, topic: 'Shahar chempioni sinovi', difficulty: 5, interactive: true, requireCarry: true }
      ]
    },
    {
      id: 'subtraction',
      name: 'Ayirish tog‘lari',
      icon: '⛰️',
      color: '#22C55E',
      description: 'Ko‘p xonali sonlarni qarz olib va nol qatnashgan holda ayirish',
      operation: 'sub',
      stages: [
        { num: 1, topic: 'Xona birliklari bo‘yicha ayirish', difficulty: 1, interactive: true },
        { num: 2, topic: 'Ustun shaklida ayirish', difficulty: 1, interactive: true },
        { num: 3, topic: 'O‘nlikdan qarz olib ayirish', difficulty: 2, interactive: true, requireBorrow: true },
        { num: 4, topic: 'Yuzlikdan qarz olib ayirish', difficulty: 2, interactive: true, requireBorrow: true },
        { num: 5, topic: 'Bir nechta xonadan qarz olish', difficulty: 3, interactive: true, requireBorrow: true },
        { num: 6, topic: 'Nol qatnashgan sonlarni ayirish', difficulty: 3, interactive: true, allowZeroBorrow: true },
        { num: 7, topic: 'Natijani qo‘shish bilan tekshirish', difficulty: 3, interactive: true, checkByInverse: true },
        { num: 8, topic: 'Ayirishga oid amaliy masalalar', difficulty: 3, operation: 'word', preferredOp: 'sub' },
        { num: 9, topic: '5 xonali sonlarni ayirish', difficulty: 4, interactive: true, requireBorrow: true },
        { num: 10, topic: 'Tog‘ cho‘qqisi sinovi', difficulty: 5, interactive: true, allowZeroBorrow: true }
      ]
    },
    {
      id: 'multiplication',
      name: 'Ko‘paytirish fabrikasi',
      icon: '🏭',
      color: '#F59E0B',
      description: 'Bir, ikki va uch xonali sonlarga ko‘paytirish algoritmlari',
      operation: 'mul',
      stages: [
        { num: 1, topic: 'Bir xonali songa ko‘paytirish', difficulty: 1, interactive: true, multiplierDigits: 1 },
        { num: 2, topic: '3 xonali sonni 1 xonali songa', difficulty: 2, interactive: true, multiplierDigits: 1 },
        { num: 3, topic: 'Ikki xonali songa ko‘paytirish', difficulty: 3, interactive: true, multiplierDigits: 2 },
        { num: 4, topic: 'Ko‘paytirishning o‘rin almashtirish xossasi', difficulty: 2, interactive: false },
        { num: 5, topic: 'Ko‘paytirishning taqsimot xossasi', difficulty: 3, interactive: true, multiplierDigits: 2 },
        { num: 6, topic: '4 xonali sonni 2 xonali songa', difficulty: 4, interactive: true, multiplierDigits: 2 },
        { num: 7, topic: 'Uch xonali songa ko‘paytirish', difficulty: 5, interactive: true, multiplierDigits: 3 },
        { num: 8, topic: 'Ko‘paytirishga oid masalalar', difficulty: 3, operation: 'word', preferredOp: 'mul' },
        { num: 9, topic: 'Murakkab ko‘paytirish', difficulty: 4, interactive: true, multiplierDigits: 2 },
        { num: 10, topic: 'Fabrika ustasi sinovi', difficulty: 5, interactive: true, multiplierDigits: 3 }
      ]
    },
    {
      id: 'division',
      name: 'Bo‘lish g‘ori',
      icon: '🕳️',
      color: '#7950D8',
      description: 'Bir va ikki xonali songa qoldiqsiz va qoldiqli bo‘lish',
      operation: 'div',
      stages: [
        { num: 1, topic: 'Bir xonali songa qoldiqsiz bo‘lish', difficulty: 1, interactive: true, divisorDigits: 1 },
        { num: 2, topic: '3 xonali sonni 1 xonali songa', difficulty: 2, interactive: true, divisorDigits: 1 },
        { num: 3, topic: 'Bir xonali songa qoldiqli bo‘lish', difficulty: 2, interactive: true, divisorDigits: 1, withRemainder: true },
        { num: 4, topic: 'Ikki xonali songa qoldiqsiz bo‘lish', difficulty: 3, interactive: true, divisorDigits: 2 },
        { num: 5, topic: 'Ikki xonali songa qoldiqli bo‘lish', difficulty: 3, interactive: true, divisorDigits: 2, withRemainder: true },
        { num: 6, topic: 'Bo‘linmani tekshirish', difficulty: 3, interactive: true, divisorDigits: 2 },
        { num: 7, topic: 'Bo‘lishga oid amaliy masalalar', difficulty: 3, operation: 'word', preferredOp: 'div' },
        { num: 8, topic: '4–5 xonali sonlarni bo‘lish', difficulty: 4, interactive: true, divisorDigits: 2 },
        { num: 9, topic: 'Katta sonlarda qoldiqli bo‘lish', difficulty: 4, interactive: true, divisorDigits: 2, withRemainder: true },
        { num: 10, topic: 'G‘or xazinasi sinovi', difficulty: 5, interactive: true, divisorDigits: 2, withRemainder: true }
      ]
    }
  ];

  const AVATARS = [
    { icon: '🦊', minStars: 0 },
    { icon: '🦁', minStars: 0 },
    { icon: '🐼', minStars: 3 },
    { icon: '🦉', minStars: 6 },
    { icon: '🚀', minStars: 12 },
    { icon: '👑', minStars: 25 }
  ];

  const FRAMES = [
    { id: 'frame-basic', label: 'Asosiy', minStars: 0 },
    { id: 'frame-emerald', label: 'Zumrad', minStars: 5 },
    { id: 'frame-purple', label: 'Binafsha', minStars: 12 },
    { id: 'frame-gold', label: 'Oltin', minStars: 20 }
  ];

  function getTitleByStars(stars) {
    if (stars >= 60) return 'Sonlar olami akademigi';
    if (stars >= 35) return 'Matematik sehrgar';
    if (stars >= 18) return 'Hisob-kitob ustasi';
    if (stars >= 6) return 'Chaqqon hisobchi';
    return 'Boshlang‘ich sayohatchi';
  }

  function getRegionById(id) {
    return REGIONS.find((r) => r.id === id) || REGIONS[0];
  }

  function isStageUnlocked(state, regionId, stageNum) {
    if (!state.unlockedRegions.includes(regionId)) return false;
    if (stageNum === 1) return true;
    const regionProgress = state.completedStages[regionId] || {};
    return Boolean(regionProgress[stageNum - 1] && regionProgress[stageNum - 1].completed);
  }

  function calculateStars(accuracyPct) {
    if (accuracyPct === 100) return 3;
    if (accuracyPct > 90) return 2;
    if (accuracyPct >= 50) return 1;
    return 0;
  }

  function completeStage(state, regionId, stageNum, accuracyPct, scoreEarned) {
    const earnedStars = calculateStars(accuracyPct);
    const regionMap = state.completedStages[regionId] || {};
    const prev = regionMap[stageNum] || { stars: 0, bestScore: 0, accuracy: 0, completed: false };

    const starDelta = Math.max(0, earnedStars - prev.stars);
    state.stars += starDelta;

    const isCompletedNow = earnedStars >= 1;
    regionMap[stageNum] = {
      stars: Math.max(prev.stars, earnedStars),
      bestScore: Math.max(prev.bestScore, scoreEarned),
      accuracy: Math.max(prev.accuracy, accuracyPct),
      completed: prev.completed || isCompletedNow
    };
    state.completedStages[regionId] = regionMap;

    const unlockedNew = [];
    const regionIdx = REGIONS.findIndex((r) => r.id === regionId);
    if (isCompletedNow && stageNum >= 3 && regionIdx >= 0 && regionIdx + 1 < REGIONS.length) {
      const nextRegion = REGIONS[regionIdx + 1];
      if (!state.unlockedRegions.includes(nextRegion.id)) {
        state.unlockedRegions.push(nextRegion.id);
        unlockedNew.push(`Yangi hudud ochildi: ${nextRegion.name}!`);
      }
    }

    state.lastPlayed = { regionId, stageNum: Math.min(10, isCompletedNow ? stageNum + 1 : stageNum) };
    global.MathApp.Storage.saveState(state);

    return { earnedStars, starDelta, unlockedNew };
  }

  function updateDailyTasks(state, opKey, isCorrect) {
    if (!isCorrect || !state.dailyTasks || !Array.isArray(state.dailyTasks.tasks)) return [];
    const newlyCompleted = [];
    state.dailyTasks.tasks.forEach((task) => {
      if (task.op === opKey && task.progress < task.target) {
        task.progress += 1;
        if (task.progress >= task.target && !task.claimed) {
          task.claimed = true;
          state.stars += task.rewardStars;
          newlyCompleted.push(task);
        }
      }
    });
    return newlyCompleted;
  }

  global.MathApp = global.MathApp || {};
  global.MathApp.Progress = {
    REGIONS,
    AVATARS,
    FRAMES,
    getTitleByStars,
    getRegionById,
    isStageUnlocked,
    calculateStars,
    completeStage,
    updateDailyTasks
  };
})(window);
