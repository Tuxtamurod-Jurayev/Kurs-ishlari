/**
 * Mini-o‘yin 4: Shakllarni saralash
 */

import { mountMiniGameShell } from './minigame-shell.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'shape-sorting',
    title: 'Shakllarni saralash',
    icon: 'fa-layer-group',
    color: '#F59E0B',
    durationSec: 60,
    rules: 'Har bir shaklning tomonlari soniga qarab to‘g‘ri savatchaga joylashtiring.',
    onMountArena(arena, api) {
      const items = [
        { name: 'Uchburchak', group: '3' },
        { name: 'Kvadrat', group: '4' },
        { name: 'Doira', group: '0' },
        { name: 'To‘g‘ri to‘rtburchak', group: '4' },
        { name: 'Beshburchak', group: '5+' },
        { name: 'Oltiburchak', group: '5+' },
      ].sort(() => Math.random() - 0.5);

      let current = 0;

      function renderItem() {
        const item = items[current];
        if (!item) {
          api.finish();
          return;
        }
        arena.innerHTML = `
          <p class="badge badge-yellow">Shakl ${current + 1} / ${items.length}</p>
          <h3 style="font-size:1.5rem">${item.name}</h3>
          <div class="drop-zones">
            <button type="button" class="drop-zone" data-grp="0"><strong>0 tomon</strong><span>(Yumaloq)</span></button>
            <button type="button" class="drop-zone" data-grp="3"><strong>3 tomon</strong><span>(Uchburchaklar)</span></button>
            <button type="button" class="drop-zone" data-grp="4"><strong>4 tomon</strong><span>(To‘rtburchaklar)</span></button>
            <button type="button" class="drop-zone" data-grp="5+"><strong>5+ tomon</strong><span>(Ko‘pburchaklar)</span></button>
          </div>
        `;
        arena.querySelectorAll('[data-grp]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.dataset.grp === item.group) {
              api.addScore(15);
              current += 1;
              renderItem();
            } else {
              api.wrongFeedback(`${item.name} bu guruhga kirmaydi!`);
            }
          });
        });
      }

      renderItem();
    },
  });
}
