window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['count-cells'] = {
  title: 'Kataklarni sanang',
  description: 'Shakl ichidagi birlik kvadratlarni sanab, yuzani aniqlang.',
  icon: 'fa-solid fa-table-cells',
  color: '#22C55E',
  createTasks() {
    return [1, 2, 3].map(() => {
      const cols = GW.random.int(2, 6);
      const rows = GW.random.int(2, 4);
      const area = cols * rows;
      return {
        grade: 2,
        topic: 'area',
        difficulty: 'easy',
        type: 'grid-count',
        text: `Shakl ichida nechta birlik kvadrat (katak) bor?`,
        shape: 'rectangle',
        sides: [cols, rows, cols, rows],
        unit: 'katak',
        correctAnswer: area,
        explanation: `${cols} ta ustun × ${rows} ta qator = ${area} ta birlik kvadrat.`,
        hints: ['Har bir qatordagi kataklarni sanang.', `${rows} ta qatorning har birida ${cols} tadan katak bor.`, `Jami ${area} katak.`]
      };
    });
  }
};
