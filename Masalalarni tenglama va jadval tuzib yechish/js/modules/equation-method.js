import { escapeHtml, getIllustrationSvg } from '../utils/helpers.js';
import { extractNumbers } from '../utils/math.js';
import { validateUserEquation } from '../equation-validator.js';
import { validateFinalAnswer } from '../answer-validator.js';
import { verifyEquation } from '../math-parser.js';
import { audio } from '../audio.js';

/**
 * 4-HUDUD: TENGLAMALAR QAL'ASI (TZ Section 9)
 * Build equation with blocks (numbers, x, +, -, ×, ÷, =, (, )), solve for x, and verify.
 */
export function renderEquationMethod({ problem, container, onSolved, onWrong, compact = false }) {
  const nums = [...new Set(extractNumbers(problem.text))];
  const blocks = [];

  const leftColHtml = compact ? '' : `
    <div class="problem-card">
      <div class="problem-meta">
        <span class="badge badge-primary"><i class="fa-solid fa-chess-rook"></i> ${problem.grade}-sinf • Tenglama usuli</span>
        <button type="button" class="btn btn-ghost btn-speak" style="min-height:44px;padding:6px 14px;">
          <i class="fa-solid fa-volume-high"></i> Tinglash
        </button>
      </div>
      <div class="problem-illustration">${getIllustrationSvg(problem.illustration)}</div>
      <p class="problem-text">${escapeHtml(problem.text)}</p>
    </div>
  `;

  container.innerHTML = `
    <div class="${compact ? '' : 'gameplay-shell'}">
      ${leftColHtml}
      <div class="workspace-panel equation-builder-wrap">
        <h3><i class="fa-solid fa-equals"></i> Tenglama konstruktori</h3>

        <div class="equation-tray" id="eq-tray">
          <span class="equation-placeholder">Bloklarni bosib tenglama tuzing (masalan: x + 8 = 20)</span>
        </div>

        <div class="eq-palette" id="eq-palette">
          ${nums.map((n) => `<button type="button" class="eq-block eq-block-num" data-tok="${n}">${n}</button>`).join('')}
          <button type="button" class="eq-block eq-block-var" data-tok="x">x</button>
          <button type="button" class="eq-block eq-block-op" data-tok="+">+</button>
          <button type="button" class="eq-block eq-block-op" data-tok="-">-</button>
          <button type="button" class="eq-block eq-block-op" data-tok="×">×</button>
          <button type="button" class="eq-block eq-block-op" data-tok="÷">÷</button>
          <button type="button" class="eq-block eq-block-eq" data-tok="=">=</button>
          <button type="button" class="eq-block eq-block-op" data-tok="(">(</button>
          <button type="button" class="eq-block eq-block-op" data-tok=")">)</button>
        </div>

        <div class="eq-step-box">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
            <label for="eq-x-input" style="font-weight:800;">Noma’lum x =</label>
            <input id="eq-x-input" type="number" inputmode="numeric" class="answer-input-lg" placeholder="?" style="max-width:150px;">
            <span style="font-weight:700;color:var(--color-text-muted);">${escapeHtml(problem.unit)}</span>
          </div>
          <div id="eq-verify-preview" style="font-size:0.9rem;color:var(--color-text-muted);font-weight:700;"></div>
        </div>

        <div id="eq-feedback"></div>

        <div class="controls-group">
          <button type="button" id="eq-backspace-btn" class="btn btn-ghost">
            <i class="fa-solid fa-delete-left"></i> Oxirgisini o‘chirish
          </button>
          <button type="button" id="eq-clear-btn" class="btn btn-ghost">
            <i class="fa-solid fa-rotate-right"></i> Tozalash
          </button>
          <button type="button" id="eq-check-btn" class="btn btn-success">
            <i class="fa-solid fa-circle-check"></i> Tenglama va javobni tekshirish
          </button>
        </div>
      </div>
    </div>
  `;

  const tray = container.querySelector('#eq-tray');
  const xInput = container.querySelector('#eq-x-input');
  const preview = container.querySelector('#eq-verify-preview');
  const fbBox = container.querySelector('#eq-feedback');

  const speakBtn = container.querySelector('.btn-speak');
  if (speakBtn) speakBtn.addEventListener('click', () => audio.speakText(problem.text));

  function renderTray() {
    if (blocks.length === 0) {
      tray.innerHTML = '<span class="equation-placeholder">Bloklarni bosib tenglama tuzing (masalan: x + 8 = 20)</span>';
      preview.textContent = '';
      return;
    }
    tray.innerHTML = '';
    blocks.forEach((tok, idx) => {
      const cls = tok === 'x' ? 'eq-block-var' : tok === '=' ? 'eq-block-eq' : '+-×÷()'.includes(tok) ? 'eq-block-op' : 'eq-block-num';
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `eq-block ${cls}`;
      b.textContent = tok;
      b.title = 'Olib tashlash uchun bosing';
      b.addEventListener('click', () => {
        audio.playClick();
        blocks.splice(idx, 1);
        renderTray();
      });
      tray.appendChild(b);
    });
    updateSubstitutionPreview();
  }

  function updateSubstitutionPreview() {
    const eqStr = blocks.join(' ');
    const val = Number(xInput.value);
    if (xInput.value !== '' && Number.isFinite(val) && eqStr.includes('=')) {
      const sub = eqStr.replace(/x/g, String(val));
      const res = verifyEquation(eqStr, val);
      preview.textContent = res.valid
        ? `Tekshirish: ${sub} (Tenglik to‘g‘ri!)`
        : `Tekshirish: ${sub} (Tenglik bajarilmadi)`;
    } else {
      preview.textContent = '';
    }
  }

  container.querySelectorAll('#eq-palette .eq-block').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      blocks.push(btn.dataset.tok);
      renderTray();
    });
  });

  xInput.addEventListener('input', updateSubstitutionPreview);

  container.querySelector('#eq-backspace-btn').addEventListener('click', () => {
    blocks.pop();
    renderTray();
  });

  container.querySelector('#eq-clear-btn').addEventListener('click', () => {
    blocks.length = 0;
    xInput.value = '';
    fbBox.innerHTML = '';
    renderTray();
  });

  container.querySelector('#eq-check-btn').addEventListener('click', () => {
    const eqStr = blocks.join('');
    const eqRes = validateUserEquation(eqStr, problem);
    if (!eqRes.ok) {
      tray.classList.add('error-tray');
      setTimeout(() => tray.classList.remove('error-tray'), 700);
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${escapeHtml(eqRes.message)}</div></div>`;
      onWrong(eqRes.message);
      return;
    }

    const ansRes = validateFinalAnswer(xInput.value, problem.answer);
    if (!ansRes.ok) {
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${escapeHtml(ansRes.message)}</div></div>`;
      onWrong(ansRes.message);
      return;
    }

    fbBox.innerHTML = `<div class="feedback-banner success"><i class="fa-solid fa-circle-check"></i><div>Barakalla! Tenglama (${escapeHtml(blocks.join(' '))}) va yechim x = ${problem.answer} ${escapeHtml(problem.unit)} to‘g‘ri!</div></div>`;
    onSolved({ method: 'equation', detail: `x = ${problem.answer}` });
  });
}
