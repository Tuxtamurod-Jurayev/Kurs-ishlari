window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.FindError = {
  id: 'find-error',
  title: 'Xatoni top',
  description: 'Berilgan yechimlar orasidan xato hisoblanganini aniqlang va tuzating!',
  icon: 'fa-solid fa-magnifying-glass',
  color: '#EF476F',

  render(container, onFinish) {
    const Audio = window.AlgebraWorld.Audio;
    const State = window.AlgebraWorld.State;

    const rounds = [
      {
        items: [
          { text: '14 + 6 = 20', wrong: false },
          { text: '25 − 8 = 16', wrong: true, fix: 17, hint: '25 − 8 = 17 bo‘lishi kerak.' },
          { text: '6 × 5 = 30', wrong: false }
        ]
      },
      {
        items: [
          { text: '(4 + 6) × 2 = 20', wrong: false },
          { text: '5 + 3 × 2 = 16', wrong: true, fix: 11, hint: 'Avval ko‘paytirish: 3 × 2 = 6, keyin 5 + 6 = 11.' },
          { text: '36 ÷ 6 = 6', wrong: false }
        ]
      },
      {
        items: [
          { text: 'x + 9 = 15 → x = 6', wrong: false },
          { text: '20 − x = 8 → x = 12', wrong: false },
          { text: 'x − 5 = 10 → x = 5', wrong: true, fix: 15, hint: 'Kamayuvchini topish uchun: 10 + 5 = 15.' }
        ]
      }
    ];

    let idx = 0;
    let score = 0;

    const draw = (foundWrong = false, msg = null) => {
      const r = rounds[idx];
      const wrongItem = r.items.find((i) => i.wrong);

      container.innerHTML = `
        <div class="gameplay-card anim-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge-tag"><i class="fa-solid fa-magnifying-glass"></i> Topshiriq ${idx + 1} / ${rounds.length}</span>
            <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
          </div>
          <h2 class="question-prompt">${foundWrong ? 'Endi to‘g‘ri javobni kiriting:' : 'Qaysi yechimda xato bor?'}</h2>
          <div style="display:flex;flex-direction:column;gap:12px;margin:16px 0;">
            ${r.items
              .map(
                (it, i) => `
              <button class="option-btn err-opt ${foundWrong && it.wrong ? 'incorrect' : ''}" data-idx="${i}" ${foundWrong ? 'disabled' : ''}>
                ${it.text}
              </button>`
              )
              .join('')}
          </div>
          ${
            foundWrong
              ? `<div class="numeric-input-row">
                  <input type="number" id="err-fix-input" class="input-field answer-input-large" placeholder="To‘g‘ri son">
                  <button class="btn btn-success" id="err-fix-btn"><i class="fa-solid fa-check"></i> Tuzatish</button>
                </div>`
              : ''
          }
          ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
        </div>
      `;

      container.querySelectorAll('.err-opt').forEach((btn) => {
        btn.addEventListener('click', () => {
          const picked = r.items[Number(btn.dataset.idx)];
          if (picked.wrong) {
            Audio.correct();
            draw(true, { type: 'info', text: 'To‘g‘ri topdingiz! Endi ushbu misolning to‘g‘ri qiymatini kiriting.' });
          } else {
            Audio.wrong();
            draw(false, { type: 'warning', text: 'Bu yechim to‘g‘ri! Boshqasini tekshiring.' });
          }
        });
      });

      const fixBtn = container.querySelector('#err-fix-btn');
      if (fixBtn) {
        fixBtn.addEventListener('click', async () => {
          const val = Number(container.querySelector('#err-fix-input').value);
          if (val === wrongItem.fix) {
            Audio.correct();
            score += 15;
            const prof = State.getActiveProfile();
            if (prof) {
              prof.errorsFixed = (prof.errorsFixed || 0) + 1;
              await State.saveActiveProfile();
            }
            if (idx + 1 < rounds.length) {
              idx++;
              draw(false, { type: 'success', text: `Zo‘r! ${wrongItem.hint}` });
            } else {
              onFinish({ won: true, score, message: 'Barcha xatolarni aniqlab, to‘g‘riladingiz!' });
            }
          } else {
            Audio.wrong();
            draw(true, { type: 'warning', text: `Yana urinib ko‘ring. Maslahat: ${wrongItem.hint}` });
          }
        });
      }
    };

    draw();
  }
};
