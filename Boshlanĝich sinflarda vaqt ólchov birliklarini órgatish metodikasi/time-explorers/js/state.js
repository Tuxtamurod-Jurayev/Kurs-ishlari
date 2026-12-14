/**
 * Ilovaning markaziy holati (State Management)
 */
import { loadSettings, saveSettings } from './storage.js';
import { loadProgressFromDB, saveProgressToDB } from './database.js';

export function createInitialProgress() {
  return {
    score: 0,
    crystals: 0,
    unlockedWorld: 1,
    completedWorlds: {},   // { [worldId]: { stars, bestPercent, completedAt } }
    completedMiniGames: {}, // { [gameId]: { bestScore, stars, plays } }
    solvedQuestions: [],   // array of question ids
    badges: [],            // array of badge ids
    totalCorrect: 0,
    totalAttempts: 0
  };
}

export const state = {
  settings: loadSettings(),
  progress: createInitialProgress(),
  data: {
    worlds: [],
    questions: [],
    calendar: null,
    rewards: null,
    curriculum: null
  },
  currentRoute: 'home',
  currentParams: {}
};

const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function notifyStateChange() {
  listeners.forEach((fn) => fn(state));
}

export async function initState() {
  const saved = await loadProgressFromDB();
  if (saved && typeof saved === 'object') {
    state.progress = { ...createInitialProgress(), ...saved };
  }
  notifyStateChange();
}

export function updateSettings(patch) {
  state.settings = { ...state.settings, ...patch };
  saveSettings(state.settings);
  notifyStateChange();
}

export async function persistProgress() {
  await saveProgressToDB(state.progress);
  notifyStateChange();
}
