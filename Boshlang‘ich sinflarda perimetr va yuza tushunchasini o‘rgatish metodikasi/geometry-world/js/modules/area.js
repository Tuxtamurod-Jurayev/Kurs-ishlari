window.GW = window.GW || {};
GW.modules = GW.modules || {};

GW.modules.area = {
  getTasks() {
    return [
      {
        grade: 2,
        topic: 'area',
        difficulty: 'easy',
        text: 'Ajratilgan to‘g‘ri to‘rtburchak ichidagi barcha kataklarni bo‘yang va uning yuzasini aniqlang!',
        hints: ['Ko‘k chiziqli kataklarning barchasini bosing.', 'Har bir katak — 1 kvadrat birlik.', 'Jami 4 × 3 = 12 ta katak bo‘yalishi kerak.'],
        render(container) {
          const target = [];
          for (let y = 1; y <= 3; y++) {
            for (let x = 1; x <= 4; x++) target.push([x, y]);
          }
          const grid = GW.gridEngine.createGrid(container, {
            rows: 5,
            cols: 6,
            targetCells: target,
            mode: 'paint-target'
          });
          return {
            validate: () => {
              const cells = grid.getCells();
              const ok = cells.length === target.length;
              return {
                valid: true,
                correct: ok,
                message: ok
                  ? 'Ajoyib! Shakl ichida 12 ta birlik kvadrat bor, demak S = 12 kvadrat birlik.'
                  : `Hozir ${cells.length} ta katak bo‘yaldi. Barcha ${target.length} ta katakni bo‘yang!`
              };
            },
            reset: () => grid.clear()
          };
        }
      }
    ];
  }
};
