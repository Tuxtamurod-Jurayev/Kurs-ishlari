/**
 * Mini-o‘yin 3: Shakl chizuvchi (Canvas API / katakli maydon)
 */

import { mountMiniGameShell } from './minigame-shell.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'shape-drawing',
    title: 'Shakl chizuvchi',
    icon: 'fa-pen-ruler',
    color: '#22C55E',
    durationSec: 75,
    rules: 'Katakli maydonda berilgan shartga mos kvadrat yoki to‘g‘ri to‘rtburchak chizing.',
    onMountArena(arena, api) {
      const tasks = [
        { label: 'Tomoni 3 katakli kvadrat chizing', w: 3, h: 3 },
        { label: 'Tomonlari 4 × 2 katakli to‘g‘ri to‘rtburchak chizing', w: 4, h: 2 },
        { label: 'Tomoni 4 katakli kvadrat chizing', w: 4, h: 4 },
      ];
      let idx = 0;
      const step = 40;
      let start = null;
      let end = null;
      let drawing = false;

      function renderRound() {
        const t = tasks[idx];
        if (!t) {
          api.finish();
          return;
        }
        start = null;
        end = null;

        arena.innerHTML = `
          <p class="badge badge-green">${idx + 1}/${tasks.length}: <strong>${t.label}</strong></p>
          <canvas id="sd-canvas" width="320" height="240" class="geo-grid-bg" style="max-width:100%;touch-action:none;cursor:crosshair"></canvas>
          <button type="button" class="btn btn-primary btn-sm" id="sd-check">
            <i class="fa-solid fa-circle-check"></i> Tekshirish
          </button>
        `;

        const canvas = arena.querySelector('#sd-canvas');
        const ctx = canvas.getContext('2d');

        function drawGridAndRect() {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.strokeStyle = 'rgba(67,97,238,0.18)';
          ctx.lineWidth = 1;
          for (let x = 0; x <= canvas.width; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
          }
          for (let y = 0; y <= canvas.height; y += step) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
          }
          if (start && end) {
            const rx = Math.min(start.x, end.x);
            const ry = Math.min(start.y, end.y);
            const rw = Math.abs(end.x - start.x);
            const rh = Math.abs(end.y - start.y);
            ctx.fillStyle = 'rgba(34, 197, 94, 0.28)';
            ctx.strokeStyle = '#22C55E';
            ctx.lineWidth = 3;
            ctx.fillRect(rx, ry, rw, rh);
            ctx.strokeRect(rx, ry, rw, rh);
          }
        }

        function getPt(e) {
          const r = canvas.getBoundingClientRect();
          const x = Math.round((((e.clientX - r.left) / r.width) * canvas.width) / step) * step;
          const y = Math.round((((e.clientY - r.top) / r.height) * canvas.height) / step) * step;
          return { x, y };
        }

        canvas.addEventListener('pointerdown', (e) => {
          drawing = true;
          start = getPt(e);
          end = { ...start };
          canvas.setPointerCapture(e.pointerId);
          drawGridAndRect();
        });
        canvas.addEventListener('pointermove', (e) => {
          if (!drawing) return;
          end = getPt(e);
          drawGridAndRect();
        });
        canvas.addEventListener('pointerup', () => { drawing = false; });

        arena.querySelector('#sd-check').addEventListener('click', () => {
          if (!start || !end) {
            api.wrongFeedback('Avval shakl chizing!');
            return;
          }
          const w = Math.abs(end.x - start.x) / step;
          const h = Math.abs(end.y - start.y) / step;
          if ((w === t.w && h === t.h) || (w === t.h && h === t.w)) {
            api.addScore(25);
            idx += 1;
            renderRound();
          } else {
            api.wrongFeedback(`Siz ${w}×${h} chizdingiz, talab: ${t.w}×${t.h}.`);
          }
        });

        drawGridAndRect();
      }

      renderRound();
    },
  });
}
