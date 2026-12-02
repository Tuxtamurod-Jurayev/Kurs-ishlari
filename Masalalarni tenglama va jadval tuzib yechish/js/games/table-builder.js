import { pickRandom } from '../utils/random.js';
import { renderTableMethod } from '../modules/table-method.js';
import { audio } from '../audio.js';

export function runTableBuilderGame({ problems, tablesData, container, onFinish }) {
  let round = 0;
  const totalRounds = 3;
  let score = 0;
  let lastId = null;

  function nextRound() {
    if (round >= totalRounds) {
      onFinish({ title: 'Jadvalni to‘ldir', score, maxScore: totalRounds * 30 });
      return;
    }
    const prob = pickRandom(problems, lastId);
    lastId = prob.id;
    renderTableMethod({
      problem: prob,
      tablesData,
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
