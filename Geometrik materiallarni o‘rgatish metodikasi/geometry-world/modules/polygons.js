/**
 * 4-hudud: Ko‘pburchaklar oroli — Ko‘pburchak yasash va xususiyatlarini tekshirish
 */

export function createInteractiveLab(container, task, onResult) {
  const targets = [
    { name: 'Uchburchak', sides: 3 },
    { name: 'To‘rtburchak', sides: 4 },
    { name: 'Beshburchak', sides: 5 },
    { name: 'Oltiburchak', sides: 6 },
  ];
  const target = targets[Math.floor(Math.random() * targets.length)];
  let currentSides = 3;

  container.innerHTML = `
    <div class="constructor-wrap">
      <p class="badge badge-green">
        <i class="fa-solid fa-draw-polygon" aria-hidden="true"></i>
        Tomonlar sonini o‘zgartirib <strong>${target.name}</strong> (${target.sides} tomon) yasang
      </p>
      <svg id="poly-svg" viewBox="0 0 240 200" width="240" height="200" aria-label="Ko‘pburchak ko‘rinishi"></svg>
      <div class="constructor-metrics">
        <button type="button" class="btn btn-secondary btn-sm" id="poly-minus" aria-label="Tomonni kamaytirish">
          <i class="fa-solid fa-minus" aria-hidden="true"></i>
        </button>
        <span class="metric-pill" id="poly-info">Tomonlar: 3 | Uchlar: 3</span>
        <button type="button" class="btn btn-secondary btn-sm" id="poly-plus" aria-label="Tomonni ko‘paytirish">
          <i class="fa-solid fa-plus" aria-hidden="true"></i>
        </button>
        <button type="button" class="btn btn-success btn-sm" id="poly-verify">
          <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Tekshirish
        </button>
      </div>
    </div>
  `;

  const svg = container.querySelector('#poly-svg');
  const info = container.querySelector('#poly-info');

  function renderPoly(n) {
    const cx = 120;
    const cy = 100;
    const r = 74;
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    const ptsStr = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
    const dots = pts.map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="#EF476F"/>`).join('');
    svg.innerHTML = `<polygon points="${ptsStr}" fill="#E7FAEE" stroke="#22C55E" stroke-width="4" stroke-linejoin="round"/>${dots}`;
    info.textContent = `Tomonlar: ${n} | Uchlar: ${n}`;
  }

  container.querySelector('#poly-minus').addEventListener('click', () => {
    currentSides = Math.max(3, currentSides - 1);
    renderPoly(currentSides);
  });

  container.querySelector('#poly-plus').addEventListener('click', () => {
    currentSides = Math.min(8, currentSides + 1);
    renderPoly(currentSides);
  });

  container.querySelector('#poly-verify').addEventListener('click', () => {
    const ok = currentSides === target.sides;
    onResult({
      valid: ok,
      reason: ok ? '' : `Siz ${currentSides} burchakli shakl yasadingiz, talab: ${target.sides} tomonli ${target.name}.`,
    });
  });

  renderPoly(currentSides);
}
