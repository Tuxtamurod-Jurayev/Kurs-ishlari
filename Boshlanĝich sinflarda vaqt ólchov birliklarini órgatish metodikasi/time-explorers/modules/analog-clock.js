/**
 * Interaktiv analog soat moduli (TZ §4, §7.5)
 * Sichqoncha va sensorli qurilmalarda strelkalarni aylantirish + tugmalar bilan boshqarish.
 */
import { getClockAngles, pad2 } from '../js/time-engine.js';

export function createAnalogClock(container, {
  hours = 3,
  minutes = 0,
  interactive = true,
  showDigital = false,
  onChange = null
} = {}) {
  let currentH = ((hours % 12) + 12) % 12 || 12;
  let currentM = ((minutes % 60) + 60) % 60;

  const wrapper = document.createElement('div');
  wrapper.className = 'clock-widget';

  const clockEl = document.createElement('div');
  clockEl.className = 'analog-clock';

  // Build SVG ticks and numbers
  let ticksSvg = '';
  for (let i = 0; i < 60; i++) {
    const angle = (i * 6) * (Math.PI / 180);
    const isHour = i % 5 === 0;
    const rOuter = 122;
    const rInner = isHour ? 110 : 116;
    const x1 = 140 + rInner * Math.sin(angle);
    const y1 = 140 - rInner * Math.cos(angle);
    const x2 = 140 + rOuter * Math.sin(angle);
    const y2 = 140 - rOuter * Math.cos(angle);
    ticksSvg += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${isHour ? '#1F2937' : '#94A3B8'}" stroke-width="${isHour ? 3 : 1.5}" stroke-linecap="round"/>`;
  }

  let numsSvg = '';
  for (let n = 1; n <= 12; n++) {
    const angle = (n * 30) * (Math.PI / 180);
    const r = 93;
    const x = 140 + r * Math.sin(angle);
    const y = 140 - r * Math.cos(angle);
    numsSvg += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="clock-number">${n}</text>`;
  }

  clockEl.innerHTML = `
    <svg viewBox="0 0 280 280" aria-label="Analog soat">
      <circle cx="140" cy="140" r="130" class="clock-face"/>
      ${ticksSvg}
      ${numsSvg}
      <line id="hand-hour" x1="140" y1="140" x2="140" y2="74" stroke="#4361EE" stroke-width="9" class="clock-hand ${interactive ? 'clock-hand--interactive' : ''}"/>
      <line id="hand-minute" x1="140" y1="140" x2="140" y2="44" stroke="#EF476F" stroke-width="6" class="clock-hand ${interactive ? 'clock-hand--interactive' : ''}"/>
      <circle cx="140" cy="140" r="8" fill="#1F2937"/>
    </svg>
  `;

  wrapper.appendChild(clockEl);

  const digitalEl = document.createElement('div');
  digitalEl.className = 'digital-clock-box';
  if (!showDigital) digitalEl.classList.add('hidden');
  wrapper.appendChild(digitalEl);

  const hourHand = clockEl.querySelector('#hand-hour');
  const minuteHand = clockEl.querySelector('#hand-minute');

  function render() {
    const { hourAngle, minuteAngle } = getClockAngles(currentH, currentM);
    hourHand.setAttribute('transform', `rotate(${hourAngle} 140 140)`);
    minuteHand.setAttribute('transform', `rotate(${minuteAngle} 140 140)`);
    digitalEl.textContent = `${pad2(currentH)}:${pad2(currentM)}`;
    if (onChange) onChange({ hours: currentH, minutes: currentM });
  }

  if (interactive) {
    let dragging = null; // 'hour' | 'minute'
    const svg = clockEl.querySelector('svg');

    function getAngleFromEvent(e) {
      const rect = svg.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      let deg = Math.atan2(clientX - cx, -(clientY - cy)) * (180 / Math.PI);
      if (deg < 0) deg += 360;
      return deg;
    }

    function startDrag(target, e) {
      e.preventDefault();
      dragging = target;
    }

    hourHand.addEventListener('mousedown', (e) => startDrag('hour', e));
    hourHand.addEventListener('touchstart', (e) => startDrag('hour', e), { passive: false });
    minuteHand.addEventListener('mousedown', (e) => startDrag('minute', e));
    minuteHand.addEventListener('touchstart', (e) => startDrag('minute', e), { passive: false });

    const onMove = (e) => {
      if (!dragging) return;
      if (e.cancelable) e.preventDefault();
      const deg = getAngleFromEvent(e);
      if (dragging === 'minute') {
        const mins = Math.round(deg / 6) % 60;
        currentM = Math.round(mins / 5) * 5 % 60;
      } else {
        let hr = Math.round(deg / 30) % 12;
        if (hr === 0) hr = 12;
        currentH = hr;
      }
      render();
    };

    const onEnd = () => {
      dragging = null;
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('mouseup', onEnd);
    window.addEventListener('touchend', onEnd);

    // Accessible step buttons for precise mobile & keyboard control
    const controls = document.createElement('div');
    controls.className = 'clock-controls-bar';
    controls.innerHTML = `
      <button type="button" class="btn btn--secondary btn--sm" data-act="h-minus">−1 soat</button>
      <button type="button" class="btn btn--secondary btn--sm" data-act="h-plus">+1 soat</button>
      <button type="button" class="btn btn--ghost btn--sm" data-act="m-minus">−5 min</button>
      <button type="button" class="btn btn--ghost btn--sm" data-act="m-plus">+5 min</button>
    `;
    controls.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === 'h-plus') currentH = (currentH % 12) + 1;
      if (act === 'h-minus') currentH = ((currentH - 2 + 12) % 12) + 1;
      if (act === 'm-plus') currentM = (currentM + 5) % 60;
      if (act === 'm-minus') currentM = (currentM - 5 + 60) % 60;
      render();
    });
    wrapper.appendChild(controls);
  }

  container.appendChild(wrapper);
  render();

  return {
    getValue: () => ({ hours: currentH, minutes: currentM }),
    setValue: (h, m) => {
      currentH = ((h % 12) + 12) % 12 || 12;
      currentM = ((m % 60) + 60) % 60;
      render();
    }
  };
}
