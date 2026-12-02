/**
 * Mini-o‘yin 8: 3D konstruktor
 * Fazoviy shakllarni berilgan elementlar (yoqlar, qirralar, uchlar) bo‘yicha yig‘ish
 */

import { mountMiniGameShell } from './minigame-shell.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: '3d-constructor',
    title: '3D konstruktor',
    icon: 'fa-cubes',
    color: '#0EA5E9',
    durationSec: 75,
    rules: 'Berilgan yoqlar, qirralar va uchlar soniga mos fazoviy shaklni tanlang va yig‘ing.',
    onMountArena(arena, api) {
      const recipes = [
        { name: 'Kub', faces: 6, edges: 12, vertices: 8, hint: 'Barcha 6 ta yog‘i kvadratdan iborat.' },
        { name: 'Piramida', faces: 5, edges: 8, vertices: 5, hint: 'Asosi to‘rtburchak, yon yoqlari 4 ta uchburchak.' },
        { name: 'Silindr', faces: 3, edges: 2, vertices: 0, hint: '2 ta doira asosi va 1 ta egri sirti bor.' },
        { name: 'Konus', faces: 2, edges: 1, vertices: 1, hint: '1 ta doira asosi va 1 ta uchli cho‘qqisi bor.' },
      ];
      let idx = 0;

      function renderRound() {
        const r = recipes[idx];
        if (!r) {
          api.finish();
          return;
        }
        arena.innerHTML = `
          <p class="badge badge-blue">Topshiriq ${idx + 1} / ${recipes.length}</p>
          <div class="card" style="text-align:center;max-width:420px">
            <p style="font-weight:700;margin-bottom:8px">Qaysi fazoviy shaklning:</p>
            <div class="constructor-metrics">
              <span class="metric-pill">Yoqlari: ${r.faces}</span>
              <span class="metric-pill">Qirralari: ${r.edges}</span>
              <span class="metric-pill">Uchlari: ${r.vertices}</span>
            </div>
            <p style="font-size:13px;color:var(--color-text-gray);margin-top:8px">${r.hint}</p>
          </div>
          <div class="chip-group">
            ${recipes.map((opt) => `<button type="button" class="btn btn-secondary" data-name="${opt.name}">${opt.name}</button>`).join('')}
          </div>
        `;

        arena.querySelectorAll('[data-name]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.dataset.name === r.name) {
              api.addScore(20);
              idx += 1;
              renderRound();
            } else {
              api.wrongFeedback('Elementlar sonini qayta solishtiring!');
            }
          });
        });
      }

      renderRound();
    },
  });
}
