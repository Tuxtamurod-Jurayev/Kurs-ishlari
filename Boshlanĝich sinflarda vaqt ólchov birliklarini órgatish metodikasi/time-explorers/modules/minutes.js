/**
 * 60 bo‘lakli interaktiv minut doirasi (TZ §4, 3-hudud)
 */
export function createMinuteWheel(container, { initialMinutes = 0, onChange = null } = {}) {
  let selectedMinutes = initialMinutes;
  const wrap = document.createElement('div');
  wrap.className = 'minute-wheel-container';

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 260 260');
  svg.setAttribute('class', 'minute-wheel-svg');

  const cx = 130;
  const cy = 130;
  const rOuter = 115;
  const rInner = 52;
  const slices = [];

  for (let i = 0; i < 60; i++) {
    const a1 = ((i * 6) - 90) * (Math.PI / 180);
    const a2 = (((i + 1) * 6) - 90) * (Math.PI / 180);
    const x1 = cx + rOuter * Math.cos(a1);
    const y1 = cy + rOuter * Math.sin(a1);
    const x2 = cx + rOuter * Math.cos(a2);
    const y2 = cy + rOuter * Math.sin(a2);
    const x3 = cx + rInner * Math.cos(a2);
    const y3 = cy + rInner * Math.sin(a2);
    const x4 = cx + rInner * Math.cos(a1);
    const y4 = cy + rInner * Math.sin(a1);

    const path = document.createElementNS(svgNS, 'path');
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${rOuter} ${rOuter} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} L ${x3.toFixed(1)} ${y3.toFixed(1)} A ${rInner} ${rInner} 0 0 0 ${x4.toFixed(1)} ${y4.toFixed(1)} Z`;
    path.setAttribute('d', d);
    path.setAttribute('stroke', '#FFFFFF');
    path.setAttribute('stroke-width', '1');
    path.setAttribute('class', 'minute-slice');
    path.addEventListener('click', () => {
      selectedMinutes = i + 1;
      updateView();
    });
    svg.appendChild(path);
    slices.push(path);
  }

  const centerText = document.createElementNS(svgNS, 'text');
  centerText.setAttribute('x', cx);
  centerText.setAttribute('y', cy);
  centerText.setAttribute('text-anchor', 'middle');
  centerText.setAttribute('dominant-baseline', 'central');
  centerText.setAttribute('font-family', 'Nunito, sans-serif');
  centerText.setAttribute('font-weight', '900');
  centerText.setAttribute('font-size', '22');
  centerText.setAttribute('fill', '#4361EE');
  svg.appendChild(centerText);

  const controls = document.createElement('div');
  controls.className = 'clock-controls-bar';
  controls.innerHTML = `
    <button type="button" class="btn btn--secondary btn--sm" data-delta="-5">−5 min</button>
    <button type="button" class="btn btn--secondary btn--sm" data-delta="-1">−1 min</button>
    <button type="button" class="btn btn--ghost btn--sm" data-delta="1">+1 min</button>
    <button type="button" class="btn btn--ghost btn--sm" data-delta="5">+5 min</button>
  `;
  controls.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-delta]');
    if (!btn) return;
    selectedMinutes = Math.max(0, Math.min(60, selectedMinutes + Number(btn.dataset.delta)));
    updateView();
  });

  function updateView() {
    slices.forEach((s, idx) => {
      s.setAttribute('fill', idx < selectedMinutes ? '#7950D8' : '#E2E8F0');
    });
    centerText.textContent = `${selectedMinutes} min`;
    if (onChange) onChange(selectedMinutes);
  }

  wrap.appendChild(svg);
  wrap.appendChild(controls);
  container.appendChild(wrap);
  updateView();

  return {
    getValue: () => selectedMinutes,
    setValue: (m) => {
      selectedMinutes = Math.max(0, Math.min(60, m));
      updateView();
    }
  };
}
