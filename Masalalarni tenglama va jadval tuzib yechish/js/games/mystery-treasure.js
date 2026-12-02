import { escapeHtml } from '../utils/helpers.js';
import { pickRandom } from '../utils/random.js';
import { validateFinalAnswer } from '../answer-validator.js';
import { audio } from '../audio.js';

export function runMysteryTreasure({ problems, container, onFinish }) {
  const totalLocks = 4;
  let unlocked = 0;
  let score = 0;
  let lastId = null;

  function renderLock() {
    if (unlocked >= totalLocks) {
      audio.playReward();
      onFinish({ title: 'Sirli xazina', score, maxScore: totalLocks * 25 });
      return;
    }

    const prob = pickRandom(problems, lastId);
    lastId = prob.id;

    container.innerHTML = `
      <div class="card anim-pop" style="max-width:780px;margin:0 auto;">
        <div class="treasure-stage" style="margin-bottom:16px;">
          <i class="fa-solid fa-gem" style="font-size:2.4rem;color:var(--color-reward-dark);"></i>
          <h3 style="margin-top:6px;">Sirli xazina sandig‘i</h3>
          <div class="treasure-locks">
            ${Array.from({ length: totalLocks }, (_, i) => `
              <div class="lock-badge ${i < unlocked ? 'unlocked' : ''}">
                <i class="fa-solid ${i < unlocked ? 'fa-lock-open' : 'fa-key'}"></i>
              </div>
            `).join('')}
          </div>
        </div>

        <p class="problem-text" style="margin-bottom:14px;">${escapeHtml(prob.text)}</p>
        <p style="font-size:0.9rem;color:var(--color-text-muted);font-weight:700;margin-bottom:10px;">
          Maslahat: ${escapeHtml(prob.equation)}
        </p>

        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <input id="tr-ans" type="number" inputmode="numeric" class="answer-input-lg" placeholder="?" style="max-width:160px;">
          <span style="font-weight:800;">${escapeHtml(prob.unit)}</span>
          <button type="button" id="tr-check" class="btn btn-warning">
            <i class="fa-solid fa-key"></i> Qulfni ochish
          </button>
        </div>
        <div id="tr-fb"></div>
      </div>
    `;

    container.querySelector('#tr-check').addEventListener('click', () => {
      const val = container.querySelector('#tr-ans').value;
      const res = validateFinalAnswer(val, prob.answer);
      if (res.ok) {
        audio.playCorrect();
        score += 25;
        unlocked++;
        renderLock();
      } else {
        audio.playWrong();
        container.querySelector('#tr-fb').innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${escapeHtml(res.message)}</div></div>`;
      }
    });
  }

  renderLock();
}
