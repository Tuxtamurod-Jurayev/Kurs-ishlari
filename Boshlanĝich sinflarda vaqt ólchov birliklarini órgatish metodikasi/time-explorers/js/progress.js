/**
 * O‘quvchi progressini yangilash va saqlash (TZ §6.5)
 */
import { state, persistProgress } from './state.js';
import { addHistoryRecord } from './database.js';
import { calculateStars } from './scoring.js';
import { checkAndUnlockBadges } from './achievements.js';

export async function recordTaskResult(questionId, pointsEarned, isCorrect) {
  state.progress.totalAttempts += 1;
  if (isCorrect) {
    state.progress.totalCorrect += 1;
    state.progress.score += pointsEarned;
    if (questionId && !state.progress.solvedQuestions.includes(questionId)) {
      state.progress.solvedQuestions.push(questionId);
    }
  }
  await persistProgress();
}

export async function completeWorldRun(worldId, percent, runScore) {
  const stars = calculateStars(percent);
  const passed = percent >= 50;
  const prev = state.progress.completedWorlds[worldId] || { stars: 0, bestPercent: 0 };

  if (passed && !state.progress.completedWorlds[worldId]) {
    state.progress.crystals += 1;
  }

  state.progress.completedWorlds[worldId] = {
    stars: Math.max(prev.stars, stars),
    bestPercent: Math.max(prev.bestPercent, percent),
    completedAt: Date.now()
  };

  if (passed && worldId >= state.progress.unlockedWorld && worldId < 9) {
    state.progress.unlockedWorld = worldId + 1;
  }

  await addHistoryRecord({
    kind: 'world',
    worldId,
    percent,
    stars,
    runScore
  });

  const newBadges = await checkAndUnlockBadges({ worldId, passed });
  await persistProgress();
  return { stars, passed, newBadges };
}

export async function completeMiniGameRun(gameId, score, percent) {
  const stars = calculateStars(percent);
  const passed = percent >= 50;
  const prev = state.progress.completedMiniGames[gameId] || { bestScore: 0, stars: 0, plays: 0 };

  state.progress.score += score;
  state.progress.completedMiniGames[gameId] = {
    bestScore: Math.max(prev.bestScore, score),
    stars: Math.max(prev.stars, stars),
    plays: prev.plays + 1
  };

  await addHistoryRecord({
    kind: 'mini-game',
    gameId,
    score,
    percent,
    stars
  });

  const newBadges = await checkAndUnlockBadges({ miniGameId: gameId, passed });
  await persistProgress();
  return { stars, passed, newBadges };
}
