/**
 * 3-hudud: Burchaklar qal’asi — Burchak tomonini aylantirish moduli
 */

export function classifyAngle(deg) {
  if (deg === 90) return 'To‘g‘ri burchak';
  if (deg < 90) return 'O‘tkir burchak';
  if (deg < 180) return 'O‘tmas burchak';
  return 'Yoyiq burchak';
}

export function createInteractiveLab(container, task, onResult) {
  const targets = [
    { label: 'O‘tkir burchak (< 90°)', check: (d) => d > 5 && d < 90 },
    { label: 'To‘g‘ri burchak (90°)', check: (d) => d === 90 },
    { label: 'O‘tmas burchak (90° < α < 180°)', check: (d) => d > 90 && d < 180 },
  ];
  const target = targets[Math.floor(Math.random() * targets.length)];
  let angleDeg = 45;

  container.innerHTML = `
    <div class="constructor-wrap">
      <p class="badge badge-yellow">
        <i class="fa-solid fa-compass-drafting" aria-hidden="true"></i>
        Slayder yordamida hosil qiling: <strong>${target.label}</strong>
      </p>
      <svg id="angle-svg" viewBox="0 0 320 190" width="320" height="190" aria-label="Interaktiv burchak"></svg>
      <div style="width:100%;max-width:340px;display:flex;flex-direction:column;gap:8px;align-items:center">
        <input type="range" id="angle-slider" min="10" max="170" step="5" value="${angleDeg}" style="width:100%" aria-label="Burchak gradusi">
        <div class="constructor-metrics">
          <span class="metric-pill" id="angle-readout">${angleDeg}° — ${classifyAngle(angleDeg)}</span>
          <button type="button" class="btn btn-success btn-sm" id="angle-check-btn">
            <i class="fa-solid fa-circle-check" aria-hidden="true"></i> Tasdiqlash
          </button>
        </div>
      </div>
    </div>
  `;

  const svg = container.querySelector('#angle-svg');
  const slider = container.querySelector('#angle-slider');
  const readout = container.querySelector('#angle-readout');

  function renderAngle(deg) {
    const cx = 160;
    const cy = 155;
    const r = 110;
    const rad = (deg * Math.PI) / 180;
    const x2 = cx + r * Math.cos(rad);
    const y2 = cy - r * Math.sin(rad);
    const arcR = 36;
    const ax = cx + arcR * Math.cos(rad);
    const ay = cy - arcR * Math.sin(rad);

    svg.innerHTML = `
      <line x1="${cx}" y1="${cy}" x2="${cx + r}" y2="${cy}" stroke="#4361EE" stroke-width="5" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#22C55E" stroke-width="5" stroke-linecap="round"/>
      <path d="M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${ax.toFixed(1)} ${ay.toFixed(1)}" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="${cx}" cy="${cy}" r="7" fill="#EF476F"/>
    `;
    readout.textContent = `${deg}° — ${classifyAngle(deg)}`;
  }

  slider.addEventListener('input', () => {
    angleDeg = Number(slider.value);
    renderAngle(angleDeg);
  });

  container.querySelector('#angle-check-btn').addEventListener('click', () => {
    const ok = target.check(angleDeg);
    onResult({
      valid: ok,
      reason: ok ? '' : `Hozirgi burchak ${angleDeg}° (${classifyAngle(angleDeg)}). Talab: ${target.label}.`,
    });
  });

  renderAngle(angleDeg);
}
