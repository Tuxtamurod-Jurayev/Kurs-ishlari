(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const questions = IM.questionGenerator.generateSet({ topic: 'addition', difficulty: 'easy', grade: 2 }, 5);
    let idx = 0;
    let correctCount = 0;

    const draw = () => {
      const progress = Math.round((correctCount / questions.length) * 85);
      const finished = idx >= questions.length;

      container.innerHTML = `
        <div class="game-arena">
          <div class="card-header">
            <div>
              <span class="badge badge-success">5-o‘yin</span>
              <h2 style="margin:6px 0 0;"><i class="fa-solid fa-flag-checkered" style="color:var(--success);"></i> Matematik poyga</h2>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="game-back-btn"><i class="fa-solid fa-arrow-left"></i> O‘yinlar</button>
          </div>

          <div class="race-track">
            <div class="race-lane">
              <div class="race-car" style="left:${progress}%;">
                <i class="fa-solid fa-car-side"></i>
              </div>
              <div class="race-finish"><i class="fa-solid fa-flag-checkered"></i></div>
            </div>
          </div>

          ${
            finished
              ? `<div style="text-align:center;padding:20px;">
                  <div class="state-box-icon" style="background:var(--success-light);color:var(--success);"><i class="fa-solid fa-trophy"></i></div>
                  <h2>Poyga yakunlandi!</h2>
                  <p style="font-size:1.2rem;font-weight:700;">To‘g‘ri javoblar: ${correctCount} / ${questions.length}</p>
                  <button type="button" class="btn btn-primary" id="race-restart"><i class="fa-solid fa-rotate-right"></i> Yana poyga</button>
                </div>`
              : `<div>
                  <div style="text-align:center;margin-bottom:18px;">
                    <span class="badge badge-primary">Bosqich ${idx + 1} / ${questions.length}</span>
                    <div class="math-expr" style="margin-top:10px;">${IM.helpers.escapeHtml(questions[idx].question)}</div>
                  </div>
                  <div class="grid-2" style="gap:12px;">
                    ${questions[idx].options
                      .map(
                        (opt) => `
                      <button type="button" class="quiz-option-btn race-opt" data-opt="${IM.helpers.escapeHtml(opt)}">
                        <i class="fa-solid fa-bolt" style="color:var(--warning);"></i>
                        <span>${IM.helpers.escapeHtml(opt)}</span>
                      </button>
                    `
                      )
                      .join('')}
                  </div>
                  <div id="race-fb" style="margin-top:14px;"></div>
                </div>`
          }
        </div>
      `;

      document.getElementById('game-back-btn').addEventListener('click', () => IM.gamesHub.renderHub(container));
      const restart = document.getElementById('race-restart');
      if (restart) restart.addEventListener('click', () => render(container));

      container.querySelectorAll('.race-opt').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const q = questions[idx];
          if (btn.dataset.opt === q.correctAnswer) {
            IM.helpers.playSound('success');
            correctCount += 1;
            idx += 1;
            if (idx >= questions.length) {
              const session = IM.state.get().session;
              if (session?.role === 'student') {
                await IM.scoring.recordResult({
                  studentId: session.userId,
                  classId: session.classId,
                  methodId: 'games',
                  methodName: 'Matematik poyga',
                  topic: 'Tezkor qo‘shish',
                  score: correctCount * 10,
                  maxScore: questions.length * 10
                });
              }
            }
            draw();
          } else {
            IM.helpers.playSound('error');
            document.getElementById('race-fb').innerHTML = `<span class="badge badge-danger"><i class="fa-solid fa-circle-xmark"></i> Noto‘g‘ri! Izoh: ${IM.helpers.escapeHtml(q.explanation)}</span>`;
          }
        });
      });
    };

    draw();
  }

  const GAMES_LIST = [
    { id: 'domino', title: 'Matematik domino', icon: 'fa-solid fa-puzzle-piece', color: '#4361EE', desc: 'Misol va javoblarni domino zanjiri bilan ulang' },
    { id: 'bingo', title: 'Matematik bingo', icon: 'fa-solid fa-table-cells', color: '#7C3AED', desc: '3×3 jadvalda to‘g‘ri javoblar qatorini yig‘ing' },
    { id: 'find-error', title: 'Xatoni top', icon: 'fa-solid fa-magnifying-glass', color: '#EF4444', desc: 'Xato bajarilgan misollarni aniqlang va tuzating' },
    { id: 'geometry', title: 'Geometrik konstruktor', icon: 'fa-solid fa-shapes', color: '#F59E0B', desc: 'Shakllarni joylashtiring va geometrik savollarga javob bering' },
    { id: 'math-race', title: 'Matematik poyga', icon: 'fa-solid fa-flag-checkered', color: '#16A34A', desc: 'To‘g‘ri javoblar bilan marraga birinchi yetib boring' }
  ];

  function renderHub(container) {
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-gamepad"></i> Didaktik Matematik O‘yinlar</h1>
          <p class="page-header-subtitle">Matematik bilimlarni mustahkamlovchi 5 ta interaktiv o‘yin</p>
        </div>
      </div>
      <div class="grid-3">
        ${GAMES_LIST.map(
          (g) => `
          <div class="card card-hover method-card">
            <div class="method-card-icon" style="background:${g.color}18;color:${g.color};">
              <i class="${g.icon}"></i>
            </div>
            <h3 style="margin:0;">${g.title}</h3>
            <p style="font-size:0.88rem;color:var(--text-muted);margin:0;">${g.desc}</p>
            <button type="button" class="btn btn-primary btn-sm open-game-btn" data-id="${g.id}" style="margin-top:auto;">
              <i class="fa-solid fa-play"></i> O‘ynash
            </button>
          </div>
        `
        ).join('')}
      </div>
    `;

    container.querySelectorAll('.open-game-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const map = {
          domino: IM.gameDomino.render,
          bingo: IM.gameBingo.render,
          'find-error': IM.gameFindError.render,
          geometry: IM.gameGeometry.render,
          'math-race': IM.gameMathRace.render
        };
        const fn = map[btn.dataset.id];
        if (fn) fn(container);
      });
    });
  }

  IM.gameMathRace = { render };
  IM.gamesHub = { renderHub };
})(window);
