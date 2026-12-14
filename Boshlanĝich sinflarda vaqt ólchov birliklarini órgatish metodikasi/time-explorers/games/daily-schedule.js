import { state } from '../js/state.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'daily-schedule',
  title: 'Kun tartibi quruvchi',
  description: 'Dars, dam olish va uy vazifalarini kunning to‘g‘ri qismlariga rejalashtiring.',
  icon: 'fa-list-check',
  color: '#10B981'
};

export function start(container) {
  const pool = state.data.questions.filter((q) => q.type === 'schedule');
  const tasks = pool.slice(0, 5);

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
