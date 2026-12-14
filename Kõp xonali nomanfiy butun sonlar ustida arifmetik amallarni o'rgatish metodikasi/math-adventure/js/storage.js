(function (global) {
  const STORAGE_KEY = 'sonlar_olami_state_v1';

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function createDefaultDailyTasks() {
    return {
      date: todayKey(),
      tasks: [
        { id: 'daily_add', label: '5 ta qo‘shish misolini yeching', target: 5, progress: 0, op: 'add', rewardStars: 1, claimed: false },
        { id: 'daily_sub', label: '5 ta ayirish misolini yeching', target: 5, progress: 0, op: 'sub', rewardStars: 1, claimed: false },
        { id: 'daily_word', label: '2 ta amaliy masala yeching', target: 2, progress: 0, op: 'word', rewardStars: 2, claimed: false }
      ]
    };
  }

  function getDefaultState() {
    return {
      studentName: 'Yosh Sayohatchi',
      avatar: '🦊',
      frame: 'frame-basic',
      totalScore: 0,
      stars: 0,
      level: 1,
      unlockedRegions: ['addition'],
      completedStages: {
        addition: {},
        subtraction: {},
        multiplication: {},
        division: {}
      },
      placeValueCompleted: 0,
      mistakes: [],
      stats: {
        totalSolved: 0,
        correctCount: 0,
        wrongCount: 0,
        totalTimeMs: 0,
        bestStreak: 0,
        currentStreak: 0,
        bestSpeedScore: 0,
        byOperation: {
          placeValue: { total: 0, correct: 0 },
          add: { total: 0, correct: 0 },
          sub: { total: 0, correct: 0 },
          mul: { total: 0, correct: 0 },
          div: { total: 0, correct: 0 },
          word: { total: 0, correct: 0 }
        }
      },
      dailyTasks: createDefaultDailyTasks(),
      settings: {
        soundEnabled: true,
        animationsEnabled: true
      },
      lastPlayed: {
        regionId: 'addition',
        stageNum: 1
      }
    };
  }

  function sanitizeState(raw) {
    const def = getDefaultState();
    if (!raw || typeof raw !== 'object') return def;

    const state = {
      ...def,
      ...raw,
      completedStages: { ...def.completedStages, ...(raw.completedStages || {}) },
      stats: {
        ...def.stats,
        ...(raw.stats || {}),
        byOperation: { ...def.stats.byOperation, ...((raw.stats && raw.stats.byOperation) || {}) }
      },
      settings: { ...def.settings, ...(raw.settings || {}) },
      lastPlayed: { ...def.lastPlayed, ...(raw.lastPlayed || {}) }
    };

    if (!Array.isArray(state.unlockedRegions) || state.unlockedRegions.length === 0) {
      state.unlockedRegions = ['addition'];
    }
    if (!Array.isArray(state.mistakes)) {
      state.mistakes = [];
    }
    if (!state.dailyTasks || state.dailyTasks.date !== todayKey() || !Array.isArray(state.dailyTasks.tasks)) {
      state.dailyTasks = createDefaultDailyTasks();
    }

    state.totalScore = Math.max(0, Number(state.totalScore) || 0);
    state.stars = Math.max(0, Number(state.stars) || 0);
    state.level = Math.max(1, Math.floor(state.totalScore / 150) + 1);
    return state;
  }

  function loadState() {
    try {
      const text = localStorage.getItem(STORAGE_KEY);
      if (!text) return getDefaultState();
      return sanitizeState(JSON.parse(text));
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState(state) {
    try {
      state.level = Math.max(1, Math.floor((state.totalScore || 0) / 150) + 1);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Storage full or unavailable
    }
  }

  function resetState() {
    const fresh = getDefaultState();
    saveState(fresh);
    return fresh;
  }

  global.MathApp = global.MathApp || {};
  global.MathApp.Storage = {
    loadState,
    saveState,
    resetState,
    getDefaultState
  };
})(window);
