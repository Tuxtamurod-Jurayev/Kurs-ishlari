window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.MathMaze = {
  id: 'math-maze',
  title: 'Matematik labirint',
  description: 'Qahramonni marraga yetkazish uchun yo‘ldagi misollarni yeching!',
  icon: 'fa-solid fa-compass',
  color: '#4361EE',

  render(container, onFinish) {
    const R = window.AlgebraWorld.Random;
    const Audio = window.AlgebraWorld.Audio;
    let step = 0;
    const totalSteps = 8;
    let score = 0;

    const tasks = Array.from({ length: totalSteps - 1 }, () => {
      const a = R.int(4, 20);
      const b = R.int(2, 12);
      const ans = a + b;
      return {
        expr: `${a} + ${b} = ?`,
        ans,
        options: R.buildDistractorOptions(ans, 4, 1)
      };
    });

    const draw = (msg = null) => {
      const currentTask = tasks[step];
      const cells = Array.from({ length: totalSteps }, (_, idx) => {
        let cls = 'maze-cell';
        let icon = '<i class="fa-solid fa-lock"></i>';
        if (idx < step) {
          cls += ' cleared';
          icon = '<i class="fa-solid fa-check"></i>';
        } else if (idx === step) {
          cls += ' current';
          icon = '🦊';
        } else if (idx === totalSteps - 1) {
          cls += ' goal';
          icon = '<i class="fa-solid fa-crown"></i>';
        }
        return `<div class="${cls}"><span>${icon}</span><small>${idx + 1}</small></div>`;
      }).join('');

      container.innerHTML = `
        <div class="gameplay-card anim-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge-tag"><i class="fa-solid fa-route"></i> Qadam ${step + 1} / ${totalSteps}</span>
            <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
          </div>
          <div class="maze-grid">${cells}</div>
          <h2 class="question-prompt">Keyingi yo‘lakni ochish uchun hisoblang:</h2>
          <div class="math-expression-box">${currentTask.expr}</div>
          <div class="options-grid">
            ${currentTask.options
              .map((o) => `<button class="option-btn maze-opt" data-val="${o}">${o}</button>`)
              .join('')}
          </div>
          ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
        </div>
      `;

      container.querySelectorAll('.maze-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const val = Number(btn.dataset.val);
          if (val === currentTask.ans) {
            Audio.correct();
            score += 10;
            step++;
            if (step >= totalSteps - 1) {
              onFinish({ won: true, score, message: 'Qahramon labirintdan muvaffaqiyatli chiqdi!' });
            } else {
              draw({ type: 'success', text: 'To‘g‘ri! Qahramon oldinga siljidi.' });
            }
          } else {
            Audio.wrong();
            draw({ type: 'warning', text: 'Yo‘lak yopiq! Yana bir bor hisoblab ko‘ring.' });
          }
        });
      });
    };

    draw();
  }
};
