/**
 * Holat va saqlash tizimi (localStorage)
 * O‘quvchi profili, yulduzchalar, tangalar, nishonlar va sinf natijalari
 */
window.GameState = (function () {
  const STORAGE_KEY = 'vmt_platform_state_v1';
  const CLASSROOM_KEY = 'vmt_classroom_results_v1';

  const defaultState = {
    profile: {
      name: '',
      grade: '3',
      classCode: '',
      avatar: '🧑‍🚀',
      configured: false
    },
    stars: 0,
    coins: 0,
    moduleStars: {
      mod1: 0,
      mod2: 0,
      mod3: 0,
      mod4: 0,
      final: 0
    },
    completedSubgames: {},
    badges: [],
    stats: {
      correctCount: 0,
      retryCount: 0
    }
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        profile: { ...defaultState.profile, ...(parsed.profile || {}) },
        moduleStars: { ...defaultState.moduleStars, ...(parsed.moduleStars || {}) },
        stats: { ...defaultState.stats, ...(parsed.stats || {}) }
      };
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      syncToClassroom();
    } catch (_) {
      // Storage kvotasi xatosini e’tiborsiz qoldirish
    }
  }

  function syncToClassroom() {
    if (!state.profile.name) return;
    const list = getClassroomResults();
    const key = `${state.profile.name.toLowerCase()}_${state.profile.grade}`;
    const entry = {
      key,
      name: state.profile.name,
      avatar: state.profile.avatar,
      grade: state.profile.grade,
      classCode: state.profile.classCode || '—',
      stars: state.stars,
      coins: state.coins,
      badgesCount: state.badges.length,
      correctCount: state.stats.correctCount,
      retryCount: state.stats.retryCount,
      moduleStars: { ...state.moduleStars },
      updatedAt: new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })
    };
    const idx = list.findIndex((item) => item.key === key);
    if (idx >= 0) list[idx] = entry;
    else list.unshift(entry);
    try {
      localStorage.setItem(CLASSROOM_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function getClassroomResults() {
    try {
      const raw = localStorage.getItem(CLASSROOM_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function clearClassroomResults() {
    localStorage.removeItem(CLASSROOM_KEY);
    syncToClassroom();
  }

  function get() {
    return state;
  }

  function updateProfile(name, grade, classCode, avatar) {
    state.profile = {
      name: name.trim() || 'Sayohatchi',
      grade,
      classCode: classCode.trim(),
      avatar,
      configured: true
    };
    save();
  }

  function addReward(starsDelta, coinsDelta) {
    state.stars += starsDelta;
    state.coins += coinsDelta;
    state.stats.correctCount += 1;
    if (state.stars >= 20) {
      unlockBadge('star_collector');
    }
    save();
  }

  function recordRetry() {
    state.stats.retryCount += 1;
    save();
  }

  function completeSubgame(subgameId) {
    state.completedSubgames[subgameId] = true;
    save();
  }

  function setModuleStars(moduleId, count) {
    if (count > (state.moduleStars[moduleId] || 0)) {
      state.moduleStars[moduleId] = Math.min(3, count);
    }
    const badgeMap = {
      mod1: 'time_keeper',
      mod2: 'measure_master',
      mod3: 'speed_champ',
      mod4: 'great_traveler',
      final: 'grand_winner'
    };
    if (count >= 2 && badgeMap[moduleId]) {
      unlockBadge(badgeMap[moduleId]);
    }
    save();
  }

  function unlockBadge(badgeId) {
    if (!state.badges.includes(badgeId)) {
      state.badges.push(badgeId);
      save();
      return true;
    }
    return false;
  }

  function getOverallPercent() {
    const m = state.moduleStars;
    const total = (m.mod1 || 0) + (m.mod2 || 0) + (m.mod3 || 0) + (m.mod4 || 0) + (m.final || 0);
    return Math.round((total / 15) * 100);
  }

  function resetCurrentStudent() {
    const profileBackup = { ...state.profile };
    state = structuredClone(defaultState);
    state.profile = profileBackup;
    save();
  }

  return {
    get,
    updateProfile,
    addReward,
    recordRetry,
    completeSubgame,
    setModuleStars,
    unlockBadge,
    getOverallPercent,
    getClassroomResults,
    clearClassroomResults,
    resetCurrentStudent
  };
})();
