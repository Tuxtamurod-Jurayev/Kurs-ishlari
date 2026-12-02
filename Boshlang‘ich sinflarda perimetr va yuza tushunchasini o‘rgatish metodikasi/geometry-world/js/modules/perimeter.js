window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.perimeter = {
  getTasks() {
    return [
      {
        grade: 2,
        topic: 'perimeter',
        difficulty: 'easy',
        text: 'Bog‘ atrofiga panjara quramiz! Barcha tomonlarni ketma-ket bosing va umumiy perimetrni kiriting.',
        hints: ['Shaklning barcha 4 tomonini bosing.', 'Har bir tomon uzunligini qo‘shing: 5 + 3 + 5 + 3.', 'P = 16 m.'],
        render(container) {
          const sides = [5, 3, 5, 3];
          let selected = [];
          const stage = GW.helpers.el('div', { className: 'geometry-stage' });
          const sumBadge = GW.helpers.el('div', { className: 'formula-box', text: 'P = 0 m' });

          GW.geometryEngine.renderShape(stage, {
            shape: 'rectangle',
            sides,
            unit: 'm',
            interactiveEdges: true,
            showArea: false,
            onEdgeClick: (_idx, _total, activeIndices) => {
              selected = activeIndices;
              GW.audio.play('click');
              const sum = selected.reduce((acc, i) => acc + sides[i], 0);
              const expr = selected.map((i) => sides[i]).join(' + ') || '0';
              sumBadge.textContent = `P = ${expr} = ${sum} m`;
            }
          });

          stage.appendChild(sumBadge);
          container.appendChild(stage);

          const row = GW.helpers.el('div', { className: 'answer-input-row' });
          const input = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'Perimetr...' });
          row.appendChild(input);
          row.appendChild(GW.helpers.el('span', { className: 'badge badge--light', text: 'm' }));
          container.appendChild(row);

          return {
            validate: () => {
              const val = Number(input.value);
              if (!GW.validation.isPositiveNumber(val)) return { valid: false, message: 'Perimetr qiymatini kiriting!' };
              const ok = val === 16;
              return {
                valid: true,
                correct: ok,
                message: ok ? 'Barakalla! P = 5 + 3 + 5 + 3 = 16 m.' : 'Barcha tomonlarni qo‘shib qayta hisoblang.'
              };
            }
          };
        }
      }
    ];
  }
};
