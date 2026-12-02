window.GW = window.GW || {};

GW.gridEngine = {
  /**
   * Renders an interactive grid board.
   * @param {HTMLElement} container
   * @param {Object} opts { rows, cols, targetCells, prefilledCells, interactive, mode, onChange }
   */
  createGrid(container, opts = {}) {
    const {
      rows = 6,
      cols = 8,
      targetCells = [],
      prefilledCells = [],
      interactive = true,
      mode = 'paint', // 'paint' | 'count'
      onChange = null
    } = opts;

    const targetSet = new Set(targetCells.map(([x, y]) => `${x},${y}`));
    const selectedSet = new Set(prefilledCells.map(([x, y]) => `${x},${y}`));

    const wrap = GW.helpers.el('div', { className: 'grid-board-wrap' });
    const board = GW.helpers.el('div', { className: 'grid-board' });
    board.style.gridTemplateColumns = `repeat(${cols}, auto)`;

    const statsBar = GW.helpers.el('div', { className: 'grid-live-stats' });
    const areaBadge = GW.helpers.el('span', { className: 'badge badge--green', text: 'Yuza: 0 katak' });
    const perimBadge = GW.helpers.el('span', { className: 'badge badge--red', text: 'Perimetr: 0 birlik' });
    statsBar.appendChild(areaBadge);
    statsBar.appendChild(perimBadge);

    const updateStats = () => {
      const cells = Array.from(selectedSet).map((s) => s.split(',').map(Number));
      const area = GW.math.calculateGridArea(cells);
      const perim = GW.math.calculateGridPerimeter(cells);
      areaBadge.textContent = `Yuza: ${area} katak`;
      perimBadge.textContent = `Perimetr: ${perim} birlik`;
      if (onChange) onChange({ cells, area, perimeter: perim });
    };

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const key = `${x},${y}`;
        const cell = GW.helpers.el('button', {
          type: 'button',
          className: 'grid-cell',
          'aria-label': `Katak ${x + 1}, ${y + 1}`
        });

        if (targetSet.has(key)) cell.classList.add('grid-cell--target');
        if (selectedSet.has(key)) {
          cell.classList.add('grid-cell--filled');
          cell.textContent = selectedSet.size > 0 ? '✓' : '';
        }

        if (interactive) {
          cell.addEventListener('click', () => {
            if (mode === 'paint-target' && targetSet.size > 0 && !targetSet.has(key)) {
              return;
            }
            if (selectedSet.has(key)) {
              selectedSet.delete(key);
              cell.classList.remove('grid-cell--filled');
              cell.textContent = '';
            } else {
              selectedSet.add(key);
              cell.classList.add('grid-cell--filled');
              cell.textContent = selectedSet.size;
            }
            GW.audio.play('click');
            updateStats();
          });
        }
        board.appendChild(cell);
      }
    }

    wrap.appendChild(board);
    wrap.appendChild(statsBar);
    container.appendChild(wrap);
    updateStats();

    return {
      getCells: () => Array.from(selectedSet).map((s) => s.split(',').map(Number)),
      clear: () => {
        selectedSet.clear();
        board.querySelectorAll('.grid-cell').forEach((c) => {
          c.classList.remove('grid-cell--filled');
          c.textContent = '';
        });
        updateStats();
      }
    };
  }
};
