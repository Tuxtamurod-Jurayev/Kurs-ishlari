window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['ruler-master'] = {
  title: 'O‘lchov ustasi',
  description: 'Virtual chizg‘ich yordamida kesmalar uzunligini aniq o‘lchang.',
  icon: 'fa-solid fa-ruler',
  color: '#7950D8',
  createTasks() {
    return [4, 6, 8].map((len) => ({
      grade: 2,
      topic: 'measurement',
      difficulty: 'medium',
      text: `Virtual chizg‘ichni siljitib, kesma uzunligini (sm) aniqlang.`,
      hints: ['Chizg‘ichning 0 belgisini chap nuqtaga qo‘ying.', 'O‘ng nuqtaga mos kelgan sonni o‘qing.', `Kesma uzunligi ${len} sm.`],
      render(container) {
        GW.measurementEngine.renderRulerStage(container, { lengthCm: len, label: 'Kesma' });
        const row = GW.helpers.el('div', { className: 'answer-input-row' });
        const input = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'sm' });
        row.appendChild(input);
        row.appendChild(GW.helpers.el('span', { className: 'badge badge--purple', text: 'sm' }));
        container.appendChild(row);
        return {
          validate: () => {
            const v = Number(input.value);
            if (!v) return { valid: false, message: 'Uzunlikni kiriting!' };
            return {
              valid: true,
              correct: v === len,
              message: v === len ? `To‘g‘ri! Uzunlik ${len} sm.` : 'Chizg‘ichni yana bir bor tekshirib ko‘ring.'
            };
          }
        };
      }
    }));
  }
};
