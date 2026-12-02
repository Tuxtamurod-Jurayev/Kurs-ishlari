import { escapeHtml } from '../utils/helpers.js';
import { pickRandom, shuffle } from '../utils/random.js';
import { audio } from '../audio.js';

export function runMathMaze({ problems, container, onFinish }) {
  // Path of 6 steps to reach the treasure cell in a 4x4 grid
  const path = [0, 1, 5, 6, 10, 14, 15];
  let stepIdx = 0;
  let score = 0;
  let lastId = null;

  function renderStep() {
    if (stepIdx >= path.length - 1) {
      onFinish({ title: 'Masalalar labirinti', score, maxScore: (path.length - 1) * 20 });
      return;
    }

    const prob = pickRandom(problems, lastId);
    lastId = prob.id;
    const wrong1 = prob.answer + 2;
    const wrong2 = Math.max(1, prob.answer - 3);
    const opts = shuffle([prob.answer, wrong1, wrong2]);

    const gridCells = Array.from({ length: 16 }, (_, idx) => {
      const pIdx = path.indexOf(idx);
      let cls = 'maze-cell';
      let label = '•';
      if (idx === path[stepIdx]) {
        cls += ' current';
        label = '<i class="fa-solid fa-user-secret"></i>';
      } else if (pIdx !== -1 && pIdx < stepIdx) {
        cls += ' visited';
        label = '<i class="fa-solid fa-check"></i>';
      } else if (idx === 15) {
        cls += ' goal';
        label = '<i class="fa-solid fa-flag-checkered"></i>';
      }
      return `<div class="${cls}">${label}</div>`;
    }).join('');

    container.innerHTML = `
      <div class="gameplay-shell">
        <div class="card">
          <h3 style="margin-bottom:12px;"><i class="fa-solid fa-route"></i> Masalalar labirinti</h3>
          <div class="maze-grid">${gridCells}</div>
        </div>
        <div class="workspace-panel">
          <div class="problem-meta">
            <span class="badge badge-primary">Qadam ${stepIdx + 1} / ${path.length - 1}</span>
            <span class="badge badge-warning">Ball: ${score}</span>
          </div>
          <p class="problem-text">${escapeHtml(prob.text)}</p>
          <p style="font-weight:700;color:var(--color-text-muted);">To‘g‘ri yo‘lni ochish uchun javobni tanlang:</p>
          <div class="choice-grid" id="maze-opts">
            ${opts.map((o) => `<button type="button" class="choice-btn" data-val="${o}"><strong>${o} ${escapeHtml(prob.unit)}</strong></button>`).join('')}
          </div>
          <div id="maze-fb"></div>
        </div>
      </div>
    `;

    container.querySelectorAll('#maze-opts .choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.val);
        if (val === prob.answer) {
          audio.playCorrect();
          score += 20;
          stepIdx++;
          renderStep();
        } else {
          audio.playWrong();
          btn.classList.add('wrong-mark');
          container.querySelector('#maze-fb').innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>Bu yo‘l yopiq! Boshqa javobni tekshiring.</div></div>`;
        }
      });
    });
  }

  renderStep();
}
