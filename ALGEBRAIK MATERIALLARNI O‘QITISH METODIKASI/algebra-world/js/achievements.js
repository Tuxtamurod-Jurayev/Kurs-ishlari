window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Achievements = {
  async checkAndUnlock() {
    const State = window.AlgebraWorld.State;
    const Notify = window.AlgebraWorld.Notifications;
    const profile = State.getActiveProfile();
    if (!profile) return [];

    const results = State.getProfileResults();
    const totalCorrect = results.filter((r) => r.isCorrect).length;
    const completedWorlds = Object.values(profile.worldProgress || {}).filter(
      (wp) => wp.completedTasks >= 5
    ).length;

    const checks = {
      'first-world': completedWorlds >= 1,
      'ten-correct': totalCorrect >= 10,
      'five-equations': (profile.equationsSolved || 0) >= 5,
      'error-fixer': (profile.errorsFixed || 0) >= 1,
      'all-worlds': (profile.unlockedWorlds || []).length >= 7,
      'final-exam': (profile.worldProgress['knowledge-palace']?.bestScore || 0) >= 70,
      'mini-game-master': (profile.miniGamesWon || []).length >= 3,
      'streak-five': (profile.streak || 0) >= 5
    };

    const newlyUnlocked = [];
    State.achievements.forEach((ach) => {
      if (checks[ach.id] && !profile.achievements.includes(ach.id)) {
        profile.achievements.push(ach.id);
        profile.crystals += ach.crystals || 10;
        newlyUnlocked.push(ach);
        Notify.show(`Yangi mukofot: ${ach.title} (+${ach.crystals} kristal)`, 'achievement');
      }
    });

    if (newlyUnlocked.length > 0) {
      await State.saveActiveProfile();
    }
    return newlyUnlocked;
  }
};
