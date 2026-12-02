window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['fence-builder'] = {
  title: 'Panjara quruvchi',
  description: 'Shakl atrofiga panjara o‘rnatib, kerakli uzunlikni hisoblang.',
  icon: 'fa-solid fa-draw-polygon',
  color: '#F59E0B',
  createTasks() {
    return [1, 2, 3].map(() => {
      const a = GW.random.int(3, 8);
      const b = GW.random.int(2, 6);
      const p = GW.math.rectanglePerimeter(a, b);
      return {
        grade: 2,
        topic: 'perimeter',
        difficulty: 'easy',
        type: 'number',
        text: `Uzunligi ${a} m, eni ${b} m bo‘lgan bog‘ atrofiga necha metr panjara kerak?`,
        shape: 'rectangle',
        sides: [a, b, a, b],
        unit: 'm',
        correctAnswer: p,
        explanation: `Panjara uzunligi: P = 2 × (${a} + ${b}) = ${p} m.`,
        hints: ['Barcha 4 tomonni qo‘shing.', `${a} + ${b} + ${a} + ${b}`, `Javob: ${p} m.`]
      };
    });
  }
};
