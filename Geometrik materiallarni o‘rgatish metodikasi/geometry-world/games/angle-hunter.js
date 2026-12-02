/**
 * Mini-o‘yin 5: Burchak ovchisi
 */

import { mountMiniGameShell } from './minigame-shell.js';
import { classifyAngle } from '../modules/angles.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'angle-hunter',
    title: 'Burchak ovchisi',
    icon: 'fa-compass-drafting',
    color: '#EF476F',
    durationSec: 60,
    rules: 'Ekranda ko‘rsatilgan burchak turini (O‘tkir, To‘g‘ri yoki O‘tmas) tezda aniqlang.',
    onMountArena(arena, api) {
      const angles = [35, 90, 125, 60, 145, 90, 25, 110];
      let idx = 0;

      function renderRound() {
        if (idx >= angles.length) {
          api.finish();
          return;
        }
        const deg = angles[idx];
        const rad = (deg * Math.PI) / 180;
        const x2 = 130 + 95 * Math.cos(rad);
        const y2 = 130 - 95 * Math.sin(rad);
        const expected = classifyAngle(deg);

        arena.innerHTML = `
          <p class="badge badge-red">Burchak ${idx + 1} / ${angles.length}</p>
          <svg viewBox="0 0 260 150" width="260" height="150">
            <line x1="130" y1="130" x2="225" y2="130" stroke="#4361EE" stroke-width="5" stroke-linecap="round"/>
            <line x1="130" y1="130" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#EF476F" stroke-width="5" stroke-linecap="round"/>
            <circle cx="130" cy="130" r="6" fill="#1F2937"/>
          </svg>
          <div class="chip-group">
            ${['O‘tkir burchak', 'To‘g‘ri burchak', 'O‘tmas burchak'].map((opt) =>
              `<button type="button" class="btn btn-secondary" data-ans="${opt}">${opt}</button>`
            ).join('')}
          </div>
        `;

        arena.querySelectorAll('[data-ans]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.dataset.ans === expected) {
              api.addScore(15);
              idx += 1;
              renderRound();
            } else {
              api.wrongFeedback('Burchak kattaligiga (90° bilan solishtiring) e’tibor bering!');
            }
          });
        });
      }

      renderRound();
    },
  });
}
