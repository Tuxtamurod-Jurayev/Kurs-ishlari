window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules['real-world'] = {
  getTasks() {
    return [
      {
        grade: 4,
        topic: 'real-world',
        difficulty: 'hard',
        text: 'Sport maydonchasining uzunligi 10 m, eni 6 m. Maydoncha atrofiga chiziq tortish (perimetr) va ichiga chim yotqizish (yuza) qiymatlarini toping.',
        hints: ['Chiziq — chegara (P = 2 × (10 + 6)).', 'Chim — ichki maydon (S = 10 × 6).', 'P = 32 m, S = 60 m².'],
        render(container) {
          const stage = GW.helpers.el('div', { className: 'geometry-stage' });
          GW.geometryEngine.renderShape(stage, { shape: 'rectangle', sides: [10, 6, 10, 6], unit: 'm' });
          container.appendChild(stage);

          const row = GW.helpers.el('div', { className: 'constructor-results' });
          const pIn = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'Chiziq (m)' });
          const sIn = GW.helpers.el('input', { type: 'number', className: 'answer-input', placeholder: 'Chim (m²)' });
          row.appendChild(GW.helpers.el('label', { className: 'input-group', text: 'Perimetr (m):' }, [pIn]));
          row.appendChild(GW.helpers.el('label', { className: 'input-group', text: 'Yuza (m²):' }, [sIn]));
          container.appendChild(row);

          return {
            validate: () => {
              const pv = Number(pIn.value);
              const sv = Number(sIn.value);
              if (!pv || !sv) return { valid: false, message: 'Ikkala javobni ham kiriting!' };
              const ok = pv === 32 && sv === 60;
              return {
                valid: true,
                correct: ok,
                message: ok ? 'Ajoyib quruvchi! P = 32 m, S = 60 m².' : 'P = 2×(10+6)=32 m, S = 10×6=60 m².'
              };
            }
          };
        }
      }
    ];
  }
};
