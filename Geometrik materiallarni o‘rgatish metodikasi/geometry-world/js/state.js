/**
 * Markazlashgan ilova holati (Reactive State Store)
 */

import { loadSettings, saveSettings } from './storage.js';
import { getPlayerProgress, savePlayerProgress } from './database.js';

export function createInitialProgress() {
  return {
    totalScore: 0,
    xp: 0,
    completedTasks: 0,
    correctAnswers: 0,
    wrongAnswers: 0,
    unlockedWorlds: ['world_1'],
    worldStats: {},
    unlockedRewards: [],
    weakTopics: {},
    miniGameScores: {},
  };
}

const state = {
  route: 'home',
  activeWorldId: 'world_1',
  activeMiniGameId: null,
  settings: loadSettings(),
  progress: createInitialProgress(),
  worlds: [],
  shapes: [],
  rewards: [],
  questions: [],
};

const listeners = new Set();

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  listeners.forEach((fn) => fn(state));
}

export function setState(patch) {
  Object.assign(state, patch);
  notify();
}

export function updateSettings(partial) {
  state.settings = saveSettings(partial);
  notify();
}

export async function initProgressStore() {
  const saved = await getPlayerProgress();
  if (saved) {
    state.progress = { ...createInitialProgress(), ...saved };
  }
  notify();
}

export async function persistProgress(nextProgress) {
  state.progress = nextProgress;
  await savePlayerProgress(nextProgress);
  notify();
}
