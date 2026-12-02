window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['geometry-maze'] = {
  title: 'Geometrik labirint',
  description: 'To‘g‘ri perimetr va yuza javobiga mos eshikni tanlab, labirintdan chiqing!',
  icon: 'fa-solid fa-compass',
  color: '#4F46E5',
  createTasks() {
    return [
      {
        grade: 2,
        topic: 'perimeter',
        difficulty: 'medium',
        type: 'choice',
        text: 'Labirint eshigi: Tomoni 6 sm bo‘lgan kvadrat perimetriga teng raqamli eshikni tanlang!',
        shape: 'square',
        sides: [6, 6, 6, 6],
        unit: 'sm',
        options: ['12 sm-eshik', '24 sm-eshik', '36 sm-eshik'],
        correctAnswer: '24 sm-eshik',
        explanation: 'P = 4 × 6 = 24 sm. To‘g‘ri eshik ochildi!',
        hints: ['Kvadratning 4 ta tomoni bor.', '4 × 6 ni hisoblang.', '24 sm-eshik.']
      },
      {
        grade: 3,
        topic: 'area',
        difficulty: 'medium',
        type: 'choice',
        text: 'Ikkinchi eshik: Uzunligi 7 sm, eni 4 sm to‘g‘ri to‘rtburchak yuzasiga mos eshikni tanlang!',
        shape: 'rectangle',
        sides: [7, 4, 7, 4],
        unit: 'sm',
        options: ['22 sm²-eshik', '28 sm²-eshik', '11 sm²-eshik'],
        correctAnswer: '28 sm²-eshik',
        explanation: 'S = 7 × 4 = 28 sm². Labirintdan muvaffaqiyatli chiqdingiz!',
        hints: ['Yuza = uzunlik × en.', '7 × 4 ni hisoblang.', '28 sm²-eshik.']
      }
    ];
  }
};
