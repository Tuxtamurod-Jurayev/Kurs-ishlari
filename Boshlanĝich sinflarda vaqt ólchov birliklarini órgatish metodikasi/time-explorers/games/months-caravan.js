import { state } from '../js/state.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'months-caravan',
  title: 'Oylar karvoni',
  description: 'Oylarni ketma-ket joylashtiring, fasllar va kabisa yilini aniqlang.',
  icon: 'fa-earth-americas',
  color: '#8B5CF6'
};

export function start(container) {
  const pool = state.data.questions.filter((q) => q.worldId === 7);
  const tasks = pool.slice(0, 5);

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
