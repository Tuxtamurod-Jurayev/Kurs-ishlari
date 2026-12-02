window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.comparison = {
  getLabTasks() {
    return [
      {
        grade: 3,
        topic: 'comparison',
        difficulty: 'medium',
        text: '«Chegarami yoki ichki qismmi?»: Bog‘ atrofiga panjara qurish uchun qaysi kattalik kerak?',
        shape: 'rectangle',
        sides: [6, 4, 6, 4],
        unit: 'm',
        type: 'choice',
        options: ['Perimetr (m)', 'Yuza (m²)'],
        correctAnswer: 'Perimetr (m)',
        explanation: 'Panjara bog‘ning tashqi chegarasi bo‘ylab quriladi, shuning uchun Perimetr (m) kerak.',
        hints: ['Panjara bog‘ning chetiga qo‘yiladimi yoki ichiga?', 'Tashqi chegara — Perimetr.', 'Javob: Perimetr (m).']
      },
      {
        grade: 4,
        topic: 'comparison',
        difficulty: 'hard',
        text: '«Perimetri bir xil, yuzasi har xil»: 1×5 va 2×4 to‘g‘ri to‘rtburchaklarni solishtiring. Ikkalasining ham perimetri 12 birlik, lekin qaysi birining yuzasi kattaroq?',
        hints: ['1×5 shakl yuzasi = 5 katak.', '2×4 shakl yuzasi = 8 katak.', '2×4 shaklning yuzasi kattaroq.'],
        render(container) {
          const wrap = GW.helpers.el('div', { className: 'constructor-layout' });
          const left = GW.helpers.el('div', { className: 'card' });
          left.innerHTML = '<h4>1-shakl: 1 × 5</h4><p>P = 12 birlik, S = 5 katak</p>';
          GW.geometryEngine.renderShape(left, { shape: 'rectangle', sides: [5, 1, 5, 1], unit: '' });

          const right = GW.helpers.el('div', { className: 'card' });
          right.innerHTML = '<h4>2-shakl: 2 × 4</h4><p>P = 12 birlik, S = 8 katak</p>';
          GW.geometryEngine.renderShape(right, { shape: 'rectangle', sides: [4, 2, 4, 2], unit: '' });

          wrap.appendChild(left);
          wrap.appendChild(right);
          container.appendChild(wrap);

          let selected = null;
          const opts = GW.helpers.el('div', { className: 'options-grid' });
          ['1 × 5 shakl', '2 × 4 shakl', 'Ikkalasi teng'].forEach((o) => {
            const b = GW.helpers.el('button', {
              type: 'button',
              className: 'option-btn',
              text: o,
              onClick: () => {
                opts.querySelectorAll('.option-btn').forEach((x) => x.classList.remove('option-btn--selected'));
                b.classList.add('option-btn--selected');
                selected = o;
              }
            });
            opts.appendChild(b);
          });
          container.appendChild(opts);

          return {
            validate: () => {
              if (!selected) return { valid: false, message: 'Variantlardan birini tanlang!' };
              const ok = selected === '2 × 4 shakl';
              return {
                valid: true,
                correct: ok,
                message: ok ? 'To‘g‘ri! Perimetr bir xil (12) bo‘lsa ham, 2×4 shaklning yuzasi (8 > 5) katta.' : 'Kataklar sonini (5 va 8) solishtiring.'
              };
            }
          };
        }
      },
      {
        grade: 4,
        topic: 'comparison',
        difficulty: 'hard',
        text: '«Yuzasi bir xil, perimetri har xil»: 1×6 va 2×3 shakllarning yuzasi 6 kvadrat birlikka teng. Qaysi birining perimetri kattaroq?',
        type: 'choice',
        shape: 'rectangle',
        sides: [6, 1, 6, 1],
        unit: '',
        options: ['1 × 6 shakl (P = 14)', '2 × 3 shakl (P = 10)'],
        correctAnswer: '1 × 6 shakl (P = 14)',
        explanation: '1×6 shaklning yuzasi ham 6, lekin cho‘zilgani uchun perimetri 14 > 10.',
        hints: ['P(1×6) = 2×(1+6) = 14.', 'P(2×3) = 2×(2+3) = 10.', '14 > 10.']
      }
    ];
  }
};
