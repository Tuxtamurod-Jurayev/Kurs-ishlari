import { generateConversionTask } from '../js/question-generator.js';
import { runSession } from '../js/game-engine.js';
import { navigateTo } from '../js/router.js';

export const meta = {
  id: 'time-converter',
  title: 'Vaqt konvertori',
  description: 'Soat, minut, sekund, sutka va hafta birliklarini bir-biriga aylantiring.',
  icon: 'fa-rotate',
  color: '#7950D8'
};

export function start(container) {
  const tasks = [
    generateConversionTask(1),
    generateConversionTask(1),
    generateConversionTask(2),
    generateConversionTask(2),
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
