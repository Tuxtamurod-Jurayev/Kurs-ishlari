window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['matching'] = {
  title: 'Juftini top',
  description: 'Shakl o‘lchamlarini ularning to‘g‘ri perimetri yoki yuzasi bilan moslashtiring.',
  icon: 'fa-solid fa-puzzle-piece',
  color: '#4361EE',
  createTasks() {
    return [
      {
        grade: 3,
        topic: 'rectangle',
        difficulty: 'medium',
        text: 'Chapdagi shaklni o‘ngdagi to‘g‘ri natija bilan juftlang (barcha 3 juftlikni toping)!',
        hints: ['Kvadrat a=4: P=16 sm.', 'To‘rtburchak 5×2: S=10 sm².', 'Kvadrat a=5: S=25 sm².'],
        render(container) {
          const pairs = [
            { id: 'p1', left: 'Kvadrat (a = 4 sm) perimetri', right: 'P = 16 sm' },
            { id: 'p2', left: 'To‘g‘ri to‘rtburchak (5×2) yuzasi', right: 'S = 10 sm²' },
            { id: 'p3', left: 'Kvadrat (a = 5 sm) yuzasi', right: 'S = 25 sm²' }
          ];
          const rightShuffled = GW.random.shuffle(pairs);
          let selectedLeft = null;
          const matched = new Set();

          const grid = GW.helpers.el('div', { className: 'matching-grid' });
          const colL = GW.helpers.el('div', { className: 'matching-col' });
          const colR = GW.helpers.el('div', { className: 'matching-col' });

          pairs.forEach((p) => {
            const btn = GW.helpers.el('button', {
              type: 'button',
              className: 'option-btn',
              text: p.left,
              'data-id': p.id,
              onClick: () => {
                if (matched.has(p.id)) return;
                colL.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('option-btn--selected'));
                btn.classList.add('option-btn--selected');
                selectedLeft = p.id;
              }
            });
            colL.appendChild(btn);
          });

          rightShuffled.forEach((p) => {
            const btn = GW.helpers.el('button', {
              type: 'button',
              className: 'option-btn',
              text: p.right,
              'data-id': p.id,
              onClick: () => {
                if (!selectedLeft || matched.has(p.id)) return;
                if (selectedLeft === p.id) {
                  matched.add(p.id);
                  GW.audio.play('correct');
                  btn.classList.add('option-btn--correct');
                  const lBtn = colL.querySelector(`[data-id="${p.id}"]`);
                  if (lBtn) lBtn.classList.add('option-btn--correct');
                  selectedLeft = null;
                } else {
                  GW.audio.play('wrong');
                  btn.classList.add('anim-shake');
                  setTimeout(() => btn.classList.remove('anim-shake'), 400);
                }
              }
            });
            colR.appendChild(btn);
          });

          grid.appendChild(colL);
          grid.appendChild(colR);
          container.appendChild(grid);

          return {
            validate: () => ({
              valid: true,
              correct: matched.size === pairs.length,
              message: matched.size === pairs.length ? 'Barcha juftliklar to‘g‘ri topildi!' : 'Barcha 3 ta juftlikni moslashtiring!'
            })
          };
        }
      }
    ];
  }
};
