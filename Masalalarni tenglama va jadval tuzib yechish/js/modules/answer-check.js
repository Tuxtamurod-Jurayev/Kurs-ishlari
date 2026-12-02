import { escapeHtml } from '../utils/helpers.js';
import { shuffle } from '../utils/random.js';
import { validateFinalAnswer } from '../answer-validator.js';
import { audio } from '../audio.js';

/**
 * 6-HUDUD: TEKSHIRUV MARKAZI (TZ Section 11)
 * "Xatoni aniqlang": spot the wrong step in a worked solution and fix it.
 */
export function renderAnswerCheck({ errorCase, container, onSolved, onWrong }) {
  let selectedStepIdx = null;

  const fixOptions = shuffle([
    errorCase.correctStep,
    errorCase.wrongSteps[errorCase.errorIndex],
    `x = ${errorCase.correctAnswer + 5}`
  ]);
  let selectedFix = null;

  container.innerHTML = `
    <div class="gameplay-shell">
      <div class="problem-card">
        <div class="problem-meta">
          <span class="badge badge-danger"><i class="fa-solid fa-magnifying-glass-chart"></i> Xatoni aniqlang</span>
        </div>
        <p class="problem-text">${escapeHtml(errorCase.problemText)}</p>
        <div class="eq-step-box">
          <div style="font-weight:800;color:var(--color-primary);">Tuzilgan tenglama:</div>
          <div class="eq-preview-text">${escapeHtml(errorCase.equation)}</div>
        </div>
      </div>

      <div class="workspace-panel">
        <h3><i class="fa-solid fa-bug"></i> 1-qadam: Qaysi qatorda xato bor?</h3>
        <div class="choice-grid" id="err-step-choices">
          ${errorCase.wrongSteps.map((st, idx) => `
            <button type="button" class="choice-btn" data-idx="${idx}">
              <i class="fa-solid fa-code"></i>
              <span>${idx + 1}-qator: <strong>${escapeHtml(st)}</strong></span>
            </button>
          `).join('')}
        </div>

        <h3><i class="fa-solid fa-wrench"></i> 2-qadam: To‘g‘ri yechim qadamini tanlang</h3>
        <div class="choice-grid" id="err-fix-choices">
          ${fixOptions.map((opt) => `
            <button type="button" class="choice-btn" data-fix="${escapeHtml(opt)}">
              <i class="fa-solid fa-check"></i>
              <span>${escapeHtml(opt)}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <label for="err-ans" style="font-weight:800;">To‘g‘ri javob x =</label>
          <input id="err-ans" type="number" inputmode="numeric" class="answer-input-lg" placeholder="?" style="max-width:140px;">
        </div>

        <div id="err-feedback"></div>

        <button type="button" id="err-check-btn" class="btn btn-success" disabled>
          <i class="fa-solid fa-circle-check"></i> Tekshirish
        </button>
      </div>
    </div>
  `;

  const checkBtn = container.querySelector('#err-check-btn');
  const ansInput = container.querySelector('#err-ans');
  const fbBox = container.querySelector('#err-feedback');

  function updateBtn() {
    checkBtn.disabled = !(selectedStepIdx !== null && selectedFix !== null && ansInput.value.trim() !== '');
  }

  container.querySelectorAll('#err-step-choices .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      container.querySelectorAll('#err-step-choices .choice-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedStepIdx = Number(btn.dataset.idx);
      updateBtn();
    });
  });

  container.querySelectorAll('#err-fix-choices .choice-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      container.querySelectorAll('#err-fix-choices .choice-btn').forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedFix = btn.dataset.fix;
      updateBtn();
    });
  });

  ansInput.addEventListener('input', updateBtn);

  checkBtn.addEventListener('click', () => {
    if (selectedStepIdx !== errorCase.errorIndex) {
      const msg = 'Xato boshqa qatorda joylashgan. Tenglamani yechish qoidasini tekshiring.';
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${msg}</div></div>`;
      onWrong(msg);
      return;
    }
    if (selectedFix !== errorCase.correctStep) {
      const msg = 'To‘g‘ri yechim qadami boshqacha bo‘ladi. Amalni tekshiring.';
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${msg}</div></div>`;
      onWrong(msg);
      return;
    }
    const ansRes = validateFinalAnswer(ansInput.value, errorCase.correctAnswer);
    if (!ansRes.ok) {
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${escapeHtml(ansRes.message)}</div></div>`;
      onWrong(ansRes.message);
      return;
    }
    fbBox.innerHTML = `<div class="feedback-banner success"><i class="fa-solid fa-circle-check"></i><div>Ajoyib detektiv! ${escapeHtml(errorCase.explanation)}</div></div>`;
    onSolved({ method: 'error', detail: 'Xato tuzatildi' });
  });
}
