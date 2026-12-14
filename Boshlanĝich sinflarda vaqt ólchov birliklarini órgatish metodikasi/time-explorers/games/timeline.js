import { state } from '../js/state.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'timeline',
  title: 'Vaqt chizig‘i',
  description: 'Hodisalarni vaqt bo‘yicha to‘g‘ri ketma-ketlikda joylashtiring.',
  icon: 'fa-timeline',
  color: '#22C55E'
};

export function start(container) {
  const pool = state.data.questions.filter((q) => q.type === 'sequence');
  const tasks = pool.slice(0, 5);

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
