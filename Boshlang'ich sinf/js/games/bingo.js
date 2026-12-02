(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const pairs = IM.helpers.shuffle([
      { expr: '12 + 8', ans: 20 },
      { expr: '45 − 15', ans: 30 },
      { expr: '6 × 7', ans: 42 },
      { expr: '81 ÷ 9', ans: 9 },
      { expr: '25 + 25', ans: 50 },
      { expr: '100 − 36', ans: 64 },
      { expr: '8 × 8', ans: 64 },
      { expr: '9 × 5', ans: 45 },
      { expr: '36 ÷ 6', ans: 6 },
      { expr: '14 + 19', ans: 33 },
      { expr: '70 − 28', ans: 42 },
      { expr: '4 × 9', ans: 36 }
    ]).slice(0, 9);

    const cells = IM.helpers.shuffle(pairs.map((p) => p.ans));
    const marked = Array(9).fill(false);
    let qIdx = 0;
    let bingoWon = false;

    const checkBingo = () => {
      const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
      ];
      return lines.some(([a, b, c]) => marked[a] && marked[b] && marked[c]);
    };

    const draw = () => {
      const current = pairs[qIdx];
      container.innerHTML = `
        <div class="game-arena">
          <div class="card-header">
            <div>
              <span class="badge badge-purple">2-o‘yin</span>
              <h2 style="margin:6px 0 0;"><i class="fa-solid fa-table-cells" style="color:var(--purple);"></i> Matematik bingo (3×3)</h2>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="game-back-btn"><i class="fa-solid fa-arrow-left"></i> O‘yinlar</button>
          </div>

          ${
            bingoWon
              ? `<div class="badge badge-success" style="padding:16px;font-size:1.1rem;width:100%;justify-content:center;margin-bottom:16px;">
                  <i class="fa-solid fa-trophy"></i> BINGO! Qator to‘liq yig‘ildi!
                </div>
                <div style="text-align:center;margin-bottom:16px;">
                  <button type="button" class="btn btn-primary" id="bingo-restart"><i class="fa-solid fa-rotate-right"></i> Qayta o‘ynash</button>
                </div>`
              : `<div style="text-align:center;padding:16px;background:var(--primary-light);border-radius:var(--radius-md);margin-bottom:20px;">
                  <div style="font-size:0.85rem;color:var(--primary);font-weight:700;">HOZIRGI MISOL:</div>
                  <div class="math-expr">${current ? IM.helpers.escapeHtml(current.expr) : 'Tugadi'} = ?</div>
                </div>`
          }

          <div class="bingo-grid" style="grid-template-columns:repeat(3,1fr);">
            ${cells
              .map(
                (val, i) => `
              <button type="button" class="bingo-cell ${marked[i] ? 'marked' : ''}" data-idx="${i}" data-val="${val}" ${marked[i] || bingoWon ? 'disabled' : ''}>
                ${val}
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      document.getElementById('game-back-btn').addEventListener('click', () => IM.gamesHub.renderHub(container));
      const restart = document.getElementById('bingo-restart');
      if (restart) restart.addEventListener('click', () => render(container));

      container.querySelectorAll('.bingo-cell').forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (!current || bingoWon) return;
          const idx = Number(btn.dataset.idx);
          const val = Number(btn.dataset.val);
          if (val === current.ans) {
            IM.helpers.playSound('success');
            marked[idx] = true;
            if (checkBingo()) {
              bingoWon = true;
              const session = IM.state.get().session;
              if (session?.role === 'student') {
                await IM.scoring.recordResult({
                  studentId: session.userId,
                  classId: session.classId,
                  methodId: 'games',
                  methodName: 'Matematik bingo',
                  topic: 'Tezkor hisoblash',
                  score: 20,
                  maxScore: 20
                });
              }
            } else if (qIdx < pairs.length - 1) {
              qIdx += 1;
            }
            draw();
          } else {
            IM.helpers.playSound('error');
            btn.classList.add('animate-shake');
            IM.notifications.showToast("Bu katak to'g'ri kelmadi, boshqa javobni toping!", 'warning');
          }
        });
      });
    };

    draw();
  }

  IM.gameBingo = { render };
})(window);
