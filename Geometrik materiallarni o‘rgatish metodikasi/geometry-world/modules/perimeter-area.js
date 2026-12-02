/**
 * 7-hudud: Perimetr va yuza shahri — Katakli maydon moduli
 * Matematik qoida (TZ 13): Ichki umumiy qirralar tashqi perimetrga qo‘shilmaydi!
 */

export function computeGridMetrics(activeSet, cols) {
  let area = activeSet.size;
  let perimeter = 0;
  activeSet.forEach((idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const neighbors = [
      r > 0 ? (r - 1) * cols + c : -1,
      (r + 1) * cols + c,
      c > 0 ? r * cols + (c - 1) : -1,
      c < cols - 1 ? r * cols + (c + 1) : -1,
    ];
    neighbors.forEach((nIdx) => {
      if (!activeSet.has(nIdx)) perimeter += 1;
    });
  });
  return { area, perimeter };
}

export function createInteractiveLab(container, task, onResult) {
  const cols = 8;
  const rows = 5;
  const targetArea = Math.floor(Math.random() * 6) + 4; // 4–9 sm²
  const active = new Set();

  container.innerHTML = `
    <div class="constructor-wrap">
      <p class="badge badge-green">
        <i class="fa-solid fa-table-cells" aria-hidden="true"></i>
        Kataklarni bosib, yuzasi <strong>${targetArea} sm²</strong> bo‘lgan shakl tuzing
      </p>
      <div id="pa-grid" class="grid-cells" style="grid-template-columns:repeat(${cols}, 30px)"></div>
      <div class="constructor-metrics">
        <span class="metric-pill" id="pa-area">Yuza (S): 0 sm²</span>
        <span class="metric-pill" id="pa-perim">Perimetr (P): 0 sm</span>
        <button type="button" class="btn btn-success btn-sm" id="pa-check">
          <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Tekshirish
        </button>
      </div>
    </div>
  `;

  const gridEl = container.querySelector('#pa-grid');
  const areaEl = container.querySelector('#pa-area');
  const perimEl = container.querySelector('#pa-perim');

  for (let i = 0; i < cols * rows; i++) {
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = 'grid-cell';
    cell.setAttribute('aria-label', `Katak ${i + 1}`);
    cell.addEventListener('click', () => {
      if (active.has(i)) active.delete(i);
      else active.add(i);
      cell.classList.toggle('is-active', active.has(i));
      const { area, perimeter } = computeGridMetrics(active, cols);
      areaEl.textContent = `Yuza (S): ${area} sm²`;
      perimEl.textContent = `Perimetr (P): ${perimeter} sm`;
    });
    gridEl.appendChild(cell);
  }

  container.querySelector('#pa-check').addEventListener('click', () => {
    const { area } = computeGridMetrics(active, cols);
    const ok = area === targetArea;
    onResult({ valid: ok, reason: ok ? '' : `Hozirgi yuza ${area} sm², talab: ${targetArea} sm².` });
  });
}
