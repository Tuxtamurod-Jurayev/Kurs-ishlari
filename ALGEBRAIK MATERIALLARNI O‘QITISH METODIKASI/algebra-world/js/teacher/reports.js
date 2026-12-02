window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Teacher = window.AlgebraWorld.Teacher || {};

window.AlgebraWorld.Teacher.Reports = {
  computeTopicStats(results, worlds) {
    return worlds.map((w) => {
      const wRes = results.filter((r) => r.worldId === w.id);
      const total = wRes.length;
      const correct = wRes.filter((r) => r.isCorrect).length;
      const pct = total > 0 ? Math.round((correct / total) * 100) : null;
      return {
        worldId: w.id,
        worldName: w.name,
        total,
        correct,
        pct
      };
    });
  },

  getWeakTopics(topicStats) {
    return topicStats.filter((t) => t.total > 0 && t.pct < 75);
  }
};
