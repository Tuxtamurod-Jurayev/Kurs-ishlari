window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Games = window.AlgebraWorld.Games || {};

window.AlgebraWorld.Games.ExpressionBuilder = {
  id: 'expression-builder',
  title: 'Ifodalar konstruktori',
  description: 'Sonlar, harflar va amallar belgilaridan to‘g‘ri matematik ifoda tuzing!',
  icon: 'fa-solid fa-puzzle-piece',
  color: '#F59E0B',

  render(container, onFinish) {
    const Audio = window.AlgebraWorld.Audio;
    const MathUtils = window.AlgebraWorld.MathUtils;

    const challenges = [
      {
        prompt: 'Qiymati 16 ga teng bo‘ladigan ifoda tuzing:',
        target: 16,
        tokens: ['10', '6', '4', '+', '−', '×']
      },
      {
        prompt: 'Qiymati 20 ga teng bo‘ladigan ifoda tuzing:',
        target: 20,
        tokens: ['5', '4', '2', '×', '+', '−']
      },
      {
        prompt: 'Qiymati 15 ga teng bo‘ladigan ifoda tuzing:',
        target: 15,
        tokens: ['3', '5', '12', '×', '+', '−']
      }
    ];

    let idx = 0;
    let built = [];
    let score = 0;

    const draw = (msg = null) => {
      const ch = challenges[idx];
      container.innerHTML = `
        <div class="gameplay-card anim-card-enter">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge-tag"><i class="fa-solid fa-puzzle-piece"></i> Topshiriq ${idx + 1} / ${challenges.length}</span>
            <span class="stat-pill"><i class="fa-solid fa-star"></i> ${score} ball</span>
          </div>
          <h2 class="question-prompt">${ch.prompt}</h2>
          <div class="math-expression-box" id="builder-drop-zone">
            ${built.length ? built.join(' ') : '<span style="color:#94A3B8;font-size:1.2rem;">Quyidagi bloklarni bosing yoki sudrang</span>'}
          </div>
          <div class="drag-bank">
            ${ch.tokens
              .map(
                (tok) => `
              <button class="drag-tile builder-tok" draggable="true" data-tok="${tok}">${tok}</button>`
              )
              .join('')}
          </div>
          <div class="gameplay-footer-actions">
            <button class="btn btn-soft" id="builder-clear"><i class="fa-solid fa-eraser"></i> Tozalash</button>
            <button class="btn btn-success" id="builder-check"><i class="fa-solid fa-check"></i> Tekshirish</button>
          </div>
          ${msg ? `<div class="feedback-banner ${msg.type}">${msg.text}</div>` : ''}
        </div>
      `;

      const dropZone = container.querySelector('#builder-drop-zone');
      dropZone.addEventListener('dragover', (e) => e.preventDefault());
      dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        const tok = e.dataTransfer.getData('text/plain');
        if (tok) {
          built.push(tok);
          Audio.click();
          draw();
        }
      });

      container.querySelectorAll('.builder-tok').forEach((btn) => {
        btn.addEventListener('dragstart', (e) => {
          e.dataTransfer.setData('text/plain', btn.dataset.tok);
        });
        btn.addEventListener('click', () => {
          built.push(btn.dataset.tok);
          Audio.click();
          draw();
        });
      });

      container.querySelector('#builder-clear').addEventListener('click', () => {
        built = [];
        draw();
      });

      container.querySelector('#builder-check').addEventListener('click', () => {
        const exprStr = built.join(' ');
        const val = MathUtils.evaluateExpression(exprStr);
        if (val !== null && Math.abs(val - ch.target) < 1e-6) {
          Audio.correct();
          score += 15;
          if (idx + 1 < challenges.length) {
            idx++;
            built = [];
            draw({ type: 'success', text: `Barakalla! ${exprStr} = ${ch.target}` });
          } else {
            onFinish({ won: true, score, message: 'Siz haqiqiy ifoda konstruktorisiz!' });
          }
        } else {
          Audio.wrong();
          draw({
            type: 'warning',
            text: val === null ? 'Ifoda to‘liq emas. Masalan: 10 + 6' : `Sizning ifodangiz qiymati ${val}, kerakli qiymat esa ${ch.target}.`
          });
        }
      });
    };

    draw();
  }
};
