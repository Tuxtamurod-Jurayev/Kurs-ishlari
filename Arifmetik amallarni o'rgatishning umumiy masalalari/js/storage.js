(function (global) {
  'use strict';

  const STORAGE_KEY = 'matematika_olami_v1';

  const DEFAULT_STATE = {
    profile: {
      name: 'Yosh Matematik',
      avatar: '🦊',
      frame: 'default'
    },
    score: 0,
    stars: 0,
    level: 1,
    highScore: 0,
    lastLocation: {
      regionId: 'add',
      stageIndex: 0
    },
    unlockedRegions: ['add'],
    completedStages: {}, // key: `${regionId}_${stageIndex}` -> { stars, bestAccuracy }
    stats: {
      totalTasks: 0,
      correctTasks: 0,
      wrongTasks: 0,
      totalTimeMs: 0,
      byOp: {
        add: { total: 0, correct: 0 },
        sub: { total: 0, correct: 0 },
        mul: { total: 0, correct: 0 },
        div: { total: 0, correct: 0 },
        props: { total: 0, correct: 0 },
        inv: { total: 0, correct: 0 },
        word: { total: 0, correct: 0 },
        mixed: { total: 0, correct: 0 }
      },
      mistakeHistory: [] // recent mistake types for adaptive difficulty
    },
    settings: {
      sound: true,
      animations: true
    }
  };

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function mergeDefaults(saved, defaults) {
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) {
      return deepClone(defaults);
    }
    const result = deepClone(defaults);
    for (const key of Object.keys(defaults)) {
      if (Object.prototype.hasOwnProperty.call(saved, key)) {
        if (
          defaults[key] &&
          typeof defaults[key] === 'object' &&
          !Array.isArray(defaults[key])
        ) {
          result[key] = mergeDefaults(saved[key], defaults[key]);
        } else if (typeof saved[key] === typeof defaults[key]) {
          result[key] = saved[key];
        }
      }
    }
    if (Array.isArray(saved.unlockedRegions) && saved.unlockedRegions.length > 0) {
      result.unlockedRegions = saved.unlockedRegions;
    }
    if (saved.completedStages && typeof saved.completedStages === 'object') {
      result.completedStages = saved.completedStages;
    }
    if (saved.stats && Array.isArray(saved.stats.mistakeHistory)) {
      result.stats.mistakeHistory = saved.stats.mistakeHistory.slice(-20);
    }
    return result;
  }

  function load() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return deepClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return mergeDefaults(parsed, DEFAULT_STATE);
    } catch (err) {
      console.warn('LocalStorage ma’lumotlari buzilgan, standart holat tiklandi:', err);
      return deepClone(DEFAULT_STATE);
    }
  }

  function save(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn('LocalStorage saqlashda xatolik:', err);
      return false;
    }
  }

  function reset() {
    const fresh = deepClone(DEFAULT_STATE);
    save(fresh);
    return fresh;
  }

  global.StorageManager = {
    load,
    save,
    reset,
    DEFAULT_STATE
  };
})(window);
