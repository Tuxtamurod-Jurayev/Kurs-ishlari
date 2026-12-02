/**
 * storage.js — LocalStorage ma'lumotlarni saqlash tizimi
 */
window.StorageService = (function () {
  const STORAGE_KEY = 'miqdorlar_olami_v1';

  const DEFAULT_MODULE_STATS = () => ({
    mass: { correct: 0, wrong: 0 },
    capacity: { correct: 0, wrong: 0 },
    length: { correct: 0, wrong: 0 },
    distance: { correct: 0, wrong: 0 },
    time: { correct: 0, wrong: 0 },
    area: { correct: 0, wrong: 0 }
  });

  const DEFAULT_STATE = () => ({
    student: {
      name: 'Bilimdon',
      className: '3-sinf',
      avatar: 'fa-user-astronaut'
    },
    score: 0,
    unlockedStage: 1,
    completedStages: {}, // { stageId: { bestPct, stars, attempts } }
    correctCount: 0,
    wrongCount: 0,
    moduleStats: DEFAULT_MODULE_STATS(),
    mistakeTopics: {}, // { topicLabel: count }
    achievements: [],
    settings: {
      sound: true,
      music: false,
      reduceMotion: false,
      taskLimit: 20,
      unlockAll: false
    },
    lastGameState: null,
    studentsRoster: []
  });

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const initial = DEFAULT_STATE();
        syncCurrentToRoster(initial);
        save(initial);
        return initial;
      }
      const parsed = JSON.parse(raw);
      const base = DEFAULT_STATE();
      return {
        ...base,
        ...parsed,
        student: { ...base.student, ...(parsed.student || {}) },
        settings: { ...base.settings, ...(parsed.settings || {}) },
        moduleStats: { ...base.moduleStats, ...(parsed.moduleStats || {}) },
        completedStages: parsed.completedStages || {},
        mistakeTopics: parsed.mistakeTopics || {},
        achievements: Array.isArray(parsed.achievements) ? parsed.achievements : [],
        studentsRoster: Array.isArray(parsed.studentsRoster) ? parsed.studentsRoster : []
      };
    } catch (e) {
      console.warn('LocalStorage o‘qishda xatolik:', e);
      return DEFAULT_STATE();
    }
  }

  function syncCurrentToRoster(state) {
    const key = `${state.student.name.trim().toLowerCase()}__${state.student.className.trim().toLowerCase()}`;
    const completedCount = Object.keys(state.completedStages).length;
    const entry = {
      key,
      name: state.student.name,
      className: state.student.className,
      score: state.score,
      completedStages: completedCount,
      correctCount: state.correctCount,
      wrongCount: state.wrongCount,
      updatedAt: new Date().toISOString()
    };
    const idx = state.studentsRoster.findIndex(s => s.key === key);
    if (idx >= 0) {
      state.studentsRoster[idx] = entry;
    } else {
      state.studentsRoster.push(entry);
    }
  }

  function save(state) {
    try {
      syncCurrentToRoster(state);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('LocalStorage saqlashda xatolik:', e);
    }
  }

  function resetCurrentStudent(state) {
    const fresh = DEFAULT_STATE();
    fresh.student = { ...state.student };
    fresh.settings = { ...state.settings };
    fresh.studentsRoster = state.studentsRoster.filter(
      s => s.name !== state.student.name || s.className !== state.student.className
    );
    save(fresh);
    return fresh;
  }

  return { load, save, resetCurrentStudent };
})();
