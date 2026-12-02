import { state } from './state.js';
import { db } from './database.js';
import { calculateStars } from './scoring.js';
import { checkAchievements } from './achievements.js';

export async function recordTaskResult({ worldId, topic, method, isCorrect, scoreEarned }) {
  const p = state.progress;

  if (isCorrect) {
    p.solvedCount += 1;
    p.totalScore += scoreEarned;
    p.currentStreak += 1;
    p.bestStreak = Math.max(p.bestStreak, p.currentStreak);

    if (method === 'table') p.tablesSolved += 1;
    if (method === 'equation') p.equationsSolved += 1;
    if (method === 'analysis') p.analysisSolved += 1;
    if (method === 'error') p.errorsFound += 1;
  } else {
    p.currentStreak = 0;
    if (topic) {
      p.topicErrors[topic] = (p.topicErrors[topic] || 0) + 1;
    }
  }

  const newlyUnlocked = checkAchievements();
  await state.saveProgress();
  return newlyUnlocked;
}

export async function completeWorldSession(worldId, { correctCount, totalCount, scoreEarned, elapsedSeconds }) {
  const p = state.progress;
  const percent = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const stars = calculateStars(percent);

  const prev = p.worldStats[worldId] || { stars: 0, bestScore: 0, completed: 0 };
  const starDelta = Math.max(0, stars - prev.stars);
  p.totalStars += starDelta;

  p.worldStats[worldId] = {
    stars: Math.max(prev.stars, stars),
    bestScore: Math.max(prev.bestScore, scoreEarned),
    lastPercent: percent,
    lastElapsed: elapsedSeconds,
    completed: prev.completed + 1
  };

  // Unlock next world if percent >= 50 (TZ Section 5: doesn't require 100% perfection)
  if (percent >= 50) {
    const idx = db.worlds.findIndex((w) => w.id === worldId);
    if (idx !== -1 && idx + 1 < db.worlds.length) {
      const nextId = db.worlds[idx + 1].id;
      if (!p.unlockedWorlds.includes(nextId)) {
        p.unlockedWorlds.push(nextId);
      }
    }
    if (worldId === 'world-7') {
      p.finalExamPassed = true;
    }
  }

  p.history.unshift({
    worldId,
    percent,
    stars,
    scoreEarned,
    elapsedSeconds,
    date: new Date().toISOString()
  });
  p.history = p.history.slice(0, 30);

  const newlyUnlocked = checkAchievements();
  await state.saveProgress();
  return { percent, stars, newlyUnlocked };
}
