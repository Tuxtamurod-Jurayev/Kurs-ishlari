/* ==========================================================================
   HOLAT VA LOCALSTORAGE BOSHQARUVI
   ========================================================================== */

(function (global) {
  const STORAGE_KEY = 'sonlar_shahri_state_v1';

  const DEFAULT_STATE = {
    onboarded: false,
    name: '',
    avatar: 'robot',
    muted: false,
    teacherMode: false,
    // Sub-level yulduzchalari (0..3)
    stars: {
      '1.1': 0, '1.2': 0, '1.3': 0,
      '2.1': 0, '2.2': 0, '2.3': 0,
      '3.1': 0, '3.2': 0, '3.3': 0, '3.4': 0,
      '4.1': 0
    },
    // Yakuniy test natijasi
    quizResult: null
  };

  const State = {
    data: JSON.parse(JSON.stringify(DEFAULT_STATE)),

    load() {
      try {
        const raw = global.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          this.data = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), parsed);
          this.data.stars = Object.assign({}, DEFAULT_STATE.stars, parsed.stars || {});
        }
      } catch (e) {
        // localStorage cheklangan bo'lsa default holatda davom etadi
      }
      if (global.AudioEngine) {
        global.AudioEngine.setMuted(this.data.muted);
      }
    },

    save() {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {
        // ignore quota errors
      }
    },

    setPlayer(name, avatar) {
      this.data.name = (name || '').trim() || 'Yosh Matematik';
      this.data.avatar = avatar || 'robot';
      this.data.onboarded = true;
      this.save();
    },

    setStars(levelId, count) {
      const prev = this.data.stars[levelId] || 0;
      if (count > prev) {
        this.data.stars[levelId] = Math.min(3, count);
        this.save();
      }
    },

    getTotalStars() {
      return Object.values(this.data.stars).reduce((a, b) => a + (b || 0), 0);
    },

    getZoneStars(zoneNum) {
      const prefix = `${zoneNum}.`;
      let earned = 0;
      let max = 0;
      Object.keys(this.data.stars).forEach((k) => {
        if (k.startsWith(prefix)) {
          earned += this.data.stars[k] || 0;
          max += 3;
        }
      });
      return { earned, max };
    },

    isZoneCompleted(zoneNum) {
      const prefix = `${zoneNum}.`;
      const keys = Object.keys(this.data.stars).filter((k) => k.startsWith(prefix));
      return keys.length > 0 && keys.every((k) => (this.data.stars[k] || 0) > 0);
    },

    isZoneUnlocked(zoneNum) {
      if (this.data.teacherMode) return true;
      if (zoneNum === 1) return true;
      return this.isZoneCompleted(zoneNum - 1);
    },

    toggleMute() {
      this.data.muted = !this.data.muted;
      if (global.AudioEngine) {
        global.AudioEngine.setMuted(this.data.muted);
      }
      this.save();
      return this.data.muted;
    },

    toggleTeacherMode() {
      this.data.teacherMode = !this.data.teacherMode;
      this.save();
      return this.data.teacherMode;
    },

    saveQuizResult(result) {
      this.data.quizResult = result;
      const stars = result.percent >= 90 ? 3 : result.percent >= 70 ? 2 : result.percent >= 50 ? 1 : 1;
      this.setStars('4.1', stars);
      this.save();
    }
  };

  global.AppState = State;
})(window);
