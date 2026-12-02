/**
 * Progress va hududlarni ochish tizimi (TZ 5.5)
 */

import { getState, persistProgress } from './state.js';
import { calculateStars } from './scoring.js';
import { evaluateUnlockedRewards } from './achievements.js';
import { logMistake } from './database.js';

export async function recordTaskAttempt({ worldId, topic, pointsEarned, isCorrect }) {
  const state = getState();
  const prev = state.progress;

  const weakTopics = { ...(prev.weakTopics || {}) };
  if (!isCorrect && topic) {
    weakTopics[topic] = (weakTopics[topic] || 0) + 1;
    await logMistake({ worldId, topic });
  }

  const next = {
    ...prev,
    totalScore: (prev.totalScore || 0) + (isCorrect ? pointsEarned : 0),
    xp: (prev.xp || 0) + (isCorrect ? pointsEarned * 2 : 2),
    completedTasks: (prev.completedTasks || 0) + (isCorrect ? 1 : 0),
    correctAnswers: (prev.correctAnswers || 0) + (isCorrect ? 1 : 0),
    wrongAnswers: (prev.wrongAnswers || 0) + (isCorrect ? 0 : 1),
    weakTopics,
  };

  const rewardResult = evaluateUnlockedRewards(next, state.rewards);
  next.unlockedRewards = rewardResult.unlockedRewards;

  await persistProgress(next);
  return { progress: next, newlyUnlocked: rewardResult.newlyUnlocked };
}

export async function completeWorldSession({ worldId, correctCount, totalCount }) {
  const state = getState();
  const prev = state.progress;
  const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const stars = calculateStars(percent);

  const prevWorld = prev.worldStats?.[worldId] || { stars: 0, bestPercent: 0, attempts: 0 };
  const worldStats = {
    ...(prev.worldStats || {}),
    [worldId]: {
      stars: Math.max(prevWorld.stars, stars),
      bestPercent: Math.max(prevWorld.bestPercent, percent),
      attempts: prevWorld.attempts + 1,
    },
  };

  const unlockedSet = new Set(prev.unlockedWorlds || ['world_1']);
  if (stars >= 1) {
    const currentIndex = state.worlds.findIndex((w) => w.id === worldId);
    const nextWorld = state.worlds[currentIndex + 1];
    if (nextWorld) unlockedSet.add(nextWorld.id);
  }

  const next = {
    ...prev,
    worldStats,
    unlockedWorlds: Array.from(unlockedSet),
  };

  const rewardResult = evaluateUnlockedRewards(next, state.rewards);
  next.unlockedRewards = rewardResult.unlockedRewards;

  await persistProgress(next);
  return { percent, stars, newlyUnlocked: rewardResult.newlyUnlocked };
}
