window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.square = {
  getTasks() {
    return [
      {
        grade: 3,
        topic: 'area',
        difficulty: 'medium',
        text: '«Shartga mos shakl yarat»: Katakli maydonda yuzasi roppa-rosa 9 kvadrat birlik bo‘lgan shakl chizing!',
        hints: ['9 ta katakni bosing.', 'Masalan, 3×3 kvadrat yasashingiz mumkin.', 'Jami 9 ta katak belgilangach, Tekshirishni bosing.'],
        render(container) {
          const grid = GW.drawingEngine.createShapeCanvas(container, { rows: 5, cols: 7 });
          return {
            validate: () => {
              const cells = grid.getCells();
              const area = GW.math.calculateGridArea(cells);
              const ok = area === 9;
              if (ok) GW.state.progress.constructedCount++;
              return {
                valid: true,
                correct: ok,
                message: ok
                  ? `Ajoyib! Siz yuzasi 9 kvadrat birlik (perimetri ${GW.math.calculateGridPerimeter(cells)} birlik) shakl yaratdingiz.`
                  : `Hozir yuza ${area} katak. 9 ta katak bo‘lishi kerak!`
              };
            },
            reset: () => grid.clear()
          };
        }
      },
      {
        grade: 4,
        topic: 'perimeter',
        difficulty: 'hard',
        text: '«Shartga mos shakl yarat»: Perimetri roppa-rosa 12 birlik bo‘lgan tutash shakl chizing!',
        hints: ['Perimetr tashqi chegaradagi kesmalar sonidir.', 'Masalan, 3×3 kvadrat (P=12) yoki 1×5 to‘g‘ri to‘rtburchak (P=12) chizing.', 'Yuqoridagi Perimetr hisoblagichini kuzating.'],
        render(container) {
          const grid = GW.drawingEngine.createShapeCanvas(container, { rows: 6, cols: 7 });
          return {
            validate: () => {
              const cells = grid.getCells();
              if (cells.length === 0) return { valid: false, message: 'Avval kataklarni belgilang!' };
              const perim = GW.math.calculateGridPerimeter(cells);
              const ok = perim === 12;
              if (ok) GW.state.progress.constructedCount++;
              return {
                valid: true,
                correct: ok,
                message: ok
                  ? `Barakalla! Perimetri 12 birlik, yuzasi ${cells.length} katakli shakl yaratdingiz.`
                  : `Hozir perimetr ${perim} birlik. 12 birlik bo‘lishi kerak!`
              };
            },
            reset: () => grid.clear()
          };
        }
      }
    ];
  }
};

GW.modules.constructor = GW.modules.square;
