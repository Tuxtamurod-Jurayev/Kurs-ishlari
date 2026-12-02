(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const initialTiles = [
      { id: 'd1', left: 'Boshlash', right: '25 + 15', matchKey: '40' },
      { id: 'd2', left: '40', right: '80 − 35', matchKey: '45' },
      { id: 'd3', left: '45', right: '7 × 8', matchKey: '56' },
      { id: 'd4', left: '56', right: '72 ÷ 9', matchKey: '8' },
      { id: 'd5', left: '8', right: '12 × 5', matchKey: '60' },
      { id: 'd6', left: '60', right: 'Marra!', matchKey: null }
    ];

    let chain = [initialTiles[0]];
    let pool = IM.helpers.shuffle(initialTiles.slice(1));
    let mistakes = 0;

    const draw = () => {
      const last = chain[chain.length - 1];
      const isComplete = pool.length === 0;

      container.innerHTML = `
        <div class="game-arena">
          <div class="card-header">
            <div>
              <span class="badge badge-primary">1-o‘yin</span>
              <h2 style="margin:6px 0 0;"><i class="fa-solid fa-puzzle-piece" style="color:var(--primary);"></i> Matematik domino</h2>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="game-back-btn"><i class="fa-solid fa-arrow-left"></i> O‘yinlar</button>
          </div>

          <p class="page-header-subtitle">Oxirgi domino kartochkasidagi misolning javobini toping va mos kartochkani tanlang!</p>

          <div class="domino-chain">
            ${chain
              .map(
                (t) => `
              <div class="domino-tile placed">
                <div class="domino-half">${IM.helpers.escapeHtml(t.left)}</div>
                <div class="domino-half">${IM.helpers.escapeHtml(t.right)}</div>
              </div>
            `
              )
              .join('')}
          </div>

          ${
            isComplete
              ? `<div class="badge badge-success" style="padding:14px 18px;font-size:1rem;width:100%;justify-content:center;margin-bottom:14px;">
                  <i class="fa-solid fa-trophy"></i> Tabriklaymiz! Barcha domino kartochkalari to‘g‘ri ulandi! (Xatolar: ${mistakes})
                </div>
                <div style="text-align:center;">
                  <button type="button" class="btn btn-primary" id="domino-restart"><i class="fa-solid fa-rotate-right"></i> Yana o‘ynash</button>
                </div>`
              : `<h3 style="margin-bottom:12px;">Navbatdagi mos kartochkani tanlang (${IM.helpers.escapeHtml(last.right)} = ?):</h3>
                 <div style="display:flex;flex-wrap:wrap;gap:12px;">
                   ${pool
                     .map(
                       (t) => `
                     <button type="button" class="domino-tile domino-pick" data-id="${t.id}">
                       <div class="domino-half">${IM.helpers.escapeHtml(t.left)}</div>
                       <div class="domino-half">${IM.helpers.escapeHtml(t.right)}</div>
                     </button>
                   `
                     )
                     .join('')}
                 </div>`
          }
        </div>
      `;

      document.getElementById('game-back-btn').addEventListener('click', () => IM.gamesHub.renderHub(container));

      if (isComplete) {
        document.getElementById('domino-restart').addEventListener('click', () => render(container));
        return;
      }

      container.querySelectorAll('.domino-pick').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const picked = pool.find((t) => t.id === btn.dataset.id);
          if (!picked) return;
          if (picked.left === last.matchKey) {
            IM.helpers.playSound('success');
            chain.push(picked);
            pool = pool.filter((t) => t.id !== picked.id);
            if (pool.length === 0) {
              const session = IM.state.get().session;
              const score = Math.max(10, 25 - mistakes * 3);
              if (session?.role === 'student') {
                await IM.scoring.recordResult({
                  studentId: session.userId,
                  classId: session.classId,
                  methodId: 'games',
                  methodName: 'Matematik domino',
                  topic: 'Arifmetik amallar',
                  score,
                  maxScore: 25
                });
              }
            }
            draw();
          } else {
            mistakes += 1;
            IM.helpers.playSound('error');
            btn.classList.add('animate-shake');
            IM.notifications.showToast(`Noto'g'ri! "${last.right}" javobi boshqa kartochkada.`, 'error');
          }
        });
      });
    };

    draw();
  }

  IM.gameDomino = { render };
})(window);
