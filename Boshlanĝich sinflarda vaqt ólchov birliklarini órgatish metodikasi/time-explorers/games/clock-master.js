import { generateClockTask } from '../js/question-generator.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'clock-master',
  title: 'Soat ustasi',
  description: 'Soat ko‘rsatkichlarini harakatlantirib, berilgan vaqtni aniq hosil qiling.',
  icon: 'fa-clock',
  color: '#4361EE'
};

export function start(container) {
  const tasks = [
    generateClockTask('set-clock', 1),
    generateClockTask('set-clock', 2),
    generateClockTask('read-clock', 2),
    generateClockTask('set-clock', 3),
    generateClockTask('read-clock', 3)
  ];
  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
