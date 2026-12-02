/**
 * storage.js — LocalStorage orqali o‘quvchi natijalari va sozlamalarini saqlash.
 * Buzilgan JSON ma’lumotlarda xatolik bermasdan standart qiymatlarga qaytadi.
 */
(function (RS) {
  'use strict';

  const STORAGE_KEY = 'raqamlar_saltanati_v1';

  const DEFAULT_STATE = {
    studentName: 'Yosh Matematik',
    grade: '3-sinf',
    currentLevel: 1,
    unlockedLevels: [1],
    totalScore: 0,
    levelStars: {},       // { "1": 3, "2": 2 }
    levelBestPercent: {}, // { "1": 95 }
    totalCorrect: 0,
    totalWrong: 0,
    lastResult: null,
    settings: {
      soundEnabled: true,
      animationsEnabled: true
    }
  };

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function load() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return cloneDefaults();

      const defaults = cloneDefaults();
      return {
        studentName: typeof parsed.studentName === 'string' && parsed.studentName.trim()
          ? parsed.studentName.trim().slice(0, 32)
          : defaults.studentName,
        grade: ['2-sinf', '3-sinf', '4-sinf'].includes(parsed.grade) ? parsed.grade : defaults.grade,
        currentLevel: Number.isInteger(parsed.currentLevel) && parsed.currentLevel >= 1 && parsed.currentLevel <= 7
          ? parsed.currentLevel
          : 1,
        unlockedLevels: Array.isArray(parsed.unlockedLevels) && parsed.unlockedLevels.length
          ? Array.from(new Set([1, ...parsed.unlockedLevels.filter((n) => Number.isInteger(n) && n >= 1 && n <= 7)]))
          : [1],
        totalScore: Number.isFinite(parsed.totalScore) && parsed.totalScore >= 0 ? Math.floor(parsed.totalScore) : 0,
        levelStars: parsed.levelStars && typeof parsed.levelStars === 'object' ? parsed.levelStars : {},
        levelBestPercent: parsed.levelBestPercent && typeof parsed.levelBestPercent === 'object' ? parsed.levelBestPercent : {},
        totalCorrect: Number.isFinite(parsed.totalCorrect) && parsed.totalCorrect >= 0 ? Math.floor(parsed.totalCorrect) : 0,
        totalWrong: Number.isFinite(parsed.totalWrong) && parsed.totalWrong >= 0 ? Math.floor(parsed.totalWrong) : 0,
        lastResult: parsed.lastResult && typeof parsed.lastResult === 'object' ? parsed.lastResult : null,
        settings: {
          soundEnabled: parsed.settings && typeof parsed.settings.soundEnabled === 'boolean'
            ? parsed.settings.soundEnabled
            : true,
          animationsEnabled: parsed.settings && typeof parsed.settings.animationsEnabled === 'boolean'
            ? parsed.settings.animationsEnabled
            : true
        }
      };
    } catch (err) {
      console.warn('LocalStorage ma’lumoti tiklandi:', err);
      return cloneDefaults();
    }
  }

  function save(state) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.warn('LocalStorage ga saqlab bo‘lmadi:', err);
      return false;
    }
  }

  function reset() {
    const fresh = cloneDefaults();
    save(fresh);
    return fresh;
  }

  function getTotalStars(state) {
    return Object.values(state.levelStars || {}).reduce((sum, s) => sum + (Number(s) || 0), 0);
  }

  RS.Storage = { load, save, reset, getTotalStars };
})(window.RS = window.RS || {});
