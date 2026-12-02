window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.State = {
  AVATARS: ['🦊', '🐼', '🦁', '🦉', '🐰', '🐯', '🚀', '🌟'],

  settings: {
    soundEnabled: true,
    musicEnabled: false,
    effectsEnabled: true,
    animationsEnabled: true,
    language: 'uz',
    difficulty: 'auto'
  },

  profiles: [],
  activeProfileId: null,
  results: [],
  worlds: [],
  curriculum: null,
  achievements: [],
  questionBank: [],

  async init() {
    const Storage = window.AlgebraWorld.Storage;
    const Database = window.AlgebraWorld.Database;

    const savedSettings = Storage.get('settings');
    if (savedSettings) {
      this.settings = { ...this.settings, ...savedSettings };
    }
    this.applySettings();

    await this.loadStaticData();

    let profiles = await Database.getAll('profiles');
    if (!profiles || profiles.length === 0) {
      const defaultProfile = this.createProfileObject('Bilimdon', '🦊', 2);
      await Database.put('profiles', defaultProfile);
      profiles = [defaultProfile];
    }
    this.profiles = profiles;

    const savedActiveId = Storage.get('activeProfileId');
    this.activeProfileId = profiles.some((p) => p.id === savedActiveId)
      ? savedActiveId
      : profiles[0].id;
    Storage.set('activeProfileId', this.activeProfileId);

    this.results = await Database.getAll('results');
  },

  async loadStaticData() {
    const fetchJson = async (url, fallback) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return fallback;
        return await res.json();
      } catch (e) {
        return fallback;
      }
    };

    const [worlds, curriculum, achievements, expressions, equations, questions] = await Promise.all([
      fetchJson('./data/worlds.json', []),
      fetchJson('./data/curriculum.json', { grades: {} }),
      fetchJson('./data/achievements.json', []),
      fetchJson('./data/expressions.json', []),
      fetchJson('./data/equations.json', []),
      fetchJson('./data/questions.json', [])
    ]);

    this.worlds = worlds;
    this.curriculum = curriculum;
    this.achievements = achievements;
    this.questionBank = [...expressions, ...equations, ...questions];
  },

  createProfileObject(name, avatar = '🦊', grade = 1) {
    return {
      id: window.AlgebraWorld.Helpers.uid('prof'),
      name: window.AlgebraWorld.Validation.sanitizeName(name) || 'O‘quvchi',
      avatar,
      grade: Number(grade) || 1,
      level: 1,
      xp: 0,
      stars: 0,
      crystals: 10,
      streak: 0,
      bestScore: 0,
      unlockedWorlds: ['numbers-town'],
      worldProgress: {},
      miniGamesWon: [],
      achievements: [],
      equationsSolved: 0,
      errorsFixed: 0,
      lastPlayed: new Date().toISOString()
    };
  },

  getActiveProfile() {
    return this.profiles.find((p) => p.id === this.activeProfileId) || this.profiles[0];
  },

  async setActiveProfile(profileId) {
    if (!this.profiles.some((p) => p.id === profileId)) return;
    this.activeProfileId = profileId;
    window.AlgebraWorld.Storage.set('activeProfileId', profileId);
  },

  async saveActiveProfile() {
    const profile = this.getActiveProfile();
    if (!profile) return;
    profile.lastPlayed = new Date().toISOString();
    await window.AlgebraWorld.Database.put('profiles', profile);
  },

  async addProfile(name, avatar, grade) {
    const prof = this.createProfileObject(name, avatar, grade);
    this.profiles.push(prof);
    await window.AlgebraWorld.Database.put('profiles', prof);
    await this.setActiveProfile(prof.id);
    return prof;
  },

  async recordResult(resultObj) {
    const rec = {
      id: window.AlgebraWorld.Helpers.uid('res'),
      profileId: this.activeProfileId,
      timestamp: new Date().toISOString(),
      ...resultObj
    };
    this.results.push(rec);
    await window.AlgebraWorld.Database.put('results', rec);
    return rec;
  },

  getProfileResults() {
    return this.results.filter((r) => r.profileId === this.activeProfileId);
  },

  saveSettings(partial) {
    this.settings = { ...this.settings, ...partial };
    window.AlgebraWorld.Storage.set('settings', this.settings);
    this.applySettings();
  },

  applySettings() {
    document.body.classList.toggle('reduce-motion', !this.settings.animationsEnabled);
  },

  async resetAllData() {
    window.AlgebraWorld.Storage.clearAll();
    await window.AlgebraWorld.Database.clearStore('profiles');
    await window.AlgebraWorld.Database.clearStore('results');
    await window.AlgebraWorld.Database.clearStore('teacherClasses');
    this.profiles = [];
    this.results = [];
    await this.init();
  }
};
