/**
 * 8-hudud: Geometrik konstruktorlar shahri — SVG shakl qurish laboratoriyasi
 */

export function analyzeDrawnRectangle(start, end, stepPx = 30) {
  const widthSm = Math.round(Math.abs(end.x - start.x) / stepPx);
  const heightSm = Math.round(Math.abs(end.y - start.y) / stepPx);
  return {
    widthSm,
    heightSm,
    perimeter: 2 * (widthSm + heightSm),
    area: widthSm * heightSm,
    isSquare: widthSm > 0 && widthSm === heightSm,
  };
}

export function createInteractiveLab(container, task, onResult) {
  const step = 30;
  const targetA = Math.floor(Math.random() * 4) + 3; // 3–6 sm
  const targetB = Math.floor(Math.random() * 3) + 2; // 2–4 sm
  let dragStart = null;
  let dragEnd = null;
  let drawing = false;

  container.innerHTML = `
    <div class="constructor-wrap">
      <p class="badge badge-purple">
        <i class="fa-solid fa-compass" aria-hidden="true"></i>
        Tomonlari <strong>${targetA} sm va ${targetB} sm</strong> bo‘lgan to‘g‘ri to‘rtburchak chizing
      </p>
      <svg id="con-svg" class="constructor-canvas geo-grid-bg" viewBox="0 0 360 240" aria-label="Geometrik konstruktor maydoni"></svg>
      <div class="constructor-metrics">
        <span class="metric-pill" id="con-dims">O‘lcham: 0 × 0 sm</span>
        <span class="metric-pill" id="con-perim">P = 0 sm | S = 0 sm²</span>
        <button type="button" class="btn btn-success btn-sm" id="con-verify">
          <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Tekshirish
        </button>
      </div>
    </div>
  `;

  const svg = container.querySelector('#con-svg');
  const dimsEl = container.querySelector('#con-dims');
  const perimEl = container.querySelector('#con-perim');

  function snapPoint(e) {
    const rect = svg.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 360;
    const rawY = ((e.clientY - rect.top) / rect.height) * 240;
    return {
      x: Math.max(0, Math.min(360, Math.round(rawX / step) * step)),
      y: Math.max(0, Math.min(240, Math.round(rawY / step) * step)),
    };
  }

  function render() {
    if (!dragStart || !dragEnd) {
      svg.innerHTML = '';
      return;
    }
    const x = Math.min(dragStart.x, dragEnd.x);
    const y = Math.min(dragStart.y, dragEnd.y);
    const w = Math.abs(dragEnd.x - dragStart.x);
    const h = Math.abs(dragEnd.y - dragStart.y);
    const metrics = analyzeDrawnRectangle(dragStart, dragEnd, step);

    svg.innerHTML = `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(67, 97, 238, 0.22)" stroke="#4361EE" stroke-width="3"/>
      <circle cx="${x}" cy="${y}" r="5" fill="#EF476F"/>
      <circle cx="${x + w}" cy="${y}" r="5" fill="#EF476F"/>
      <circle cx="${x}" cy="${y + h}" r="5" fill="#EF476F"/>
      <circle cx="${x + w}" cy="${y + h}" r="5" fill="#EF476F"/>
    `;
    dimsEl.textContent = `O‘lcham: ${metrics.widthSm} × ${metrics.heightSm} sm`;
    perimEl.textContent = `P = ${metrics.perimeter} sm | S = ${metrics.area} sm²`;
  }

  svg.addEventListener('pointerdown', (e) => {
    drawing = true;
    dragStart = snapPoint(e);
    dragEnd = { ...dragStart };
    svg.setPointerCapture(e.pointerId);
    render();
  });

  svg.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    dragEnd = snapPoint(e);
    render();
  });

  svg.addEventListener('pointerup', () => {
    drawing = false;
  });

  container.querySelector('#con-verify').addEventListener('click', () => {
    if (!dragStart || !dragEnd) {
      onResult({ valid: false, reason: 'Avval katakli maydonda shakl chizing.' });
      return;
    }
    const m = analyzeDrawnRectangle(dragStart, dragEnd, step);
    const ok = (m.widthSm === targetA && m.heightSm === targetB) || (m.widthSm === targetB && m.heightSm === targetA);
    onResult({
      valid: ok,
      reason: ok ? '' : `Chizilgan shakl ${m.widthSm} × ${m.heightSm} sm. Talab: ${targetA} × ${targetB} sm.`,
    });
  });
}
