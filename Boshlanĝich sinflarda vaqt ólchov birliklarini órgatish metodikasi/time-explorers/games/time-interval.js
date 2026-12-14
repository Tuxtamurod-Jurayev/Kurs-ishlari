import { generateTimeIntervalTask } from '../js/question-generator.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'time-interval',
  title: 'Vaqt oralig‘i siri',
  description: 'Boshlanish va tugash vaqtlaridan davomiylikni vaqt chizig‘i yordamida hisoblang.',
  icon: 'fa-hourglass-half',
  color: '#EC4899'
};

export function start(container) {
  const tasks = [
    generateTimeIntervalTask(1),
    generateTimeIntervalTask(1),
    generateTimeIntervalTask(2),
    generateTimeIntervalTask(2),
    generateTimeIntervalTask(3)
  ];

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
