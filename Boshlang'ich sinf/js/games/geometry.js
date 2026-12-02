(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const pieces = [
      { id: 'gp1', name: 'Kvadrat', x: 30, y: 40, w: 72, h: 72, bg: '#4361EE', radius: '8px' },
      { id: 'gp2', name: 'To‘rtburchak', x: 130, y: 40, w: 110, h: 64, bg: '#7C3AED', radius: '8px' },
      { id: 'gp3', name: 'Doira', x: 270, y: 40, w: 72, h: 72, bg: '#16A34A', radius: '50%' },
      { id: 'gp4', name: 'Uchburchak', x: 380, y: 40, w: 80, h: 72, bg: '#F59E0B', isTriangle: true }
    ];

    container.innerHTML = `
      <div class="game-arena">
        <div class="card-header">
          <div>
            <span class="badge badge-warning">4-o‘yin</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-shapes" style="color:var(--warning);"></i> Geometrik konstruktor</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="game-back-btn"><i class="fa-solid fa-arrow-left"></i> O‘yinlar</button>
        </div>
        <p class="page-header-subtitle">Shakllarni sudrab pastdagi uy ko‘rinishidagi maydonga joylashtiring va savolga javob bering.</p>

        <div class="geo-board" id="geo-board" style="margin-bottom:18px;">
          <div style="position:absolute;right:40px;bottom:30px;width:160px;height:140px;border:3px dashed #94A3B8;border-radius:12px;display:grid;place-items:center;color:#64748B;font-size:0.85rem;text-align:center;">
            Shakl yig‘ish<br>maydoni
          </div>
          ${pieces
            .map(
              (p) => `
            <div class="geo-piece" data-id="${p.id}" style="left:${p.x}px;top:${p.y}px;width:${p.w}px;height:${p.h}px;background:${p.isTriangle ? 'transparent' : p.bg};border-radius:${p.radius || '0'};${p.isTriangle ? `width:0;height:0;border-left:40px solid transparent;border-right:40px solid transparent;border-bottom:72px solid ${p.bg};box-shadow:none;` : ''}">
              ${p.isTriangle ? '' : IM.helpers.escapeHtml(p.name)}
            </div>
          `
            )
            .join('')}
        </div>

        <div class="card" style="background:var(--bg);">
          <h3 style="margin-bottom:10px;">Geometriya savoli: Kvadratning tomoni 5 sm bo‘lsa, perimetri nechaga teng?</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${['15 sm', '20 sm', '25 sm', '10 sm']
              .map((opt) => `<button type="button" class="btn btn-outline geo-ans-btn" data-val="${opt}">${opt}</button>`)
              .join('')}
          </div>
          <div id="geo-fb" style="margin-top:12px;"></div>
        </div>
      </div>
    `;

    document.getElementById('game-back-btn').addEventListener('click', () => IM.gamesHub.renderHub(container));

    const board = document.getElementById('geo-board');
    board.querySelectorAll('.geo-piece').forEach((el) => {
      let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
      el.addEventListener('pointerdown', (e) => {
        dragging = true;
        sx = e.clientX;
        sy = e.clientY;
        ox = parseFloat(el.style.left) || 0;
        oy = parseFloat(el.style.top) || 0;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const rect = board.getBoundingClientRect();
        const nx = Math.max(4, Math.min(rect.width - 80, ox + (e.clientX - sx)));
        const ny = Math.max(4, Math.min(rect.height - 80, oy + (e.clientY - sy)));
        el.style.left = `${nx}px`;
        el.style.top = `${ny}px`;
      });
      el.addEventListener('pointerup', () => { dragging = false; });
    });

    container.querySelectorAll('.geo-ans-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const fb = document.getElementById('geo-fb');
        if (btn.dataset.val === '20 sm') {
          IM.helpers.playSound('success');
          fb.innerHTML = `<span class="badge badge-success"><i class="fa-solid fa-circle-check"></i> To‘g‘ri! Kvadratning 4 ta teng tomoni bor: 5 × 4 = 20 sm (+15 ball).</span>`;
          const session = IM.state.get().session;
          if (session?.role === 'student') {
            await IM.scoring.recordResult({
              studentId: session.userId,
              classId: session.classId,
              methodId: 'games',
              methodName: 'Geometrik konstruktor',
              topic: 'Geometriya',
              score: 15,
              maxScore: 15
            });
          }
        } else {
          IM.helpers.playSound('error');
          fb.innerHTML = `<span class="badge badge-danger"><i class="fa-solid fa-circle-xmark"></i> Noto‘g‘ri. Kvadratning 4 ta tomonini qo‘shib ko‘ring!</span>`;
        }
      });
    });
  }

  IM.gameGeometry = { render };
})(window);
