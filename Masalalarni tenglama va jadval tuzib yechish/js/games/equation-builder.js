import { pickRandom } from '../utils/random.js';
import { renderEquationMethod } from '../modules/equation-method.js';
import { audio } from '../audio.js';

export function runEquationBuilderGame({ problems, container, onFinish }) {
  let round = 0;
  const totalRounds = 3;
  let score = 0;
  let lastId = null;

  function nextRound() {
    if (round >= totalRounds) {
      onFinish({ title: 'Tenglama quruvchi', score, maxScore: totalRounds * 30 });
      return;
    }
    const prob = pickRandom(problems, lastId);
    lastId = prob.id;
    renderEquationMethod({
      problem: prob,
      container,
      onWrong: () => audio.playWrong(),
      onSolved: () => {
        audio.playCorrect();
        score += 30;
        round++;
        setTimeout(nextRound, 900);
      }
    });
  }

  nextRound();
}
