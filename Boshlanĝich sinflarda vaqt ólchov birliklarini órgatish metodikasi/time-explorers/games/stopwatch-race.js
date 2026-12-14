import { state } from '../js/state.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'stopwatch-race',
  title: 'Sekundomer poygasi',
  description: 'Sekundomer bilan vaqtni o‘lchang va sekundlarni minutga aylantiring.',
  icon: 'fa-stopwatch',
  color: '#EF476F'
};

export function start(container) {
  const pool = state.data.questions.filter((q) => q.worldId === 4);
  const swTasks = pool.filter((q) => q.type === 'stopwatch').slice(0, 3);
  const otherTasks = pool.filter((q) => q.type !== 'stopwatch').slice(0, 2);
  const tasks = [...swTasks, ...otherTasks];

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
