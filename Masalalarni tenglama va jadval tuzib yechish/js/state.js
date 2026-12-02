import { loadSettings, saveSettings, loadProgressFromDB, saveProgressToDB } from './storage.js';

export function createInitialProgress() {
  return {
    totalScore: 0,
    totalStars: 0,
    solvedCount: 0,
    tablesSolved: 0,
    equationsSolved: 0,
    analysisSolved: 0,
    errorsFound: 0,
    currentStreak: 0,
    bestStreak: 0,
    finalExamPassed: false,
    unlockedWorlds: ['world-1'],
    worldStats: {},
    unlockedBadges: [],
    topicErrors: {},
    history: []
  };
}

class AppState {
  constructor() {
    this.settings = loadSettings();
    this.progress = createInitialProgress();
    this.currentRoute = 'menu';
    this.activeWorldId = null;
    this.activeMiniGameId = null;
  }

  async init() {
    const saved = await loadProgressFromDB();
    if (saved) {
      this.progress = { ...createInitialProgress(), ...saved };
    }
  }

  updateSettings(patch) {
    this.settings = { ...this.settings, ...patch };
    saveSettings(this.settings);
  }

  async saveProgress() {
    await saveProgressToDB(this.progress);
  }

  async resetProgress() {
    this.progress = createInitialProgress();
    await this.saveProgress();
  }
}

export const state = new AppState();
