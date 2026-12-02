window.GW = window.GW || {};

GW.questionGenerator = {
  recentKeys: new Set(),

  generate({ grade = 2, topic = 'all', difficulty = 'all' } = {}) {
    const chosenTopic = topic === 'all'
      ? GW.random.pick(['shapes', 'perimeter', 'area', 'measurement', 'rectangle', 'real-world'])
      : topic;

    for (let attempt = 0; attempt < 10; attempt++) {
      const q = this._buildByTopic(Number(grade), chosenTopic, difficulty);
      const key = `${q.topic}:${q.text}`;
      if (!this.recentKeys.has(key) || attempt === 9) {
        this.recentKeys.add(key);
        if (this.recentKeys.size > 40) {
          const first = this.recentKeys.values().next().value;
          this.recentKeys.delete(first);
        }
        return q;
      }
    }
  },

  _buildByTopic(grade, topic, difficulty) {
    if (topic === 'shapes') {
      const shape = GW.random.pick(GW.state.data.shapes);
      return {
        id: `GEN_${Date.now()}`,
        grade,
        topic: 'shapes',
        difficulty: 'easy',
        type: 'choice',
        text: `Qaysi shaklning ${shape.sides} ta tomoni va ${shape.vertices} ta uchi bor?`,
        shape: shape.id,
        sides: [],
        unit: '',
        correctAnswer: shape.name,
        options: GW.random.shuffle(['Kvadrat', 'Uchburchak', 'Beshburchak', 'Oltiburchak', 'Doira'].slice(0, 4).includes(shape.name)
          ? ['Kvadrat', 'Uchburchak', 'Beshburchak', 'Oltiburchak']
          : [shape.name, 'Kvadrat', 'Uchburchak', 'Beshburchak']),
        explanation: `${shape.name} — ${shape.sides} ta tomoni va ${shape.vertices} ta uchi bor.`,
        hints: ['Shaklning tomonlarini sanang.', 'Uchlari sonini ham tekshiring.', `Javob: ${shape.name}.`]
      };
    }

    if (topic === 'measurement') {
      const dm = GW.random.int(2, 9);
      return {
        id: `GEN_${Date.now()}`,
        grade,
        topic: 'measurement',
        difficulty: 'medium',
        type: 'number',
        text: `${dm} dm necha santimetr (sm) ga teng?`,
        shape: 'line',
        sides: [dm * 10],
        unit: 'sm',
        correctAnswer: dm * 10,
        explanation: `1 dm = 10 sm, demak ${dm} dm = ${dm * 10} sm.`,
        hints: ['1 detsimetrda 10 sm bor.', `${dm} ni 10 ga ko‘paytiring.`, `${dm} × 10 = ${dm * 10} sm.`]
      };
    }

    if (topic === 'area' || topic === 'rectangle') {
      const a = GW.random.int(3, grade >= 3 ? 12 : 6);
      const b = GW.random.int(2, grade >= 3 ? 9 : 5);
      const isArea = topic === 'area' || GW.random.int(0, 1) === 1;
      const ans = isArea ? GW.math.rectangleArea(a, b) : GW.math.rectanglePerimeter(a, b);
      const unit = isArea ? 'sm²' : 'sm';
      return {
        id: `GEN_${Date.now()}`,
        grade,
        topic,
        difficulty: difficulty === 'all' ? 'medium' : difficulty,
        type: 'number',
        text: isArea
          ? `Uzunligi ${a} sm, eni ${b} sm bo‘lgan to‘g‘ri to‘rtburchakning yuzasini toping.`
          : `Uzunligi ${a} sm, eni ${b} sm bo‘lgan to‘g‘ri to‘rtburchakning perimetrini toping.`,
        shape: 'rectangle',
        sides: [a, b, a, b],
        expectedPerimeter: GW.math.rectanglePerimeter(a, b),
        expectedArea: GW.math.rectangleArea(a, b),
        unit,
        correctAnswer: ans,
        explanation: isArea
          ? `S = ${a} × ${b} = ${ans} sm²`
          : `P = 2 × (${a} + ${b}) = ${ans} sm`,
        hints: [
          isArea ? 'Yuza — ichki maydon (S = a × b).' : 'Perimetr — barcha tomonlar yig‘indisi.',
          isArea ? `${a} va ${b} ni ko‘paytiring.` : `2 × (${a} + ${b}) ni hisoblang.`,
          `To‘g‘ri javob: ${ans} ${unit}.`
        ]
      };
    }

    if (topic === 'real-world') {
      const a = GW.random.int(4, 12);
      const b = GW.random.int(3, 8);
      const isFence = GW.random.int(0, 1) === 1;
      const ans = isFence ? GW.math.rectanglePerimeter(a, b) : GW.math.rectangleArea(a, b);
      const unit = isFence ? 'm' : 'm²';
      return {
        id: `GEN_${Date.now()}`,
        grade,
        topic: 'real-world',
        difficulty: 'hard',
        type: 'number',
        text: isFence
          ? `Uzunligi ${a} m, eni ${b} m bo‘lgan hovli atrofiga necha metr panjara kerak?`
          : `Uzunligi ${a} m, eni ${b} m bo‘lgan xona poliga necha m² gilam kerak?`,
        shape: 'rectangle',
        sides: [a, b, a, b],
        unit,
        correctAnswer: ans,
        explanation: isFence
          ? `Panjara tashqi chegara bo‘ylab qo‘yiladi: P = 2 × (${a} + ${b}) = ${ans} m.`
          : `Gilam ichki yuzani qoplaydi: S = ${a} × ${b} = ${ans} m².`,
        hints: [
          isFence ? 'Panjara chegaraga qo‘yiladi (Perimetr).' : 'Gilam ichki polga solinadi (Yuza).',
          isFence ? 'To‘rtta tomon uzunligini qo‘shing.' : 'Uzunlikni eniga ko‘paytiring.',
          `Javob: ${ans} ${unit}.`
        ]
      };
    }

    // Default: perimeter of square
    const side = GW.random.int(3, 12);
    const p = GW.math.squarePerimeter(side);
    return {
      id: `GEN_${Date.now()}`,
      grade,
      topic: 'perimeter',
      difficulty: 'easy',
      type: 'number',
      text: `Tomoni ${side} sm bo‘lgan kvadratning perimetrini toping.`,
      shape: 'square',
      sides: [side, side, side, side],
      expectedPerimeter: p,
      expectedArea: GW.math.squareArea(side),
      unit: 'sm',
      correctAnswer: p,
      explanation: `P = 4 × ${side} = ${p} sm.`,
      hints: ['Kvadratning 4 ta teng tomoni bor.', `4 ta ${side} ni qo‘shing.`, `P = ${p} sm.`]
    };
  }
};
