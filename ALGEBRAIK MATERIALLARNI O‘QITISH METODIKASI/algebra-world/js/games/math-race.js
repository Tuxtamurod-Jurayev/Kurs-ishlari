window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.MathRace = {
  id: 'math-race',
  title: 'Matematik poyga',
  description: 'To‘g‘ri javoblar bilan qahramoningizni marraga olib chiqing!',
  icon: 'fa-solid fa-flag-checkered',
  color: '#00B4D8',

  render(container, onFinish) {
    const R = window.AlgebraWorld.Random;
    const Audio = window.AlgebraWorld.Audio;
    let playerPos = 0;
    const goal = 5;
    let score = 0;

    const nextQ = () => {
      const a = R.int(3, 18);
      const b = R.int(2, 14);
      const ans = a + b;
      return {
        expr: `${a} + ${b} = ?`,
        ans,
        options: R.buildDistractorOptions(ans, 4, 1)
      };
    };

    let current = nextQ();

    const draw = (msg = null) => {
      const pct = Math.min(88, (playerPos / goal) * 85 + 4);
      container.innerHTML = `
        <div class="gameplay-card anim-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge-tag"><i class="fa-solid fa-flag-checkered"></i> Masofa: ${playerPos} / ${goal}</span>
            <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
          </div>
          <div class="race-track">
            <div class="race-lane">
              <span class="race-runner" style="left:${pct}%">🦊</span>
              <span style="margin-left:auto;font-size:1.3rem;">🏁</span>
            </div>
          </div>
          <h2 class="question-prompt">Tez va aniq hisoblang:</h2>
          <div class="math-expression-box">${current.expr}</div>
          <div class="options-grid">
            ${current.options
              .map((o) => `<button class="option-btn race-opt" data-val="${o}">${o}</button>`)
              .join('')}
          </div>
          ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
        </div>
      `;

      container.querySelectorAll('.race-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = Number(btn.dataset.val);
          if (val === current.ans) {
            Audio.correct();
            playerPos++;
            score += 10;
            if (playerPos >= goal) {
              onFinish({ won: true, score, message: 'Ajoyib! Qahramoningiz marraga birinchi bo‘lib yetib keldi!' });
            } else {
              current = nextQ();
              draw({ type: 'success', text: 'Zo‘r! Oldinga siljidingiz!' });
            }
          } else {
            Audio.wrong();
            draw({ type: 'warning', text: 'Shoshilmang! To‘g‘ri hisoblab ko‘ring.' });
          }
        });
      });
    };

    draw();
  }
};
