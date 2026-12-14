/**
 * Yutuqlar va mukofotlar tizimi (TZ §10)
 */
import { state, persistProgress } from './state.js';

export async function checkAndUnlockBadges({ worldId = null, miniGameId = null, passed = false } = {}) {
  if (!passed) return [];
  const earned = new Set(state.progress.badges || []);
  const newlyUnlocked = [];

  const unlock = (id) => {
    if (!earned.has(id)) {
      earned.add(id);
      newlyUnlocked.push(id);
    }
  };

  if (worldId === 2 || miniGameId === 'clock-master') unlock('clock_master');
  if (worldId === 3) unlock('minutes_expert');
  if (worldId === 4 || miniGameId === 'stopwatch-race') unlock('seconds_racer');
  if (worldId === 6 || worldId === 7 || miniGameId === 'calendar-detective') unlock('calendar_detective');
  if (worldId === 8 || miniGameId === 'time-interval') unlock('time_calculator');
  if (miniGameId === 'daily-schedule' || miniGameId === 'timeline') unlock('schedule_planner');
  if (worldId === 9) unlock('time_champion');

  if (newlyUnlocked.length > 0) {
    state.progress.badges = Array.from(earned);
    await persistProgress();
  }
  return newlyUnlocked;
}
