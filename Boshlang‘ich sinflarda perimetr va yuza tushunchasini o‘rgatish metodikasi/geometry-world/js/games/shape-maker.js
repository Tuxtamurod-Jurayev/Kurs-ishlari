window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['shape-maker'] = {
  title: 'Shakl yasovchi',
  description: 'Katakli maydonda berilgan yuzaga mos shakl chizing.',
  icon: 'fa-solid fa-pen-ruler',
  color: '#EC4899',
  createTasks() {
    return [6, 8, 10].map((targetArea) => ({
      grade: 3,
      topic: 'area',
      difficulty: 'medium',
      text: `Katakli maydonda yuzasi roppa-rosa ${targetArea} kvadrat birlik bo‘lgan shakl chizing!`,
      hints: [`${targetArea} ta katakni bosing.`, 'Kataklar sonini pastdagi hisoblagichdan tekshiring.', `Jami ${targetArea} ta katak bo‘lsin.`],
      render(container) {
        const grid = GW.drawingEngine.createShapeCanvas(container, { rows: 5, cols: 7 });
        return {
          validate: () => {
            const area = GW.math.calculateGridArea(grid.getCells());
            const ok = area === targetArea;
            if (ok) GW.state.progress.constructedCount++;
            return {
              valid: true,
              correct: ok,
              message: ok ? `Barakalla! Yuzasi ${targetArea} katakli shakl tayyor.` : `Hozir ${area} katak, ${targetArea} ta bo‘lishi kerak.`
            };
          },
          reset: () => grid.clear()
        };
      }
    }));
  }
};
