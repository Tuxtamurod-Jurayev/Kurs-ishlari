window.GW = window.GW || {};

GW.progress = {
  recordAnswer(topic, isCorrect, pts = 0) {
    const p = GW.state.progress;
    p.completedTasks++;
    if (!p.topicStats[topic]) p.topicStats[topic] = { correct: 0, total: 0 };
    p.topicStats[topic].total++;

    if (isCorrect) {
      p.correctAnswers++;
      p.streak++;
      if (p.streak > p.bestStreak) p.bestStreak = p.streak;
      p.score += pts || GW.scoring.getPointsForTopic(topic);
      p.topicStats[topic].correct++;
    } else {
      p.wrongAnswers++;
      p.streak = 0;
    }

    GW.achievements.checkAll();
    GW.storage.saveProgress();
  },

  completeWorldStage(worldId, earnedStars) {
    const p = GW.state.progress;
    const prev = p.worldStats[worldId] || { completed: 0, stars: 0 };
    prev.completed += 1;
    if (earnedStars > prev.stars) {
      p.stars += (earnedStars - prev.stars);
      prev.stars = earnedStars;
    }
    p.worldStats[worldId] = prev;

    if (worldId === 'championship') {
      p.championshipCompleted = (p.championshipCompleted || 0) + 1;
    }

    // Unlock next world (TZ 5: even without perfect score)
    const worlds = GW.state.data.worlds;
    const idx = worlds.findIndex((w) => w.id === worldId);
    if (idx !== -1 && idx + 1 < worlds.length) {
      const nextId = worlds[idx + 1].id;
      if (!p.unlockedWorlds.includes(nextId)) {
        p.unlockedWorlds.push(nextId);
        GW.helpers.toast(`Yangi hudud ochildi: ${worlds[idx + 1].name}!`, 'success');
      }
    }

    GW.achievements.checkAll();
    GW.storage.saveProgress();
  },

  getOverallPercentage() {
    const worlds = GW.state.data.worlds;
    if (!worlds.length) return 0;
    const done = worlds.filter((w) => (GW.state.progress.worldStats[w.id]?.completed || 0) > 0).length;
    return Math.round((done / worlds.length) * 100);
  }
};
