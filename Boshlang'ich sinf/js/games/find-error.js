(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const items = [
      { id: 'fe1', expr: '245 + 135 = 370', wrong: true, correct: '380', hint: '45 + 35 = 80, shuning uchun 380 bo‘ladi.' },
      { id: 'fe2', expr: '500 − 275 = 235', wrong: true, correct: '225', hint: '500 − 200 = 300, 300 − 75 = 225.' },
      { id: 'fe3', expr: '8 × 7 = 56', wrong: false, correct: '56', hint: 'Bu misol to‘g‘ri bajarilgan!' },
      { id: 'fe4', expr: '96 ÷ 4 = 22', wrong: true, correct: '24', hint: '80 ÷ 4 = 20, 16 ÷ 4 = 4, jami 24.' }
    ];

    let idx = 0;
    let score = 0;

    const draw = () => {
      if (idx >= items.length) {
        const session = IM.state.get().session;
        if (session?.role === 'student') {
          IM.scoring.recordResult({
            studentId: session.userId,
            classId: session.classId,
            methodId: 'games',
            methodName: 'Xatoni top',
            topic: 'Arifmetik xatolarni tuzatish',
            score,
            maxScore: items.length * 10
          });
        }
        container.innerHTML = `
          <div class="game-arena" style="text-align:center;">
            <div class="state-box-icon" style="background:var(--success-light);color:var(--success);"><i class="fa-solid fa-circle-check"></i></div>
            <h2>O‘yin yakunlandi!</h2>
            <p style="font-size:1.3rem;font-weight:800;color:var(--primary);">Natija: ${score} / ${items.length * 10} ball</p>
            <div style="display:flex;justify-content:center;gap:10px;">
              <button type="button" class="btn btn-primary" id="fe-restart"><i class="fa-solid fa-rotate-right"></i> Yana o‘ynash</button>
              <button type="button" class="btn btn-outline" id="game-back-btn"><i class="fa-solid fa-arrow-left"></i> O‘yinlar</button>
            </div>
          </div>
        `;
        document.getElementById('fe-restart').addEventListener('click', () => render(container));
        document.getElementById('game-back-btn').addEventListener('click', () => IM.gamesHub.renderHub(container));
        return;
      }

      const item = items[idx];
      container.innerHTML = `
        <div class="game-arena">
          <div class="card-header">
            <div>
              <span class="badge badge-danger">3-o‘yin • ${idx + 1}/${items.length}</span>
              <h2 style="margin:6px 0 0;"><i class="fa-solid fa-magnifying-glass" style="color:var(--danger);"></i> Xatoni top</h2>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="game-back-btn"><i class="fa-solid fa-arrow-left"></i> O‘yinlar</button>
          </div>

          <div style="text-align:center;padding:24px;background:var(--bg);border-radius:var(--radius-md);margin-bottom:20px;">
            <div class="math-expr">${IM.helpers.escapeHtml(item.expr)}</div>
          </div>

          <div class="grid-2" style="margin-bottom:16px;">
            <button type="button" class="btn btn-success" id="fe-btn-ok"><i class="fa-solid fa-circle-check"></i> Misol to‘g‘ri</button>
            <button type="button" class="btn btn-danger" id="fe-btn-err"><i class="fa-solid fa-circle-xmark"></i> Xato bor</button>
          </div>

          <div id="fe-fix-box" class="hidden" style="margin-bottom:14px;">
            <label class="form-label" for="fe-fix-input">To‘g‘ri javobni yozing:</label>
            <div style="display:flex;gap:10px;">
              <input id="fe-fix-input" class="form-control" type="number" placeholder="To'g'ri natija...">
              <button type="button" class="btn btn-primary" id="fe-fix-submit">Tekshirish</button>
            </div>
          </div>
          <div id="fe-fb"></div>
        </div>
      `;

      document.getElementById('game-back-btn').addEventListener('click', () => IM.gamesHub.renderHub(container));

      document.getElementById('fe-btn-ok').addEventListener('click', () => {
        if (!item.wrong) {
          IM.helpers.playSound('success');
          score += 10;
          IM.notifications.showToast("To'g'ri topdingiz! (+10 ball)", 'success');
          idx += 1;
          draw();
        } else {
          IM.helpers.playSound('error');
          document.getElementById('fe-fb').innerHTML = `<span class="badge badge-danger">Aslida bu misolda xato bor! Yaxshilab tekshiring.</span>`;
        }
      });

      document.getElementById('fe-btn-err').addEventListener('click', () => {
        if (item.wrong) {
          document.getElementById('fe-fix-box').classList.remove('hidden');
        } else {
          IM.helpers.playSound('error');
          document.getElementById('fe-fb').innerHTML = `<span class="badge badge-warning">Bu misol to'g'ri yechilgan edi!</span>`;
        }
      });

      document.getElementById('fe-fix-submit').addEventListener('click', () => {
        const val = document.getElementById('fe-fix-input').value.trim();
        if (val === item.correct) {
          IM.helpers.playSound('success');
          score += 10;
          IM.notifications.showToast(`Barakalla! ${item.hint}`, 'success');
          idx += 1;
          draw();
        } else {
          IM.helpers.playSound('error');
          document.getElementById('fe-fb').innerHTML = `<span class="badge badge-danger">Noto'g'ri. Maslahat: ${IM.helpers.escapeHtml(item.hint)}</span>`;
        }
      });
    };

    draw();
  }

  IM.gameFindError = { render };
})(window);
