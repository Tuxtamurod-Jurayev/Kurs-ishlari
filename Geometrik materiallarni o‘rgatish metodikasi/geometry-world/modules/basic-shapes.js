/**
 * 1-hudud: Geometrik shakllar qishlog‘i — Interaktiv modul
 */

export function createInteractiveLab(container, task, onResult) {
  const shapes = [
    { id: 'circle', name: 'Doira', type: 'Tekis', svg: '<circle cx="45" cy="45" r="32" fill="#4361EE" opacity="0.88"/>' },
    { id: 'triangle', name: 'Uchburchak', type: 'Tekis', svg: '<polygon points="45,10 12,78 78,78" fill="#FFC857"/>' },
    { id: 'square', name: 'Kvadrat', type: 'Tekis', svg: '<rect x="15" y="15" width="60" height="60" rx="4" fill="#22C55E"/>' },
    { id: 'cube', name: 'Kub', type: 'Fazoviy', svg: '<polygon points="22,30 56,30 56,68 22,68" fill="#0EA5E9"/><polygon points="22,30 38,16 72,16 56,30" fill="#38BDF8"/><polygon points="56,30 72,16 72,54 56,68" fill="#0284C7"/>' },
  ];

  const target = shapes[Math.floor(Math.random() * shapes.length)];
  container.innerHTML = `
    <div style="text-align:center;width:100%">
      <p class="badge badge-blue" style="margin-bottom:8px">
        <i class="fa-solid fa-hand-pointer" aria-hidden="true"></i>
        Amaliy mashq: «${target.name}» (${target.type}) shaklini toping
      </p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:12px;max-width:520px;margin:0 auto">
        ${shapes.map((s) => `
          <button type="button" class="option-btn" data-shape-id="${s.id}" style="flex-direction:column;justify-content:center;padding:12px">
            <svg viewBox="0 0 90 90" width="72" height="72" aria-hidden="true">${s.svg}</svg>
            <span>${s.name}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-shape-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ok = btn.dataset.shapeId === target.id;
      btn.classList.add(ok ? 'is-correct' : 'is-wrong');
      onResult({ valid: ok, reason: ok ? '' : `Siz tanlagan shakl ${target.name} emas.` });
    });
  });
}
