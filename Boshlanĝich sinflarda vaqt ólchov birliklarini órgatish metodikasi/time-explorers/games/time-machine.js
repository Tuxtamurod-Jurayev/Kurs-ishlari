import { generateClockTask, generateConversionTask, generateTimeIntervalTask } from '../js/question-generator.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'time-machine',
  title: 'Vaqt mashinasi',
  description: 'Vaqtga oid aralash topshiriqlarni bajarib, Vaqt mashinasini ishga tushiring!',
  icon: 'fa-rocket',
  color: '#F59E0B'
};

export function start(container) {
  const tasks = [
    generateClockTask('set-clock', 2),
    generateConversionTask(2),
    generateTimeIntervalTask(2),
    generateClockTask('read-clock', 3),
    generateConversionTask(3)
  ];

  runSession(container, {
    title: meta.title,
    miniGameId: meta.id,
    tasks,
    onExit: () => navigateTo('mini-games'),
    onRestart: () => start(container)
  });
}
