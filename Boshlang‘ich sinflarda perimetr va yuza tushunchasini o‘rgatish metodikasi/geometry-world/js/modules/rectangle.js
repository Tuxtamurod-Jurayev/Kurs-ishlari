window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.rectangle = {
  getTasks() {
    return [
      {
        grade: 3,
        topic: 'rectangle',
        difficulty: 'medium',
        text: '«Bir shakl — ikki natija»: Uzunligi 6 sm, eni 4 sm bo‘lgan to‘g‘ri to‘rtburchakning perimetri va yuzasini hisoblang.',
        hints: ['Perimetr: P = 2 × (6 + 4).', 'Yuza: S = 6 × 4.', 'P = 20 sm, S = 24 sm².'],
        render(container) {
          const layout = GW.helpers.el('div', { className: 'constructor-layout' });
          const stage = GW.helpers.el('div', { className: 'geometry-stage' });
          GW.geometryEngine.renderShape(stage, {
            shape: 'rectangle',
            sides: [6, 4, 6, 4],
            unit: 'sm',
            showArea: true,
            showPerimeter: true
          });

          const controls = GW.helpers.el('div', { className: 'constructor-controls' });
          controls.innerHTML = `
            <div class="legend-bar">
              <span class="legend-item"><span class="legend-swatch legend-swatch--perimeter"></span> Perimetr (sm)</span>
              <span class="legend-item"><span class="legend-swatch legend-swatch--area"></span> Yuza (sm²)</span>
            </div>
          `;
          const pInput = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'P (sm)' });
          const sInput = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'S (sm²)' });
          controls.appendChild(GW.helpers.el('label', { className: 'input-group', text: 'Perimetr (sm):' }, [pInput]));
          controls.appendChild(GW.helpers.el('label', { className: 'input-group', text: 'Yuza (sm²):' }, [sInput]));

          layout.appendChild(stage);
          layout.appendChild(controls);
          container.appendChild(layout);

          return {
            validate: () => {
              const pVal = Number(pInput.value);
              const sVal = Number(sInput.value);
              if (!GW.validation.isPositiveNumber(pVal) || !GW.validation.isPositiveNumber(sVal)) {
                return { valid: false, message: 'Ikkala qiymatni ham kiriting!' };
              }
              const ok = pVal === 20 && sVal === 24;
              return {
                valid: true,
                correct: ok,
                message: ok
                  ? 'Mukammal! P = 20 sm (chegara), S = 24 sm² (ichki maydon).'
                  : 'Qayta tekshiring: P = 2 × (6 + 4), S = 6 × 4.'
              };
            }
          };
        }
      }
    ];
  }
};
