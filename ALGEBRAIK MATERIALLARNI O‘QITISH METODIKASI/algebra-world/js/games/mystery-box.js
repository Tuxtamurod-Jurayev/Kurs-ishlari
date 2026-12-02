window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.MysteryBox = {
  id: 'mystery-box',
  title: 'Sirli katak',
  description: 'Noma’lum sonni topib, to‘g‘ri sirli sandiqni oching!',
  icon: 'fa-solid fa-box-open',
  color: '#7B2CBF',

  render(container, onFinish) {
    const R = window.AlgebraWorld.Random;
    const Audio = window.AlgebraWorld.Audio;
    let round = 1;
    const totalRounds = 4;
    let score = 0;

    const loadRound = () => {
      const x = R.int(3, 18);
      const a = R.int(4, 15);
      const sum = x + a;
      const options = R.buildDistractorOptions(x, 4, 1);

      const draw = (msg = null, openedVal = null) => {
        container.innerHTML = `
          <div class="gameplay-card anim-card-enter">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <span class="badge-tag"><i class="fa-solid fa-box-open"></i> Bosqich ${round} / ${totalRounds}</span>
              <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
            </div>
            <h2 class="question-prompt">Qaysi sirli katak ichida to‘g‘ri son yashiringan?</h2>
            <div class="math-expression-box">□ + ${a} = ${sum}</div>
            <div class="options-grid">
              ${options
                .map((opt) => {
                  const isOpened = openedVal === opt;
                  return `
                    <button class="option-btn box-choice ${isOpened ? 'correct anim-star' : ''}" data-val="${opt}">
                      <i class="fa-solid ${isOpened ? 'fa-gem' : 'fa-gift'}"></i>
                      <span>${isOpened ? `Ochildi! ${opt}` : `Katak: ${opt}`}</span>
                    </button>`;
                })
                .join('')}
            </div>
            ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
          </div>
        `;

        container.querySelectorAll('.box-choice').forEach((btn) => {
          btn.addEventListener('click', () => {
            const val = Number(btn.dataset.val);
            if (val === x) {
              Audio.correct();
              score += 10;
              draw({ type: 'success', text: `To‘g‘ri! ${sum} − ${a} = ${x}. Sirli katak ochildi!` }, x);
              setTimeout(() => {
                if (round < totalRounds) {
                  round++;
                  loadRound();
                } else {
                  onFinish({ won: true, score, message: 'Barcha sirli kataklarni ochdingiz!' });
                }
              }, 1000);
            } else {
              Audio.wrong();
              draw({ type: 'warning', text: `${val} + ${a} = ${val + a} bo‘ladi, ${sum} emas. Qayta urinib ko‘ring!` });
            }
          });
        });
      };

      draw();
    };

    loadRound();
  }
};
