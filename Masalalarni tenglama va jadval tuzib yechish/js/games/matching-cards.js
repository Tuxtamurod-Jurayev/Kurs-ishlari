import { escapeHtml } from '../utils/helpers.js';
import { shuffle } from '../utils/random.js';
import { audio } from '../audio.js';

export function runMatchingCards({ problems, container, onFinish }) {
  const sample = shuffle(problems).slice(0, 4);
  const leftCards = sample.map((p) => ({ id: p.id, text: p.text }));
  const rightCards = shuffle(sample.map((p) => ({ id: p.id, text: `${p.equation}  (Javob: ${p.answer} ${p.unit})` })));

  let selectedLeft = null;
  let selectedRight = null;
  const matched = new Set();
  let score = 0;

  function render() {
    if (matched.size === sample.length) {
      onFinish({ title: 'Juftini top', score, maxScore: sample.length * 25 });
      return;
    }

    container.innerHTML = `
      <div class="card anim-pop" style="max-width:920px;margin:0 auto;">
        <div class="problem-meta" style="margin-bottom:14px;">
          <span class="badge badge-primary"><i class="fa-solid fa-clone"></i> Juftini top (${matched.size}/${sample.length})</span>
          <span class="badge badge-warning">Ball: ${score}</span>
        </div>
        <p style="font-weight:700;color:var(--color-text-muted);margin-bottom:14px;">
          Chap tomondagi masalani o‘ng tomondagi mos tenglama va javob bilan juftlang:
        </p>
        <div class="match-columns">
          <div style="display:flex;flex-direction:column;gap:10px;" id="mc-left">
            ${leftCards.map((c) => `
              <button type="button" class="match-card ${matched.has(c.id) ? 'matched' : ''} ${selectedLeft === c.id ? 'selected' : ''}" data-id="${c.id}" ${matched.has(c.id) ? 'disabled' : ''}>
                ${escapeHtml(c.text)}
              </button>
            `).join('')}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;" id="mc-right">
            ${rightCards.map((c) => `
              <button type="button" class="match-card ${matched.has(c.id) ? 'matched' : ''} ${selectedRight === c.id ? 'selected' : ''}" data-id="${c.id}" ${matched.has(c.id) ? 'disabled' : ''}>
                <strong>${escapeHtml(c.text)}</strong>
              </button>
            `).join('')}
          </div>
        </div>
        <div id="mc-fb" style="margin-top:12px;"></div>
      </div>
    `;

    container.querySelectorAll('#mc-left .match-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        selectedLeft = btn.dataset.id;
        checkPair();
      });
    });

    container.querySelectorAll('#mc-right .match-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        audio.playClick();
        selectedRight = btn.dataset.id;
        checkPair();
      });
    });
  }

  function checkPair() {
    if (selectedLeft && selectedRight) {
      if (selectedLeft === selectedRight) {
        audio.playCorrect();
        matched.add(selectedLeft);
        score += 25;
        selectedLeft = null;
        selectedRight = null;
        render();
      } else {
        audio.playWrong();
        selectedLeft = null;
        selectedRight = null;
        render();
        const fb = container.querySelector('#mc-fb');
        if (fb) fb.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>Juftlik mos kelmadi. Qayta urinib ko‘ring!</div></div>`;
      }
    } else {
      render();
    }
  }

  render();
}
