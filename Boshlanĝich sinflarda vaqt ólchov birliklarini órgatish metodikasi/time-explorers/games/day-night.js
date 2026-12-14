import { state } from '../js/state.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'day-night',
  title: 'Kun va tun',
  description: 'Hodisalarni kunning mos qismiga joylashtiring va 24 soatlik vaqtni o‘qing.',
  icon: 'fa-sun',
  color: '#F59E0B'
};

export function start(container) {
  const pool = state.data.questions.filter((q) => q.worldId === 5);
  const tasks = pool.slice(0, 5);

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
