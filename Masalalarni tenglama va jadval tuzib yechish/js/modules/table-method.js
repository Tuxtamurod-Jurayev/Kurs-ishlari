import { escapeHtml, getIllustrationSvg } from '../utils/helpers.js';
import { shuffle } from '../utils/random.js';
import { validateUserTable } from '../table-validator.js';
import { validateFinalAnswer } from '../answer-validator.js';
import { audio } from '../audio.js';

/**
 * 3-HUDUD: JADVAL USTAXONASI (TZ Section 8)
 * Interactive Table Constructor: choose template, fill cells with tokens, pick operation, calculate.
 */
export function renderTableMethod({ problem, tablesData, container, onSolved, onWrong, compact = false }) {
  const expectedRows = problem.expectedTable?.rows || [['Ma’lumot', 'Qiymat']];
  const templates = tablesData?.templates || [];
  let selectedTemplate = problem.expectedTable?.template || templates[0]?.id || 'two_col_basic';

  const userRows = expectedRows.map((r) => r.map(() => ''));
  let activeCell = { r: 0, c: 0 };

  const allTokens = shuffle([
    ...new Set([
      ...expectedRows.flat(),
      `? ${problem.unit}`.trim(),
      '?'
    ])
  ]);

  const leftColHtml = compact ? '' : `
    <div class="problem-card">
      <div class="problem-meta">
        <span class="badge badge-primary"><i class="fa-solid fa-table-cells-large"></i> ${problem.grade}-sinf • Jadval usuli</span>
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
      <div class="workspace-panel table-builder-wrap">
        <h3><i class="fa-solid fa-table-cells-large"></i> Jadval konstruktori</h3>

        <div>
          <p style="font-size:0.88rem;font-weight:700;color:var(--color-text-muted);margin-bottom:6px;">Jadval shabloni:</p>
          <div class="template-tabs" id="tb-templates">
            ${templates.slice(0, 4).map((t) => `
              <button type="button" class="template-tab ${t.id === selectedTemplate ? 'active' : ''}" data-tpl="${t.id}">
                ${escapeHtml(t.name)}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="table-scroll-container">
          <table class="builder-table" id="tb-table">
            <thead>
              <tr>
                <th>Ko‘rsatkich</th>
                <th>Qiymat / Miqdor</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        </div>

        <div>
          <p style="font-size:0.88rem;font-weight:700;color:var(--color-text-muted);margin-bottom:6px;">
            Katakni tanlang va quyidagi qiymatlardan birini bosing:
          </p>
          <div class="table-token-bank" id="tb-tokens">
            ${allTokens.map((tok) => `
              <button type="button" class="table-token" data-val="${escapeHtml(tok)}">${escapeHtml(tok)}</button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
          <label for="tb-answer" style="font-weight:800;">Yakuniy javob (${escapeHtml(problem.unit)}):</label>
          <input id="tb-answer" type="number" inputmode="numeric" class="answer-input-lg" placeholder="?" style="max-width:150px;">
        </div>

        <div id="tb-feedback"></div>

        <div class="controls-group">
          <button type="button" id="tb-clear-btn" class="btn btn-ghost">
            <i class="fa-solid fa-rotate-right"></i> Tozalash
          </button>
          <button type="button" id="tb-check-btn" class="btn btn-success">
            <i class="fa-solid fa-circle-check"></i> Jadval va javobni tekshirish
          </button>
        </div>
      </div>
    </div>
  `;

  const tbody = container.querySelector('#tb-table tbody');
  const fbBox = container.querySelector('#tb-feedback');
  const ansInput = container.querySelector('#tb-answer');

  const speakBtn = container.querySelector('.btn-speak');
  if (speakBtn) speakBtn.addEventListener('click', () => audio.speakText(problem.text));

  function renderTable() {
    tbody.innerHTML = '';
    userRows.forEach((row, rIdx) => {
      const tr = document.createElement('tr');
      row.forEach((cellVal, cIdx) => {
        const td = document.createElement('td');
        const slot = document.createElement('button');
        slot.type = 'button';
        const isActive = activeCell.r === rIdx && activeCell.c === cIdx;
        slot.className = `table-cell-slot ${cellVal ? 'filled' : ''} ${isActive ? 'active-slot' : ''}`;
        slot.textContent = cellVal || 'Tanlang...';
        slot.addEventListener('click', () => {
          audio.playClick();
          activeCell = { r: rIdx, c: cIdx };
          renderTable();
        });
        td.appendChild(slot);
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
  }

  container.querySelectorAll('#tb-templates .template-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      container.querySelectorAll('#tb-templates .template-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedTemplate = btn.dataset.tpl;
    });
  });

  container.querySelectorAll('#tb-tokens .table-token').forEach((btn) => {
    btn.addEventListener('click', () => {
      audio.playClick();
      userRows[activeCell.r][activeCell.c] = btn.dataset.val;
      // Advance active cell automatically
      if (activeCell.c + 1 < userRows[activeCell.r].length) {
        activeCell.c += 1;
      } else if (activeCell.r + 1 < userRows.length) {
        activeCell = { r: activeCell.r + 1, c: 0 };
      }
      renderTable();
    });
  });

  container.querySelector('#tb-clear-btn').addEventListener('click', () => {
    for (let r = 0; r < userRows.length; r++) {
      for (let c = 0; c < userRows[r].length; c++) userRows[r][c] = '';
    }
    activeCell = { r: 0, c: 0 };
    ansInput.value = '';
    fbBox.innerHTML = '';
    renderTable();
  });

  container.querySelector('#tb-check-btn').addEventListener('click', () => {
    const tblRes = validateUserTable(userRows, problem);
    if (!tblRes.ok) {
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${escapeHtml(tblRes.message)}</div></div>`;
      onWrong(tblRes.message);
      return;
    }
    const ansRes = validateFinalAnswer(ansInput.value, problem.answer);
    if (!ansRes.ok) {
      fbBox.innerHTML = `<div class="feedback-banner error anim-shake"><i class="fa-solid fa-circle-xmark"></i><div>${escapeHtml(ansRes.message)}</div></div>`;
      onWrong(ansRes.message);
      return;
    }
    fbBox.innerHTML = `<div class="feedback-banner success"><i class="fa-solid fa-circle-check"></i><div>Ajoyib! Jadval ham, yakuniy javob ham (${problem.answer} ${escapeHtml(problem.unit)}) to‘g‘ri!</div></div>`;
    onSolved({ method: 'table', detail: `${problem.answer} ${problem.unit}` });
  });

  renderTable();
}
