/**
 * Mini-o‘yin 9: Geometrik labirint
 * Faqat geometrik shartlarni yechib eshiklarni ochish orqali chiqishga yetib borish
 */

import { mountMiniGameShell } from './minigame-shell.js';
import { openModal } from '../js/accessibility.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'geometry-maze',
    title: 'Geometrik labirint',
    icon: 'fa-route',
    color: '#8B5CF6',
    durationSec: 100,
    rules: 'Yo‘nalish tugmalari yordamida yashil chiqishga boring. Sariq darvoza geometrik savolga to‘g‘ri javob berganda ochiladi!',
    onMountArena(arena, api) {
      // 0 = yo‘l, 1 = devor, 2 = darvoza, 3 = chiqish
      const map = [
        [0, 0, 1, 0, 0, 0],
        [1, 0, 1, 0, 1, 0],
        [0, 0, 2, 0, 1, 0],
        [0, 1, 1, 0, 2, 0],
        [0, 0, 0, 0, 1, 3],
      ];
      let pos = { r: 0, c: 0 };
      const gateQuestions = {
        '2,2': { q: 'Kvadratning nechta tomoni bor?', a: '4' },
        '3,4': { q: 'To‘g‘ri burchak necha gradus?', a: '90' },
      };

      function renderMaze() {
        arena.innerHTML = `
          <div class="maze-grid" style="grid-template-columns:repeat(6, 1fr)">
            ${map.map((row, r) => row.map((cell, c) => {
              const isPlayer = pos.r === r && pos.c === c;
              let cls = 'maze-path';
              let icon = '';
              if (cell === 1) cls = 'maze-wall';
              else if (cell === 2) { cls = 'maze-gate'; icon = '<i class="fa-solid fa-lock"></i>'; }
              else if (cell === 3) { cls = 'maze-exit'; icon = '<i class="fa-solid fa-flag-checkered"></i>'; }
              if (isPlayer) { cls = 'maze-player'; icon = '<i class="fa-solid fa-person-walking"></i>'; }
              return `<div class="maze-cell ${cls}">${icon}</div>`;
            }).join('')).join('')}
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,48px);gap:6px">
            <span></span>
            <button type="button" class="btn btn-secondary btn-sm" data-dir="-1,0" aria-label="Yuqoriga"><i class="fa-solid fa-arrow-up"></i></button>
            <span></span>
            <button type="button" class="btn btn-secondary btn-sm" data-dir="0,-1" aria-label="Chapga"><i class="fa-solid fa-arrow-left"></i></button>
            <button type="button" class="btn btn-secondary btn-sm" data-dir="1,0" aria-label="Pastga"><i class="fa-solid fa-arrow-down"></i></button>
            <button type="button" class="btn btn-secondary btn-sm" data-dir="0,1" aria-label="O‘ngga"><i class="fa-solid fa-arrow-right"></i></button>
          </div>
        `;

        arena.querySelectorAll('[data-dir]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const [dr, dc] = btn.dataset.dir.split(',').map(Number);
            const nr = pos.r + dr;
            const nc = pos.c + dc;
            if (nr < 0 || nr >= map.length || nc < 0 || nc >= map[0].length) return;
            if (map[nr][nc] === 1) {
              api.wrongFeedback('Devor!');
              return;
            }
            if (map[nr][nc] === 2) {
              const gq = gateQuestions[`${nr},${nc}`];
              openModal({
                title: 'Darvozani ochish',
                icon: 'fa-lock',
                bodyHtml: `<p>${gq.q}</p><input type="number" id="maze-ans" class="answer-input" placeholder="Javob">`,
                buttons: [{
                  label: 'Ochish',
                  icon: 'fa-key',
                  onClick: () => {
                    const v = document.getElementById('maze-ans')?.value.trim();
                    if (v === gq.a) {
                      map[nr][nc] = 0;
                      pos = { r: nr, c: nc };
                      api.addScore(25);
                      renderMaze();
                    } else {
                      api.wrongFeedback('Noto‘g‘ri javob, darvoza yopiq!');
                    }
                  },
                }],
              });
              return;
            }
            pos = { r: nr, c: nc };
            if (map[nr][nc] === 3) {
              api.addScore(30);
              api.finish();
              return;
            }
            renderMaze();
          });
        });
      }

      renderMaze();
    },
  });
}
