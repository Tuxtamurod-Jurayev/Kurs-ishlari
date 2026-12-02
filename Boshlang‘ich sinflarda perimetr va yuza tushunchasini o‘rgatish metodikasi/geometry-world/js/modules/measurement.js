window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.measurement = {
  getTasks() {
    return [
      {
        grade: 2,
        topic: 'measurement',
        difficulty: 'easy',
        text: 'Virtual chizg‘ichni kesma ostiga olib keling va uning uzunligini santimetrda (sm) aniqlang!',
        hints: ['Chizg‘ichning 0 nuqtasini kesmaning chap uchiga to‘g‘rilang.', 'O‘ng uchi nechanchi raqamga to‘g‘ri kelganini o‘qing.', 'Kesma uzunligi 7 sm.'],
        render(container) {
          GW.measurementEngine.renderRulerStage(container, { lengthCm: 7, label: 'AB kesma' });
          const row = GW.helpers.el('div', { className: 'answer-input-row' });
          const input = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'Uzunlik...' });
          row.appendChild(input);
          row.appendChild(GW.helpers.el('span', { className: 'badge badge--purple', text: 'sm' }));
          container.appendChild(row);

          return {
            validate: () => {
              const val = Number(input.value);
              if (!GW.validation.isPositiveNumber(val)) return { valid: false, message: 'O‘lchangan sonni kiriting!' };
              const ok = val === 7;
              return {
                valid: true,
                correct: ok,
                message: ok ? 'To‘g‘ri! Kesma uzunligi 7 sm.' : 'Chizg‘ichni 0 nuqtadan boshlab aniqroq qo‘yib ko‘ring.'
              };
            }
          };
        }
      }
    ];
  }
};
