/**
 * Mukofotlar va yutuqlar tizimi (TZ 9)
 */

export function evaluateUnlockedRewards(progress, rewardsCatalog = []) {
  const newlyUnlocked = [];
  const existing = new Set(progress.unlockedRewards || []);

  rewardsCatalog.forEach((reward) => {
    if (existing.has(reward.id)) return;
    const cond = reward.condition || {};
    let met = false;

    if (cond.type === 'world') {
      const stat = progress.worldStats?.[cond.worldId];
      if (stat && stat.stars >= 1) met = true;
    } else if (cond.type === 'score') {
      const champ = progress.worldStats?.world_9;
      if ((progress.totalScore || 0) >= (cond.minScore || 500) || (champ && champ.stars >= 1)) {
        met = true;
      }
    }

    if (met) {
      existing.add(reward.id);
      newlyUnlocked.push(reward);
    }
  });

  return {
    unlockedRewards: Array.from(existing),
    newlyUnlocked,
  };
}
