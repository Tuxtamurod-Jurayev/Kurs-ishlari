/**
 * Mini-o‘yin 10: Geometriya poygasi
 * Tezkor geometrik savollar orqali marra chizig‘iga yetib borish
 */

import { mountMiniGameShell } from './minigame-shell.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'geometry-race',
    title: 'Geometriya poygasi',
    icon: 'fa-flag-checkered',
    color: '#F59E0B',
    durationSec: 60,
    rules: 'Tezkor savollarga to‘g‘ri javob berib mashinangizni marra chizig‘iga olib boring!',
    onMountArena(arena, api) {
      const sprintQuestions = [
        { q: 'Tomoni 5 sm bo‘lgan kvadrat perimetri?', opts: ['15 sm', '20 sm', '25 sm'], a: '20 sm' },
        { q: 'Uchburchakning nechta uchi bor?', opts: ['2', '3', '4'], a: '3' },
        { q: '90° li burchak qanday ataladi?', opts: ['O‘tkir', 'To‘g‘ri', 'O‘tmas'], a: 'To‘g‘ri' },
        { q: 'Tomonlari 4 sm va 6 sm to‘rtburchak yuzasi?', opts: ['20 sm²', '24 sm²', '10 sm²'], a: '24 sm²' },
        { q: 'Kubning nechta yog‘i bor?', opts: ['4', '6', '8'], a: '6' },
        { q: '3 sm necha millimetr?', opts: ['30 mm', '300 mm', '3 mm'], a: '30 mm' },
      ];
      let step = 0;

      function renderRace() {
        if (step >= sprintQuestions.length) {
          api.finish();
          return;
        }
        const item = sprintQuestions[step];
        const pct = Math.round((step / sprintQuestions.length) * 100);

        arena.innerHTML = `
          <div style="width:100%;max-width:480px">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin-bottom:4px">
              <span>Start</span>
              <span>Marra (${step}/${sprintQuestions.length})</span>
            </div>
            <div class="progress-track" style="height:18px;position:relative">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <h3 style="text-align:center">${item.q}</h3>
          <div class="chip-group">
            ${item.opts.map((o) => `<button type="button" class="btn btn-primary" data-opt="${o}">${o}</button>`).join('')}
          </div>
        `;

        arena.querySelectorAll('[data-opt]').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (btn.dataset.opt === item.a) {
              api.addScore(15);
              step += 1;
              renderRace();
            } else {
              api.wrongFeedback('Xato! Tezda keyingisini tanlang.');
            }
          });
        });
      }

      renderRace();
    },
  });
}
