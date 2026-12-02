window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.EquationDetective = {
  id: 'equation-detective',
  title: 'Tenglama detektivi',
  description: 'Tenglamani tahlil qiling, to‘g‘ri yechimni toping va tekshiring!',
  icon: 'fa-solid fa-user-secret',
  color: '#5A1E91',

  render(container, onFinish) {
    const Audio = window.AlgebraWorld.Audio;
    const State = window.AlgebraWorld.State;

    const cases = [
      { eq: 'x + 8 = 19', ans: 11, opts: [9, 11, 27, 12], verify: '11 + 8 = 19' },
      { eq: '30 − x = 14', ans: 16, opts: [16, 44, 14, 18], verify: '30 − 16 = 14' },
      { eq: '4 × x = 32', ans: 8, opts: [6, 7, 8, 9], verify: '4 × 8 = 32' }
    ];

    let idx = 0;
    let score = 0;

    const draw = (msg = null) => {
      const c = cases[idx];
      container.innerHTML = `
        <div class="gameplay-card anim-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge-tag"><i class="fa-solid fa-user-secret"></i> Ish #${idx + 1} / ${cases.length}</span>
            <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
          </div>
          <h2 class="question-prompt">Detektiv! Quyidagi tenglamaning haqiqiy ildizini toping:</h2>
          <div class="math-expression-box">${c.eq}</div>
          <div class="options-grid">
            ${c.opts
              .map((o) => `<button class="option-btn det-opt" data-val="${o}">x = ${o}</button>`)
              .join('')}
          </div>
          ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
        </div>
      `;

      container.querySelectorAll('.det-opt').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const val = Number(btn.dataset.val);
          if (val === c.ans) {
            Audio.correct();
            score += 15;
            const prof = State.getActiveProfile();
            if (prof) {
              prof.equationsSolved = (prof.equationsSolved || 0) + 1;
              await State.saveActiveProfile();
            }
            if (idx + 1 < cases.length) {
              idx++;
              draw({ type: 'success', text: `To‘g‘ri! Tekshirish: ${c.verify}.` });
            } else {
              onFinish({ won: true, score, message: 'Barcha tenglama sirlari fosh etildi!' });
            }
          } else {
            Audio.wrong();
            draw({ type: 'warning', text: `x = ${val} tenglamaga qo‘yilsa, tenglik bajarilmaydi. Yana tekshiring!` });
          }
        });
      });
    };

    draw();
  }
};
