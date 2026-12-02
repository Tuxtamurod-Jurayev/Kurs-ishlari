window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.BalanceScale = {
  id: 'balance-scale',
  title: 'Matematik tarozi',
  description: 'Chap va o‘ng pallalarni tenglashtirib, tenglik hosil qiling!',
  icon: 'fa-solid fa-scale-balanced',
  color: '#FF9F1C',

  render(container, onFinish) {
    const R = window.AlgebraWorld.Random;
    const Audio = window.AlgebraWorld.Audio;
    let round = 1;
    const totalRounds = 4;
    let score = 0;

    const loadRound = () => {
      const a = R.int(3, 12);
      const b = R.int(2, 10);
      const target = a + b;
      const rightFixed = R.int(1, target - 1);
      const needed = target - rightFixed;
      const choices = R.buildDistractorOptions(needed, 4, 1);
      let added = 0;

      const draw = (feedback = null) => {
        const rightTotal = rightFixed + added;
        const diff = rightTotal - target;
        const angle = Math.max(-14, Math.min(14, diff * 2.2));

        container.innerHTML = `
          <div class="gameplay-card anim-card-enter">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <span class="badge-tag"><i class="fa-solid fa-scale-balanced"></i> Bosqich ${round} / ${totalRounds}</span>
              <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
            </div>
            <h2 class="question-prompt">O‘ng pallaga shunday son qo‘yingki, tarozi muvozanatga kelsin!</h2>

            <div style="max-width:420px;margin:0 auto 16px;">
              <svg viewBox="0 0 400 180" aria-label="Matematik tarozi">
                <polygon points="185,165 215,165 200,70" fill="#4361EE"/>
                <rect x="140" y="165" width="120" height="12" rx="6" fill="#20243A"/>
                <g class="scale-beam" style="transform: rotate(${angle}deg)">
                  <line x1="60" y1="70" x2="340" y2="70" stroke="#20243A" stroke-width="8" stroke-linecap="round"/>
                  <circle cx="200" cy="70" r="10" fill="#FFD166" stroke="#20243A" stroke-width="3"/>
                  <rect x="20" y="84" width="110" height="44" rx="12" fill="#E8EEFF" stroke="#4361EE" stroke-width="3"/>
                  <text x="75" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#20243A">${a} + ${b}</text>
                  <rect x="270" y="84" width="110" height="44" rx="12" fill="#FFF4DC" stroke="#FF9F1C" stroke-width="3"/>
                  <text x="325" y="112" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="20" fill="#20243A">${rightFixed} + ${added || '?'}</text>
                </g>
              </svg>
            </div>

            <div class="options-grid">
              ${choices
                .map(
                  (c) => `
                <button class="option-btn scale-choice" data-val="${c}">
                  <i class="fa-solid fa-cube"></i> ${c}
                </button>`
                )
                .join('')}
            </div>
            ${feedback ? `<div class="feedback-banner ${feedback.type}">${feedback.text}</div>` : ''}
          </div>
        `;

        container.querySelectorAll('.scale-choice').forEach((btn) => {
          btn.addEventListener('click', () => {
            added = Number(btn.dataset.val);
            if (rightFixed + added === target) {
              Audio.correct();
              score += 10;
              draw({
                type: 'success',
                text: `Barakalla! ${a} + ${b} = ${rightFixed} + ${added} (${target} = ${target}). Tarozi tenglashdi!`
              });
              setTimeout(() => {
                if (round < totalRounds) {
                  round++;
                  loadRound();
                } else {
                  onFinish({ won: true, score, message: 'Matematik tarozini muvaffaqiyatli muvozanatladingiz!' });
                }
              }, 1100);
            } else {
              Audio.wrong();
              const hintText =
                rightFixed + added > target
                  ? 'O‘ng tomon og‘irroq bo‘lib ketdi, kichikroq son tanlang.'
                  : 'O‘ng tomon yengilroq, kattaroq son tanlang.';
              draw({ type: 'warning', text: hintText });
            }
          });
        });
      };

      draw();
    };

    loadRound();
  }
};
