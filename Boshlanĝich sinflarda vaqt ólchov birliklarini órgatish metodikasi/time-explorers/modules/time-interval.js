/**
 * Vaqt oralig‘i visual chizig‘i va javob kiritish moduli (TZ §4, 8-hudud)
 */
import { createConversionInput } from './time-conversion.js';

export function createIntervalWorkspace(container, { startTime, endTime, defaultUnit = 'minut', onChange = null } = {}) {
  const timeline = document.createElement('div');
  timeline.className = 'interval-timeline';
  timeline.innerHTML = `
    <div class="interval-timeline__labels">
      <span><i class="fa-solid fa-play" style="color:var(--color-primary)"></i> Boshlanish: ${startTime}</span>
      <span><i class="fa-solid fa-flag-checkered" style="color:var(--color-green)"></i> Tugash: ${endTime}</span>
    </div>
    <div class="interval-timeline__track">
      <div class="interval-timeline__fill" style="width: 100%;"></div>
    </div>
    <p style="font-size:0.88rem;color:var(--color-text-muted);text-align:center;">
      ${startTime} dan ${endTime} gacha o‘tgan vaqtni hisoblang:
    </p>
  `;
  container.appendChild(timeline);

  return createConversionInput(container, { defaultUnit, onChange });
}
