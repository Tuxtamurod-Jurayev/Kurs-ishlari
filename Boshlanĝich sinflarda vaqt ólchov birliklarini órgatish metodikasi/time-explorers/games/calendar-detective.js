import { state } from '../js/state.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'calendar-detective',
  title: 'Kalendar detektivi',
  description: 'Virtual kalendar orqali sana, hafta kuni va vaqt oralig‘ini aniqlang.',
  icon: 'fa-calendar-days',
  color: '#0EA5E9'
};

export function start(container) {
  const pool = state.data.questions.filter((q) => q.worldId === 6 && q.type === 'calendar-pick');
  const tasks = pool.slice(0, 5);

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
