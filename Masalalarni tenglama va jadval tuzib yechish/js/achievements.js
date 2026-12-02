import { state } from './state.js';
import { db } from './database.js';
import { showToast } from './notifications.js';
import { audio } from './audio.js';

export function checkAchievements() {
  const p = state.progress;
  const newlyUnlocked = [];

  const rules = {
    first_detective: p.solvedCount >= 1,
    table_master: p.tablesSolved >= 10,
    equation_master: p.equationsSolved >= 10,
    error_hunter: p.errorsFound >= 5,
    accurate_counter: p.bestStreak >= 10,
    chief_detective: p.finalExamPassed === true
  };

  for (const reward of db.rewards) {
    if (rules[reward.id] && !p.unlockedBadges.includes(reward.id)) {
      p.unlockedBadges.push(reward.id);
      newlyUnlocked.push(reward);
      showToast(`Yangi mukofot: «${reward.title}»!`, 'reward', 4200);
      audio.playReward();
    }
  }
  return newlyUnlocked;
}
