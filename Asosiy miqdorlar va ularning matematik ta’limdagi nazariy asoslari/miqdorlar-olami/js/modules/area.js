/**
 * area.js — 6. Yuza moduli («Geometrik bog‘» — katakli maydon)
 */
window.AreaModule = (function () {
  function renderGrid(container, options = {}) {
    const isTask = typeof options.targetCells === 'number';
    const cols = 6;
    const rows = 5;
    const total = cols * rows;
    const filled = new Set();

    container.innerHTML = `
      <div class="area-grid-wrap">
        <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center;">
          <span class="badge badge-purple">Bo‘yalgan kataklar: <strong id="area-count">0 cm²</strong></span>
          ${isTask ? `<span class="badge badge-blue">Maqsad: ${options.targetCells} cm²</span>` : ''}
          <button type="button" id="area-clear-btn" class="btn btn-outline"><i class="fa-solid fa-eraser"></i> Tozalash</button>
          ${isTask ? `<button type="button" id="area-check-btn" class="btn btn-primary"><i class="fa-solid fa-check"></i> Tekshirish</button>` : ''}
        </div>

        <div id="area-grid" class="area-grid" style="grid-template-columns: repeat(${cols}, auto);">
          ${Array.from({ length: total }, (_, i) => `<button type="button" class="area-cell" data-idx="${i}" aria-label="Katak ${i + 1}"></button>`).join('')}
        </div>
      </div>
    `;

    const countEl = container.querySelector('#area-count');

    function updateCount() {
      countEl.textContent = `${filled.size} cm²`;
    }

    container.querySelectorAll('.area-cell').forEach(cell => {
      cell.addEventListener('click', () => {
        const idx = cell.dataset.idx;
        if (filled.has(idx)) {
          filled.delete(idx);
          cell.classList.remove('filled');
        } else {
          filled.add(idx);
          cell.classList.add('filled');
        }
        window.AudioManager.click();
        updateCount();
      });
    });

    container.querySelector('#area-clear-btn').addEventListener('click', () => {
      filled.clear();
      container.querySelectorAll('.area-cell').forEach(c => c.classList.remove('filled'));
      updateCount();
    });

    const checkBtn = container.querySelector('#area-check-btn');
    if (checkBtn && options.onSubmit) {
      checkBtn.addEventListener('click', () => {
        options.onSubmit({ isCorrect: filled.size === options.targetCells, value: filled.size });
      });
    }
  }

  return {
    renderLab: (container) => renderGrid(container, {}),
    renderTask: (container, question, onSubmit) => renderGrid(container, {
      targetCells: question.targetCells,
      onSubmit
    })
  };
})();
