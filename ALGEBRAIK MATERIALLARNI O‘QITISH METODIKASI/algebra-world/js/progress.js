window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Progress = {
  getOverallPercentage(profile) {
    const State = window.AlgebraWorld.State;
    const totalWorlds = State.worlds.length || 7;
    let completed = 0;
    State.worlds.forEach((w) => {
      const wp = profile.worldProgress[w.id];
      if (wp && wp.completedTasks >= w.requiredToUnlockNext) {
        completed += 1;
      } else if (wp && wp.completedTasks > 0) {
        completed += wp.completedTasks / w.requiredToUnlockNext;
      }
    });
    return Math.min(100, Math.round((completed / totalWorlds) * 100));
  },

  isWorldUnlocked(profile, worldId) {
    if (worldId === 'numbers-town') return true;
    return Array.isArray(profile.unlockedWorlds) && profile.unlockedWorlds.includes(worldId);
  },

  async recordWorldCompletion(worldId, correctCount, totalCount, earnedScore) {
    const State = window.AlgebraWorld.State;
    const Scoring = window.AlgebraWorld.Scoring;
    const profile = State.getActiveProfile();
    if (!profile) return { stars: 0, unlockedNext: null };

    const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
    const stars = Scoring.calculateStars(pct);

    const prev = profile.worldProgress[worldId] || {
      completedTasks: 0,
      bestScore: 0,
      stars: 0,
      attempts: 0
    };

    const prevStars = prev.stars || 0;
    const newStars = Math.max(prevStars, stars);

    profile.worldProgress[worldId] = {
      completedTasks: prev.completedTasks + correctCount,
      bestScore: Math.max(prev.bestScore, pct),
      stars: newStars,
      attempts: prev.attempts + 1
    };

    if (newStars > prevStars) {
      profile.stars += (newStars - prevStars);
    }

    profile.xp += earnedScore;
    profile.crystals += Math.max(2, Math.round(earnedScore / 5));
    profile.level = Math.floor(profile.xp / 100) + 1;
    if (earnedScore > profile.bestScore) {
      profile.bestScore = earnedScore;
    }

    let unlockedNext = null;
    const currentWorldIdx = State.worlds.findIndex((w) => w.id === worldId);
    const currentWorld = State.worlds[currentWorldIdx];
    if (
      currentWorld &&
      currentWorldIdx >= 0 &&
      currentWorldIdx + 1 < State.worlds.length &&
      profile.worldProgress[worldId].completedTasks >= currentWorld.requiredToUnlockNext
    ) {
      const nextWorld = State.worlds[currentWorldIdx + 1];
      if (!profile.unlockedWorlds.includes(nextWorld.id)) {
        profile.unlockedWorlds.push(nextWorld.id);
        unlockedNext = nextWorld;
      }
    }

    await State.saveActiveProfile();
    return { stars, pct, unlockedNext };
  }
};
