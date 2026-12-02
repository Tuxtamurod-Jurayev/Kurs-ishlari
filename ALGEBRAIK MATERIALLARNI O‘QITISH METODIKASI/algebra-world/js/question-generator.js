window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.QuestionGenerator = {
  recentSignatures: new Set(),

  getGradeConfig(grade) {
    const g = Number(grade) || 1;
    const defaults = {
      1: { max: 20, ops: ['+', '-'], parens: false, vars: false },
      2: { max: 100, ops: ['+', '-', '*'], parens: true, vars: true },
      3: { max: 100, ops: ['+', '-', '*', '/'], parens: true, vars: true },
      4: { max: 1000, ops: ['+', '-', '*', '/'], parens: true, vars: true }
    };
    return defaults[g] || defaults[1];
  },

  generateSessionQuestions(worldId, grade, count = 6, difficulty = 'auto') {
    const State = window.AlgebraWorld.State;
    const Random = window.AlgebraWorld.Random;
    const g = Number(grade) || 1;

    // 1. Pull matching curated questions from JSON bank
    let bankMatches = State.questionBank.filter((q) => {
      if (q.worldId !== worldId) return false;
      if (q.grade > g) return false;
      if (difficulty !== 'auto' && q.difficulty !== difficulty) return false;
      return !this.recentSignatures.has(q.id);
    });

    bankMatches = Random.shuffle(bankMatches);
    const selected = bankMatches.slice(0, Math.min(count, Math.ceil(count * 0.6)));
    selected.forEach((q) => this.recentSignatures.add(q.id));

    // 2. Fill remaining slots with dynamically generated non-repeating tasks
    let guard = 0;
    while (selected.length < count && guard < 40) {
      guard++;
      const gen = this.generateOne(worldId, g, difficulty);
      if (gen && !this.recentSignatures.has(gen.expression)) {
        this.recentSignatures.add(gen.expression);
        selected.push(gen);
      }
    }

    if (this.recentSignatures.size > 150) {
      this.recentSignatures.clear();
    }

    return Random.shuffle(selected);
  },

  generateOne(worldId, grade, difficulty = 'auto') {
    const targetWorld =
      worldId === 'knowledge-palace'
        ? window.AlgebraWorld.Random.pick([
            'numbers-town',
            'letters-garden',
            'equality-castle',
            'unknown-maze',
            'equations-tower',
            'patterns-island'
          ])
        : worldId;

    switch (targetWorld) {
      case 'numbers-town':
        return this.genNumericExpression(grade, difficulty);
      case 'letters-garden':
        return this.genVariableExpression(grade, difficulty);
      case 'equality-castle':
        return this.genComparison(grade);
      case 'unknown-maze':
        return this.genUnknownNumber(grade);
      case 'equations-tower':
        return this.genEquation(grade);
      case 'patterns-island':
        return this.genPattern(grade);
      default:
        return this.genNumericExpression(grade, difficulty);
    }
  },

  genNumericExpression(grade) {
    const R = window.AlgebraWorld.Random;
    const cfg = this.getGradeConfig(grade);
    const op = R.pick(cfg.ops);
    let a, b, answer, disp;

    if (op === '+') {
      a = R.int(2, Math.floor(cfg.max * 0.5));
      b = R.int(2, Math.floor(cfg.max * 0.45));
      answer = a + b;
      disp = `${a} + ${b}`;
    } else if (op === '-') {
      a = R.int(8, cfg.max);
      b = R.int(2, a - 1);
      answer = a - b;
      disp = `${a} − ${b}`;
    } else if (op === '*') {
      a = R.int(2, grade >= 4 ? 15 : 9);
      b = R.int(2, grade >= 4 ? 12 : 9);
      answer = a * b;
      disp = `${a} × ${b}`;
    } else {
      b = R.int(2, 9);
      answer = R.int(2, grade >= 4 ? 15 : 9);
      a = b * answer;
      disp = `${a} ÷ ${b}`;
    }

    const useChoice = R.int(0, 1) === 0;
    return {
      id: `gen-num-${Date.now()}-${R.int(100, 999)}`,
      worldId: 'numbers-town',
      grade,
      difficulty: grade <= 2 ? 'easy' : 'medium',
      type: useChoice ? 'single-choice' : 'numeric',
      prompt: `Ifodaning qiymatini hisoblang: ${disp}`,
      expression: `${disp} = ?`,
      answer,
      options: useChoice ? R.buildDistractorOptions(answer, 4, 0) : null,
      hint: 'Amalni diqqat bilan bajaring.',
      explanation: `${disp} = ${answer}.`
    };
  },

  genVariableExpression(grade) {
    const R = window.AlgebraWorld.Random;
    const effGrade = Math.max(2, grade);
    const letter = R.pick(['a', 'b', 'x', 'y']);
    const val = R.int(3, effGrade >= 4 ? 20 : 12);
    const k = R.int(2, effGrade >= 3 ? 5 : 1);
    const c = R.int(2, 15);

    let expr, answer, expl;
    if (effGrade === 2) {
      expr = `${letter} + ${c}`;
      answer = val + c;
      expl = `${letter} = ${val} bo‘lsa, ${val} + ${c} = ${answer}.`;
    } else {
      expr = `${k} × ${letter} + ${c}`;
      answer = k * val + c;
      expl = `${k} × ${val} + ${c} = ${k * val} + ${c} = ${answer}.`;
    }

    return {
      id: `gen-var-${Date.now()}-${R.int(100, 999)}`,
      worldId: 'letters-garden',
      grade,
      difficulty: effGrade >= 3 ? 'medium' : 'easy',
      type: 'single-choice',
      prompt: `Agar ${letter} = ${val} bo‘lsa, ifoda qiymatini toping:`,
      expression: `${expr}  (${letter} = ${val})`,
      answer,
      options: R.buildDistractorOptions(answer, 4, 0),
      hint: `${letter} harfi o‘rniga ${val} sonini qo‘ying.`,
      explanation: expl
    };
  },

  genComparison(grade) {
    const R = window.AlgebraWorld.Random;
    const M = window.AlgebraWorld.MathUtils;
    const maxN = grade === 1 ? 15 : grade === 2 ? 40 : 80;
    const a1 = R.int(3, maxN);
    const a2 = R.int(2, 15);
    const b1 = R.int(3, maxN);
    const b2 = R.int(2, 15);

    const leftExpr = `${a1} + ${a2}`;
    const rightExpr = `${b1} + ${b2}`;
    const leftVal = a1 + a2;
    const rightVal = b1 + b2;
    const sign = M.compareValues(leftVal, rightVal);

    return {
      id: `gen-cmp-${Date.now()}-${R.int(100, 999)}`,
      worldId: 'equality-castle',
      grade,
      difficulty: 'easy',
      type: 'symbol-choice',
      prompt: 'Ikki ifoda orasiga to‘g‘ri belgini (=, >, <) qo‘ying:',
      expression: `${leftExpr}  [ ? ]  ${rightExpr}`,
      leftExpr,
      rightExpr,
      answer: sign,
      options: ['=', '>', '<'],
      hint: `Chap tomon: ${leftVal}, o‘ng tomon qiymatini ham hisoblang.`,
      explanation: `${leftExpr} = ${leftVal} va ${rightExpr} = ${rightVal}. Demak belgi "${sign}".`
    };
  },

  genUnknownNumber(grade) {
    const R = window.AlgebraWorld.Random;
    const x = R.int(2, grade === 1 ? 10 : 20);
    const a = R.int(2, grade === 1 ? 9 : 25);
    const op = grade >= 3 ? R.pick(['+', '-', '*']) : R.pick(['+', '-']);

    let expr, expl;
    if (op === '+') {
      const b = x + a;
      expr = `□ + ${a} = ${b}`;
      expl = `Noma’lum qo‘shiluvchini topish uchun: ${b} − ${a} = ${x}.`;
    } else if (op === '-') {
      const b = x + a;
      expr = `${b} − □ = ${a}`;
      expl = `Noma’lum ayriluvchini topish uchun: ${b} − ${a} = ${x}.`;
    } else {
      const b = x * a;
      expr = `□ × ${a} = ${b}`;
      expl = `Noma’lum ko‘paytuvchini topish uchun: ${b} ÷ ${a} = ${x}.`;
    }

    return {
      id: `gen-unk-${Date.now()}-${R.int(100, 999)}`,
      worldId: 'unknown-maze',
      grade,
      difficulty: 'medium',
      type: 'single-choice',
      prompt: 'Bo‘sh katak (□) o‘rniga mos sonni toping:',
      expression: expr,
      answer: x,
      options: R.buildDistractorOptions(x, 4, 1),
      hint: 'Teskari amaldan foydalaning.',
      explanation: expl
    };
  },

  genEquation(grade) {
    const R = window.AlgebraWorld.Random;
    const x = R.int(2, grade <= 2 ? 15 : 25);
    const a = R.int(3, grade <= 2 ? 20 : 30);
    const useMul = grade >= 3 && R.int(0, 1) === 1;

    let expr, expl;
    if (useMul) {
      const k = R.int(2, 8);
      const res = k * x;
      expr = `${k} × x = ${res}`;
      expl = `x = ${res} ÷ ${k} = ${x}. Tekshirish: ${k} × ${x} = ${res}.`;
    } else {
      const res = x + a;
      expr = `x + ${a} = ${res}`;
      expl = `x = ${res} − ${a} = ${x}. Tekshirish: ${x} + ${a} = ${res}.`;
    }

    return {
      id: `gen-eq-${Date.now()}-${R.int(100, 999)}`,
      worldId: 'equations-tower',
      grade,
      difficulty: 'medium',
      type: 'equation-steps',
      prompt: 'Tenglamani yeching va x ning qiymatini toping:',
      expression: expr,
      answer: x,
      options: R.buildDistractorOptions(x, 4, 1),
      hint: 'Noma’lum komponentni aniqlab, teskari amalni bajaring.',
      explanation: expl
    };
  },

  genPattern(grade) {
    const R = window.AlgebraWorld.Random;
    const start = R.int(1, 10);
    const step = R.int(2, grade >= 3 ? 7 : 4);
    const seq = [start, start + step, start + step * 2, start + step * 3];
    const answer = start + step * 4;
    const expr = `${seq.join(', ')}, □`;

    return {
      id: `gen-pat-${Date.now()}-${R.int(100, 999)}`,
      worldId: 'patterns-island',
      grade,
      difficulty: 'easy',
      type: 'single-choice',
      prompt: 'Ketma-ketlik qonuniyatini aniqlang va keyingi sonni toping:',
      expression: expr,
      answer,
      options: R.buildDistractorOptions(answer, 4, 1),
      hint: `Har bir keyingi son ${step} taga ortib bormoqda.`,
      explanation: `Har bir qadamda +${step} qo‘shiladi: ${seq[3]} + ${step} = ${answer}.`
    };
  }
};
