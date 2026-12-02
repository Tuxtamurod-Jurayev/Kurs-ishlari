/**
 * Mini-o‘yin 1: Shakllarni juftlashtir
 */

import { mountMiniGameShell } from './minigame-shell.js';

const PAIRS = [
  { id: 'circle', name: 'Doira', svg: '<circle cx="24" cy="24" r="18" fill="#4361EE"/>' },
  { id: 'triangle', name: 'Uchburchak', svg: '<polygon points="24,4 4,42 44,42" fill="#FFC857"/>' },
  { id: 'square', name: 'Kvadrat', svg: '<rect x="6" y="6" width="36" height="36" rx="4" fill="#22C55E"/>' },
  { id: 'pentagon', name: 'Beshburchak', svg: '<polygon points="24,4 44,18 36,42 12,42 4,18" fill="#F59E0B"/>' },
  { id: 'hexagon', name: 'Oltiburchak', svg: '<polygon points="24,4 42,14 42,34 24,44 6,34 6,14" fill="#EC4899"/>' },
  { id: 'rectangle', name: 'To‘g‘ri to‘rtburchak', svg: '<rect x="4" y="12" width="40" height="24" rx="3" fill="#7950D8"/>' },
];

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'shape-matching',
    title: 'Shakllarni juftlashtir',
    icon: 'fa-clone',
    color: '#4361EE',
    durationSec: 60,
    rules: 'Chap tarafdagi shakl tasvirini o‘ng tarafdagi to‘g‘ri nomi bilan juftlashtiring.',
    onMountArena(arena, api) {
      const left = [...PAIRS].sort(() => Math.random() - 0.5);
      const right = [...PAIRS].sort(() => Math.random() - 0.5);
      let selLeft = null;
      let selRight = null;
      let matched = 0;

      arena.innerHTML = `
        <div class="matching-grid">
          <div style="display:flex;flex-direction:column;gap:10px" id="sm-left">
            ${left.map((p) => `<button type="button" class="match-tile" data-side="L" data-id="${p.id}"><svg viewBox="0 0 48 48" width="40" height="40">${p.svg}</svg></button>`).join('')}
          </div>
          <div style="display:flex;flex-direction:column;gap:10px" id="sm-right">
            ${right.map((p) => `<button type="button" class="match-tile" data-side="R" data-id="${p.id}">${p.name}</button>`).join('')}
          </div>
        </div>
      `;

      function tryPair() {
        if (!selLeft || !selRight) return;
        if (selLeft.dataset.id === selRight.dataset.id) {
          selLeft.classList.remove('is-selected');
          selRight.classList.remove('is-selected');
          selLeft.classList.add('is-matched');
          selRight.classList.add('is-matched');
          api.addScore(15);
          matched += 1;
          if (matched === PAIRS.length) api.finish();
        } else {
          api.wrongFeedback('Mos kelmadi!');
          selLeft.classList.remove('is-selected');
          selRight.classList.remove('is-selected');
        }
        selLeft = null;
        selRight = null;
      }

      arena.querySelectorAll('.match-tile').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (btn.classList.contains('is-matched')) return;
          if (btn.dataset.side === 'L') {
            arena.querySelectorAll('[data-side="L"]').forEach((b) => b.classList.remove('is-selected'));
            selLeft = btn;
          } else {
            arena.querySelectorAll('[data-side="R"]').forEach((b) => b.classList.remove('is-selected'));
            selRight = btn;
          }
          btn.classList.add('is-selected');
          tryPair();
        });
      });
    },
  });
}
