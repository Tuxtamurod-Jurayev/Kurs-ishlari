// LocalStorage persistence for student progress, settings, and teacher analytics
(function (global) {
  const STORAGE_KEY = 'tenglamalar_olami_html_v1';

  const DEFAULT_SETTINGS = {
    soundEnabled: true,
    animationsEnabled: true,
    taskCountPerSession: 10,
  };

  function createEmptyStudent(id, name, grade) {
    return {
      id: id,
      name: name,
      grade: grade || '2-sinf',
      totalScore: 0,
      correctCount: 0,
      wrongCount: 0,
      bestScore: 0,
      unlockedLevel: 1,
      completedLevels: {},
      mistakes: {},
    };
  }

  function getInitialState() {
    const mainStudent = createEmptyStudent('student-1', 'O‘quvchi', '2-sinf');

    const sample2 = Object.assign(createEmptyStudent('student-2', 'Madina Karimova', '2-sinf'), {
      totalScore: 420,
      correctCount: 34,
      wrongCount: 4,
      bestScore: 170,
      unlockedLevel: 4,
      completedLevels: {
        1: { stars: 3, bestAccuracy: 100, bestScore: 170 },
        2: { stars: 2, bestAccuracy: 90, bestScore: 140 },
        3: { stars: 2, bestAccuracy: 80, bestScore: 130 },
      },
      mistakes: {
        'x × 4 = 28': { equation: 'x × 4 = 28', category: 'Ko‘paytirish', count: 2 },
        'x ÷ 3 = 6': { equation: 'x ÷ 3 = 6', category: 'Bo‘lish', count: 2 },
      },
    });

    const sample3 = Object.assign(createEmptyStudent('student-3', 'Jasur Alimov', '3-sinf'), {
      totalScore: 680,
      correctCount: 52,
      wrongCount: 6,
      bestScore: 190,
      unlockedLevel: 6,
      completedLevels: {
        1: { stars: 3, bestAccuracy: 100, bestScore: 170 },
        2: { stars: 3, bestAccuracy: 100, bestScore: 170 },
        3: { stars: 2, bestAccuracy: 90, bestScore: 150 },
        4: { stars: 2, bestAccuracy: 80, bestScore: 130 },
        5: { stars: 1, bestAccuracy: 70, bestScore: 120 },
      },
      mistakes: {
        '25 − x × 2 = 9': { equation: '25 − x × 2 = 9', category: 'Murakkab', count: 3 },
        'x ÷ 2 + 6 = 11': { equation: 'x ÷ 2 + 6 = 11', category: 'Ikki amalli', count: 2 },
      },
    });

    return {
      settings: Object.assign({}, DEFAULT_SETTINGS),
      activeStudentId: 'student-1',
      students: [mainStudent, sample2, sample3],
    };
  }

  function loadAppState() {
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return getInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.students) || parsed.students.length === 0) {
        return getInitialState();
      }
      return {
        settings: Object.assign({}, DEFAULT_SETTINGS, parsed.settings || {}),
        activeStudentId: parsed.activeStudentId || parsed.students[0].id,
        students: parsed.students,
      };
    } catch (e) {
      return getInitialState();
    }
  }

  function saveAppState(state) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function resetAppState() {
    const initial = getInitialState();
    saveAppState(initial);
    return initial;
  }

  function addNewStudent(state, name, grade) {
    const cleanName = String(name || '').trim();
    if (!cleanName) return state;
    const id = 'student-' + Date.now();
    const newStudent = createEmptyStudent(id, cleanName, grade || '2-sinf');
    const next = {
      settings: state.settings,
      activeStudentId: id,
      students: [newStudent].concat(state.students),
    };
    saveAppState(next);
    return next;
  }

  function getActiveStudent(state) {
    return (
      state.students.find(function (s) {
        return s.id === state.activeStudentId;
      }) || state.students[0]
    );
  }

  function getTotalStars(student) {
    if (!student || !student.completedLevels) return 0;
    return Object.values(student.completedLevels).reduce(function (sum, lvl) {
      return sum + (lvl.stars || 0);
    }, 0);
  }

  function getOverallAccuracy(student) {
    if (!student) return 0;
    const total = (student.correctCount || 0) + (student.wrongCount || 0);
    if (total === 0) return 0;
    return Math.round((student.correctCount / total) * 100);
  }

  global.GameStorage = {
    loadAppState: loadAppState,
    saveAppState: saveAppState,
    resetAppState: resetAppState,
    addNewStudent: addNewStudent,
    getActiveStudent: getActiveStudent,
    getTotalStars: getTotalStars,
    getOverallAccuracy: getOverallAccuracy,
  };
})(window);
