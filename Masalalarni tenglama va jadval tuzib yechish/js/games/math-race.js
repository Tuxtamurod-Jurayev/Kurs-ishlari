import { escapeHtml } from '../utils/helpers.js';
import { pickRandom, shuffle } from '../utils/random.js';
import { audio } from '../audio.js';

export function runMathRace({ problems, container, onFinish }) {
  const totalSteps = 5;
  let pos = 0;
  let score = 0;
  let lastId = null;

  function renderStep() {
    if (pos >= totalSteps) {
      onFinish({ title: 'Matematik poyga', score, maxScore: totalSteps * 20 });
      return;
    }

    const prob = pickRandom(problems, lastId);
    lastId = prob.id;
    const opts = shuffle([prob.answer, prob.answer + 3, Math.max(1, prob.answer - 2), prob.answer + 5]);
    const pct = Math.min(88, Math.round((pos / totalSteps) * 88) + 2);

    container.innerHTML = `
      <div class="card anim-pop" style="max-width:780px;margin:0 auto;">
        <div class="problem-meta" style="margin-bottom:12px;">
          <span class="badge badge-primary"><i class="fa-solid fa-flag-checkered"></i> Matematik poyga (${pos}/${totalSteps})</span>
          <span class="badge badge-warning">Ball: ${score}</span>
        </div>

        <div class="race-track" style="margin-bottom:16px;">
          <div class="race-lane">
            <span class="race-runner" style="left:${pct}%;">
              <i class="fa-solid fa-car-side" style="color:var(--color-primary);"></i>
            </span>
            <span class="race-finish"><i class="fa-solid fa-trophy"></i></span>
          </div>
        </div>

        <p class="problem-text" style="margin-bottom:14px;">${escapeHtml(prob.text)}</p>
        <div class="choice-grid" id="race-opts">
          ${opts.map((o) => `<button type="button" class="choice-btn" data-val="${o}"><strong>${o} ${escapeHtml(prob.unit)}</strong></button>`).join('')}
        </div>
        <div id="race-fb" style="margin-top:12px;"></div>
      </div>
    `;

    container.querySelectorAll('#race-opts .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (Number(btn.dataset.val) === prob.answer) {
          audio.playCorrect();
          score += 20;
          pos++;
          renderStep();
        } else {
          audio.playWrong();
          btn.classList.add('wrong-mark');
          container.querySelector('#race-fb').innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>Aniqlik muhim! Masala shartini qayta hisoblang.</div></div>`;
        }
      });
    });
  }

  renderStep();
}
