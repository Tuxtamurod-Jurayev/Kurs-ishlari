window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.Domino = {
  id: 'domino',
  title: 'Matematik domino',
  description: 'Ifoda va uning qiymatini moslashtirib domino juftliklarini tuzing!',
  icon: 'fa-solid fa-cubes',
  color: '#2ECC71',

  render(container, onFinish) {
    const R = window.AlgebraWorld.Random;
    const Audio = window.AlgebraWorld.Audio;

    const pairs = [
      { id: 1, expr: '5 + 7', val: 12 },
      { id: 2, expr: '18 − 9', val: 9 },
      { id: 3, expr: '6 × 4', val: 24 },
      { id: 4, expr: '35 ÷ 5', val: 7 }
    ];

    const leftTiles = R.shuffle(pairs.map((p) => ({ id: p.id, label: p.expr, matched: false })));
    const rightTiles = R.shuffle(pairs.map((p) => ({ id: p.id, label: String(p.val), matched: false })));

    let selectedLeft = null;
    let score = 0;

    const draw = (msg = null) => {
      const matchedCount = leftTiles.filter((t) => t.matched).length;
      container.innerHTML = `
        <div class="gameplay-card anim-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge-tag"><i class="fa-solid fa-cubes"></i> Juftliklar: ${matchedCount} / ${pairs.length}</span>
            <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
          </div>
          <h2 class="question-prompt">Chapdagi ifodani o‘ngdagi to‘g‘ri qiymat bilan birlashtiring:</h2>
          <div class="grid-2" style="margin:16px 0;">
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${leftTiles
                .map(
                  (t) => `
                <button class="option-btn dom-left ${t.matched ? 'correct' : ''} ${selectedLeft === t.id ? 'selected' : ''}" data-id="${t.id}" ${t.matched ? 'disabled' : ''}>
                  ${t.label}
                </button>`
                )
                .join('')}
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              ${rightTiles
                .map(
                  (t) => `
                <button class="option-btn dom-right ${t.matched ? 'correct' : ''}" data-id="${t.id}" ${t.matched ? 'disabled' : ''}>
                  ${t.label}
                </button>`
                )
                .join('')}
            </div>
          </div>
          ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
        </div>
      `;

      container.querySelectorAll('.dom-left').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedLeft = Number(btn.dataset.id);
          Audio.click();
          draw();
        });
      });

      container.querySelectorAll('.dom-right').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (selectedLeft === null) {
            draw({ type: 'info', text: 'Avval chap tomondan biror ifodani tanlang.' });
            return;
          }
          const rightId = Number(btn.dataset.id);
          if (rightId === selectedLeft) {
            Audio.correct();
            score += 10;
            leftTiles.find((t) => t.id === rightId).matched = true;
            rightTiles.find((t) => t.id === rightId).matched = true;
            selectedLeft = null;

            if (leftTiles.every((t) => t.matched)) {
              onFinish({ won: true, score, message: 'Barcha domino juftliklarini to‘g‘ri birlashtirdingiz!' });
            } else {
              draw({ type: 'success', text: 'Ajoyib juftlik!' });
            }
          } else {
            Audio.wrong();
            selectedLeft = null;
            draw({ type: 'warning', text: 'Bu qiymat mos kelmadi. Yana urinib ko‘ring!' });
          }
        });
      });
    };

    draw();
  }
};
