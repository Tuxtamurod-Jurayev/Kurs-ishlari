/**
 * 2-hudud: Chiziqlar shahri — Nuqta, kesma, nur va to‘g‘ri chiziq chizish moduli
 */

export function createInteractiveLab(container, task, onResult) {
  const modes = [
    { id: 'segment', label: 'Kesma (2 nuqtani tutashtiring)', minPoints: 2 },
    { id: 'ray', label: 'Nur (1 boshlang‘ich nuqta va yo‘nalish)', minPoints: 2 },
    { id: 'line', label: 'To‘g‘ri chiziq (cheksiz)', minPoints: 2 },
  ];
  const targetMode = modes[Math.floor(Math.random() * modes.length)];
  const points = [];

  container.innerHTML = `
    <div class="constructor-wrap">
      <p class="badge badge-purple">
        <i class="fa-solid fa-pen-ruler" aria-hidden="true"></i>
        Ekranga 2 ta nuqta qo‘yib, <strong>${targetMode.label}</strong> hosil qiling
      </p>
      <svg id="pl-svg" class="constructor-canvas geo-grid-bg" viewBox="0 0 400 240" aria-label="Nuqta va chiziq chizish maydoni"></svg>
      <div class="constructor-metrics">
        <span class="metric-pill" id="pl-count">Nuqtalar: 0 / 2</span>
        <button type="button" class="btn btn-secondary btn-sm" id="pl-clear">
          <i class="fa-solid fa-rotate-right" aria-hidden="true"></i> Tozalash
        </button>
      </div>
    </div>
  `;

  const svg = container.querySelector('#pl-svg');
  const countEl = container.querySelector('#pl-count');

  function render() {
    let html = '';
    if (points.length === 2) {
      const [p1, p2] = points;
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;

      if (targetMode.id === 'segment') {
        html += `<line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="#4361EE" stroke-width="4" stroke-linecap="round"/>`;
      } else if (targetMode.id === 'ray') {
        html += `<line x1="${p1.x}" y1="${p1.y}" x2="${p1.x + ux * 500}" y2="${p1.y + uy * 500}" stroke="#7950D8" stroke-width="4" stroke-linecap="round"/>`;
      } else {
        html += `<line x1="${p1.x - ux * 500}" y1="${p1.y - uy * 500}" x2="${p1.x + ux * 500}" y2="${p1.y + uy * 500}" stroke="#22C55E" stroke-width="4"/>`;
      }
    }
    points.forEach((p, i) => {
      html += `<circle cx="${p.x}" cy="${p.y}" r="7" fill="#EF476F" stroke="#FFFFFF" stroke-width="2"/>`;
      html += `<text x="${p.x + 10}" y="${p.y - 8}" font-size="13" font-weight="800" fill="#1F2937">${String.fromCharCode(65 + i)}</text>`;
    });
    svg.innerHTML = html;
    countEl.textContent = `Nuqtalar: ${points.length} / 2`;
  }

  svg.addEventListener('pointerdown', (e) => {
    if (points.length >= 2) return;
    const rect = svg.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 400);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 240);
    points.push({ x, y });
    render();
    if (points.length === 2) {
      const dist = Math.hypot(points[1].x - points[0].x, points[1].y - points[0].y);
      onResult({
        valid: dist >= 20,
        reason: dist >= 20 ? '' : 'Nuqtalar bir-biriga juda yaqin, uzoqroq qo‘ying.',
      });
    }
  });

  container.querySelector('#pl-clear').addEventListener('click', () => {
    points.length = 0;
    render();
  });

  render();
}
