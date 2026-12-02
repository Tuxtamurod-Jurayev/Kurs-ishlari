/**
 * Mini-o‘yin 7: Perimetr va yuza siri
 */

import { mountMiniGameShell } from './minigame-shell.js';
import { computeGridMetrics } from '../modules/perimeter-area.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'perimeter-area',
    title: 'Perimetr va yuza siri',
    icon: 'fa-calculator',
    color: '#10B981',
    durationSec: 90,
    rules: 'Katakli maydonda berilgan perimetr va yuza talabiga mos shakl quring.',
    onMountArena(arena, api) {
      const challenges = [
        { area: 4, perimeter: 8, text: 'Yuza S = 4 sm² va Perimetr P = 8 sm bo‘lgan shakl quring' },
        { area: 6, perimeter: 10, text: 'Yuza S = 6 sm² va Perimetr P = 10 sm bo‘lgan shakl quring' },
        { area: 4, perimeter: 10, text: 'Yuza S = 4 sm² va Perimetr P = 10 sm bo‘lgan shakl quring' },
      ];
      let round = 0;

      function renderRound() {
        const ch = challenges[round];
        if (!ch) {
          api.finish();
          return;
        }
        const cols = 6;
        const rows = 4;
        const active = new Set();

        arena.innerHTML = `
          <p class="badge badge-green">${round + 1}/${challenges.length}: <strong>${ch.text}</strong></p>
          <div id="mg-pa-grid" class="grid-cells" style="grid-template-columns:repeat(${cols}, 32px)"></div>
          <div class="constructor-metrics">
            <span class="metric-pill" id="mg-pa-s">S = 0 sm²</span>
            <span class="metric-pill" id="mg-pa-p">P = 0 sm</span>
            <button type="button" class="btn btn-success btn-sm" id="mg-pa-check">Tekshirish</button>
          </div>
        `;

        const grid = arena.querySelector('#mg-pa-grid');
        const sEl = arena.querySelector('#mg-pa-s');
        const pEl = arena.querySelector('#mg-pa-p');

        for (let i = 0; i < cols * rows; i++) {
          const cell = document.createElement('button');
          cell.type = 'button';
          cell.className = 'grid-cell';
          cell.addEventListener('click', () => {
            if (active.has(i)) active.delete(i);
            else active.add(i);
            cell.classList.toggle('is-active', active.has(i));
            const m = computeGridMetrics(active, cols);
            sEl.textContent = `S = ${m.area} sm²`;
            pEl.textContent = `P = ${m.perimeter} sm`;
          });
          grid.appendChild(cell);
        }

        arena.querySelector('#mg-pa-check').addEventListener('click', () => {
          const m = computeGridMetrics(active, cols);
          if (m.area === ch.area && m.perimeter === ch.perimeter) {
            api.addScore(25);
            round += 1;
            renderRound();
          } else {
            api.wrongFeedback(`Hozirgi natija: S=${m.area}, P=${m.perimeter}. Talab: S=${ch.area}, P=${ch.perimeter}.`);
          }
        });
      }

      renderRound();
    },
  });
}
