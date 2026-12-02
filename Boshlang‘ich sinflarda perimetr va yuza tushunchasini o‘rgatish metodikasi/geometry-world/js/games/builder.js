window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['builder'] = {
  title: 'Quruvchi',
  description: 'Uy va bog‘ loyihasini berilgan o‘lchamlarga mos ravishda yarating.',
  icon: 'fa-solid fa-helmet-safety',
  color: '#EAB308',
  createTasks() {
    return [
      {
        grade: 4,
        topic: 'real-world',
        difficulty: 'hard',
        text: 'Gulzor loyihasi: Katakli maydonda yuzasi 12 katak va perimetri 14 birlik bo‘lgan to‘g‘ri to‘rtburchak gulzor yarating (masalan 3×4)!',
        hints: ['3 × 4 = 12 katak.', '3×4 to‘rtburchak perimetri = 2×(3+4) = 14.', '3 qator va 4 ustun katakni belgilang.'],
        render(container) {
          const grid = GW.drawingEngine.createShapeCanvas(container, { rows: 6, cols: 7 });
          return {
            validate: () => {
              const cells = grid.getCells();
              const area = GW.math.calculateGridArea(cells);
              const perim = GW.math.calculateGridPerimeter(cells);
              const ok = area === 12 && perim === 14;
              if (ok) GW.state.progress.constructedCount++;
              return {
                valid: true,
                correct: ok,
                message: ok
                  ? 'Mukammal loyiha! Gulzor yuzasi 12 katak, perimetri 14 birlik.'
                  : `Hozir yuza=${area}, perimetr=${perim}. Yuza=12 va perimetr=14 bo‘lishi kerak!`
              };
            },
            reset: () => grid.clear()
          };
        }
      }
    ];
  }
};
