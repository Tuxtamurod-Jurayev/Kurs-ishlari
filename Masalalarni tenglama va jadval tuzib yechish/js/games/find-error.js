import { renderAnswerCheck } from '../modules/answer-check.js';
import { audio } from '../audio.js';

export function runFindErrorGame({ errorCases, container, onFinish }) {
  let idx = 0;
  const total = Math.min(3, errorCases.length);
  let score = 0;

  function nextCase() {
    if (idx >= total) {
      onFinish({ title: 'Xatoni aniqlang', score, maxScore: total * 30 });
      return;
    }
    renderAnswerCheck({
      errorCase: errorCases[idx],
      container,
      onWrong: () => audio.playWrong(),
      onSolved: () => {
        audio.playCorrect();
        score += 30;
        idx++;
        setTimeout(nextCase, 900);
      }
    });
  }

  nextCase();
}
