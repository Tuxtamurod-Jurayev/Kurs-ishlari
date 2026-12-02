/**
 * Mini-o‘yin 2: Tangram ustasi
 * Geometrik qismlarni to‘g‘ri joyga va burchakka aylantirib yangi shakl yasash
 */

import { mountMiniGameShell } from './minigame-shell.js';

export function startMiniGame(container) {
  mountMiniGameShell(container, {
    id: 'tangram',
    title: 'Tangram ustasi',
    icon: 'fa-puzzle-piece',
    color: '#7950D8',
    durationSec: 90,
    rules: 'Tangram qismlarini bosib ularning o‘rnini va burilishini to‘g‘rilang hamda uy siluetini yig‘ing.',
    onMountArena(arena, api) {
      const pieces = [
        { id: 'roof', label: 'Uchburchak tom', placed: false, angle: 90, targetAngle: 0, color: '#EF476F', svg: '<polygon points="60,10 10,60 110,60" fill="#EF476F"/>' },
        { id: 'body', label: 'Kvadrat devor', placed: false, angle: 45, targetAngle: 0, color: '#4361EE', svg: '<rect x="20" y="10" width="80" height="60" fill="#4361EE"/>' },
        { id: 'door', label: 'To‘rtburchak eshik', placed: false, angle: 90, targetAngle: 0, color: '#FFC857', svg: '<rect x="45" y="15" width="30" height="45" fill="#FFC857"/>' },
      ];

      function render() {
        const allPlaced = pieces.every((p) => p.placed && p.angle === p.targetAngle);
        arena.innerHTML = `
          <p class="badge badge-purple">Har bir qismni 0° ga aylantiring va «Joylashtirish» tugmasini bosing</p>
          <svg viewBox="0 0 220 190" width="220" height="180" style="background:#F8FAFC;border:2px dashed #CBD5E1;border-radius:12px">
            <polygon points="110,20 40,85 180,85" fill="${pieces[0].placed ? '#EF476F' : '#E2E8F0'}" opacity="0.9"/>
            <rect x="55" y="85" width="110" height="85" fill="${pieces[1].placed ? '#4361EE' : '#E2E8F0'}" opacity="0.9"/>
            <rect x="92" y="120" width="36" height="50" fill="${pieces[2].placed ? '#FFC857' : '#CBD5E1'}"/>
          </svg>
          <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
            ${pieces.map((p, i) => `
              <div class="card" style="padding:12px;text-align:center;min-width:150px">
                <div style="transform:rotate(${p.angle}deg);transition:transform 0.2s;display:inline-block">
                  <svg viewBox="0 0 120 70" width="90" height="56">${p.svg}</svg>
                </div>
                <p style="font-size:12px;font-weight:700;margin:6px 0">${p.label} (${p.angle}°)</p>
                <div style="display:flex;gap:6px;justify-content:center">
                  <button type="button" class="btn btn-secondary btn-sm" data-rot="${i}"><i class="fa-solid fa-rotate-right"></i></button>
                  <button type="button" class="btn btn-success btn-sm" data-put="${i}" ${p.placed ? 'disabled' : ''}>Joyla</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;

        arena.querySelectorAll('[data-rot]').forEach((b) => {
          b.addEventListener('click', () => {
            const p = pieces[Number(b.dataset.rot)];
            p.angle = (p.angle + 45) % 180;
            render();
          });
        });

        arena.querySelectorAll('[data-put]').forEach((b) => {
          b.addEventListener('click', () => {
            const p = pieces[Number(b.dataset.put)];
            if (p.angle !== p.targetAngle) {
              api.wrongFeedback('Avval qismni to‘g‘ri burchakka (0°) aylantiring!');
              return;
            }
            p.placed = true;
            api.addScore(25);
            render();
            if (pieces.every((x) => x.placed)) api.finish();
          });
        });

        if (allPlaced) api.finish();
      }

      render();
    },
  });
}
