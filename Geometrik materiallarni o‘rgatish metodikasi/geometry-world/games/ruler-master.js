/**
 * Mini-o‘yin 6: O‘lchov ustasi
 */

import { mountMiniGameShell } from './minigame-shell.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'ruler-master',
    title: 'O‘lchov ustasi',
    icon: 'fa-ruler',
    color: '#EC4899',
    durationSec: 75,
    rules: 'Kesma uzunligini chizg‘ich shkalasiga qarab santimetrda aniqlang.',
    onMountArena(arena, api) {
      const lengths = [3, 5, 7, 4, 8, 6];
      let idx = 0;

      function renderRound() {
        if (idx >= lengths.length) {
          api.finish();
          return;
        }
        const target = lengths[idx];
        const pxPerCm = 30;
        const offset = 20;

        arena.innerHTML = `
          <p class="badge badge-purple">Kesma ${idx + 1} / ${lengths.length}</p>
          <svg viewBox="0 0 340 95" width="100%" style="max-width:380px">
            <line x1="${offset}" y1="22" x2="${offset + target * pxPerCm}" y2="22" stroke="#4361EE" stroke-width="6" stroke-linecap="round"/>
            <circle cx="${offset}" cy="22" r="5" fill="#EF476F"/>
            <circle cx="${offset + target * pxPerCm}" cy="22" r="5" fill="#EF476F"/>
            <rect x="8" y="42" width="320" height="44" rx="5" fill="#FFC857" stroke="#D97706" stroke-width="2"/>
            ${Array.from({ length: 11 }, (_, cm) => {
              const x = offset + cm * pxPerCm;
              return `<line x1="${x}" y1="42" x2="${x}" y2="62" stroke="#1F2937" stroke-width="2"/><text x="${x - 3}" y="78" font-size="11" font-weight="700" fill="#1F2937">${cm}</text>`;
            }).join('')}
          </svg>
          <div class="answer-input-row">
            <input type="number" id="rm-val" class="answer-input" min="1" max="12" placeholder="sm" aria-label="Uzunlik sm">
            <button type="button" class="btn btn-primary btn-sm" id="rm-ok">Tekshirish</button>
          </div>
        `;

        arena.querySelector('#rm-ok').addEventListener('click', () => {
          const val = Number(arena.querySelector('#rm-val').value);
          if (val === target) {
            api.addScore(15);
            idx += 1;
            renderRound();
          } else {
            api.wrongFeedback('Chizg‘ichdagi oxirgi nuqta raqamiga qarang.');
          }
        });
      }

      renderRound();
    },
  });
}
