(function (global) {
  'use strict';

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getMaxForDifficulty(diff) {
    switch (Number(diff)) {
      case 1: return 10;
      case 2: return 20;
      case 3: return 100;
      case 4: return 1000;
      case 5: return 9999;
      case 6: return 9999;
      default: return 20;
    }
  }

  function generateAddTask(diff, stageIndex = 0) {
    const max = getMaxForDifficulty(diff);
    let a, b, visualType = 'objects', concept = 'Miqdorlarni birlashtirish';

    if (diff <= 1) {
      a = randInt(1, 6);
      b = randInt(1, 10 - a);
      visualType = stageIndex >= 1 ? 'numberline' : 'objects';
      if (stageIndex >= 1) concept = 'Sonlar chizig‘ida qo‘shish';
    } else if (diff === 2) {
      a = randInt(3, 12);
      b = randInt(1, 20 - a);
      visualType = stageIndex % 2 === 0 ? 'objects' : 'numberline';
      concept = visualType === 'numberline' ? 'Sonlar chizig‘ida qo‘shish' : 'Qo‘shiluvchilar va yig‘indi';
    } else {
      a = randInt(Math.floor(max * 0.1), Math.floor(max * 0.6));
      b = randInt(Math.floor(max * 0.1), max - a);
      visualType = 'column';
      concept = 'Ustun shaklida qo‘shish';
    }

    if (stageIndex === 4 && Math.random() < 0.4) {
      b = 0;
      concept = 'Nolni qo‘shish xossasi';
    }

    return {
      type: 'numeric',
      opCategory: 'add',
      op: '+',
      a,
      b,
      answer: a + b,
      expression: `${a} + ${b} = ?`,
      prompt: visualType === 'objects'
        ? `${a} ta olma va ${b} ta olmani birlashtiring. Jami nechta olma bo‘ladi?`
        : `${a} va ${b} sonlarining yig‘indisini toping:`,
      visualType,
      concept,
      allowInverseCheck: true
    };
  }

  function generateSubTask(diff, stageIndex = 0) {
    const max = getMaxForDifficulty(diff);
    let a, b, visualType = 'objects', concept = 'Miqdorni kamaytirish';

    if (diff <= 1) {
      a = randInt(3, 10);
      b = randInt(1, a - 1);
      visualType = stageIndex >= 1 ? 'numberline' : 'objects';
      if (stageIndex >= 1) concept = 'Sonlar chizig‘ida ayirish';
    } else if (diff === 2) {
      a = randInt(6, 20);
      b = randInt(1, a - 1);
      visualType = stageIndex % 2 === 0 ? 'objects' : 'numberline';
      concept = visualType === 'numberline' ? 'Sonlar chizig‘ida ayirish' : 'Kamayuvchi, ayiriluvchi va ayirma';
    } else {
      a = randInt(Math.floor(max * 0.3), max);
      b = randInt(Math.floor(max * 0.1), a - 1);
      visualType = 'column';
      concept = 'Qarz olish va ustun shaklida ayirish';
    }

    if (stageIndex === 4 && Math.random() < 0.35) {
      b = Math.random() < 0.5 ? 0 : a;
      concept = b === 0 ? 'Nolni ayirish' : 'Sonni o‘zidan ayirish';
    }

    return {
      type: 'numeric',
      opCategory: 'sub',
      op: '-',
      a,
      b,
      answer: a - b,
      expression: `${a} − ${b} = ?`,
      prompt: visualType === 'objects'
        ? `${a} ta shardan ${b} tasini olib tashlang. Nechta shar qoladi?`
        : `${a} dan ${b} ni ayiring:`,
      visualType,
      concept,
      allowInverseCheck: true
    };
  }

  function generateMulTask(diff, stageIndex = 0) {
    let a, b, visualType = 'baskets', concept = 'Teng qo‘shiluvchilar yig‘indisi';

    if (diff <= 2) {
      a = randInt(2, 5);
      b = randInt(2, 5);
      visualType = stageIndex % 2 === 0 ? 'baskets' : 'array';
      concept = visualType === 'array' ? 'Geometrik joylashuv (jadval)' : 'Teng qo‘shiluvchilar va ko‘paytirish';
    } else if (diff === 3) {
      a = randInt(2, 9);
      b = randInt(2, 9);
      visualType = stageIndex >= 2 ? 'array' : 'baskets';
      concept = 'Ko‘paytirish jadvali';
    } else {
      a = randInt(11, diff === 4 ? 45 : 120);
      b = randInt(2, 9);
      visualType = 'column';
      concept = 'Ko‘p xonali sonni ko‘paytirish';
    }

    return {
      type: 'numeric',
      opCategory: 'mul',
      op: '*',
      a,
      b,
      answer: a * b,
      expression: `${a} × ${b} = ?`,
      prompt: visualType === 'baskets'
        ? `${a} ta savatning har birida ${b} tadan olma bor. Jami nechta olma bor?`
        : `${a} va ${b} sonlarining ko‘paytmasini toping:`,
      visualType,
      concept,
      allowInverseCheck: true
    };
  }

  function generateDivTask(diff, stageIndex = 0) {
    const withRemainder = stageIndex >= 4 || (diff >= 3 && Math.random() < 0.35);
    let b = diff <= 2 ? randInt(2, 5) : randInt(2, 9);
    let q = diff <= 2 ? randInt(2, 5) : diff === 3 ? randInt(2, 10) : randInt(10, 45);
    let rem = withRemainder ? randInt(1, b - 1) : 0;
    let a = q * b + rem;

    if (withRemainder) {
      return {
        type: 'division_remainder',
        opCategory: 'div',
        op: '/',
        a,
        b,
        answer: q,
        remainder: rem,
        expression: `${a} ÷ ${b} = ? (qoldiq ?)`,
        prompt: `${a} ta konfetni ${b} ta bolaga teng taqsimlang. Har biriga nechtadan tegadi va nechta ortib qoladi?`,
        visualType: 'sharing',
        concept: 'Qoldiqli bo‘lish',
        allowInverseCheck: false
      };
    }

    return {
      type: 'numeric',
      opCategory: 'div',
      op: '/',
      a,
      b,
      answer: q,
      expression: `${a} ÷ ${b} = ?`,
      prompt: `${a} ta konfetni ${b} ta bolaga teng taqsimlang. Har bir bolaga nechtadan konfet tegadi?`,
      visualType: 'sharing',
      concept: 'Teng taqsimlash va bo‘lish',
      allowInverseCheck: true
    };
  }

  function generatePropertyTask(diff) {
    const kind = randInt(1, 4);
    const max = diff <= 2 ? 9 : 20;

    if (kind === 1) {
      // O'rin almashtirish
      const isMul = Math.random() < 0.5;
      const a = randInt(2, max);
      const b = randInt(2, max);
      const sym = isMul ? '×' : '+';
      return {
        type: 'numeric',
        opCategory: 'props',
        op: isMul ? '*' : '+',
        a,
        b,
        answer: a,
        expression: `${a} ${sym} ${b} = ${b} ${sym} ?`,
        prompt: 'O‘rin almashtirish xossasidan foydalanib, tushib qolgan sonni toping:',
        visualType: 'property_comm',
        propData: { a, b, sym },
        concept: 'O‘rin almashtirish xossasi',
        allowInverseCheck: false
      };
    }

    if (kind === 2) {
      // Guruhlash
      const a = randInt(2, 8);
      const b = randInt(2, 8);
      const c = randInt(2, 8);
      return {
        type: 'numeric',
        opCategory: 'props',
        op: '+',
        a,
        b,
        answer: b,
        expression: `(${a} + ${b}) + ${c} = ${a} + (? + ${c})`,
        prompt: 'Guruhlash xossasiga ko‘ra qavs ichidagi noma’lum sonni toping:',
        visualType: 'property_assoc',
        propData: { a, b, c },
        concept: 'Guruhlash xossasi',
        allowInverseCheck: false
      };
    }

    if (kind === 3) {
      // Taqsimot
      const a = randInt(2, 5);
      const b = randInt(2, 5);
      const c = randInt(2, 5);
      return {
        type: 'numeric',
        opCategory: 'props',
        op: '*',
        a,
        b: b + c,
        answer: c,
        expression: `${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ?`,
        prompt: 'Taqsimot xossasidan foydalanib, bo‘sh katakni to‘ldiring:',
        visualType: 'property_dist',
        propData: { a, b, c },
        concept: 'Taqsimot xossasi',
        allowInverseCheck: false
      };
    }

    // Nol va bir qoidalari (multiple choice)
    const variants = [
      {
        expr: `${randInt(3, 18)} × 0 = ?`,
        ans: '0',
        choices: ['0', '1', 'O‘zi', 'Mumkin emas'],
        prompt: 'Sonni nolga ko‘paytirsak nima hosil bo‘ladi?'
      },
      {
        expr: `8 ÷ 0 = ?`,
        ans: 'Mumkin emas',
        choices: ['0', '8', '1', 'Mumkin emas'],
        prompt: 'Sonni nolga bo‘lish mumkinmi?'
      },
      {
        expr: `14 + 0 = ?`,
        ans: '14',
        choices: ['0', '14', '15', '1'],
        prompt: 'Songa nolni qo‘shsak natija qanday bo‘ladi?'
      },
      {
        expr: `9 ÷ 1 = ?`,
        ans: '9',
        choices: ['1', '0', '9', '10'],
        prompt: 'Sonni birga bo‘lsak nima hosil bo‘ladi?'
      }
    ];
    const v = pick(variants);
    return {
      type: 'choice',
      opCategory: 'props',
      expression: v.expr,
      prompt: v.prompt,
      choices: shuffle(v.choices),
      answer: v.ans,
      visualType: 'property_zero',
      concept: 'Nol va bir bilan amallar'
    };
  }

  function generateInverseTask(diff) {
    const isMul = Math.random() < 0.5;
    if (!isMul) {
      const a = randInt(3, diff <= 2 ? 12 : 45);
      const b = randInt(2, diff <= 2 ? 9 : 35);
      const sum = a + b;
      return {
        type: 'numeric',
        opCategory: 'inv',
        op: '-',
        a: sum,
        b,
        answer: a,
        expression: `${a} + ${b} = ${sum}  ⇒  ${sum} − ${b} = ?`,
        prompt: 'Qo‘shish amalidan foydalanib, teskari ayirish amalini bajaring:',
        visualType: 'inverse',
        invData: { a, b, res: sum, op1: '+', op2: '−' },
        concept: 'Qo‘shish va ayirish bog‘lanishi'
      };
    }
    const a = randInt(2, diff <= 2 ? 6 : 10);
    const b = randInt(2, diff <= 2 ? 6 : 10);
    const prod = a * b;
    return {
      type: 'numeric',
      opCategory: 'inv',
      op: '/',
      a: prod,
      b,
      answer: a,
      expression: `${a} × ${b} = ${prod}  ⇒  ${prod} ÷ ${b} = ?`,
      prompt: 'Ko‘paytirish amalidan foydalanib, teskari bo‘lish amalini bajaring:',
      visualType: 'inverse',
      invData: { a, b, res: prod, op1: '×', op2: '÷' },
      concept: 'Ko‘paytirish va bo‘lish bog‘lanishi'
    };
  }

  function generateWordProblem(diff) {
    const scale = diff <= 2 ? 1 : diff === 3 ? 2 : 5;
    const templates = [
      () => {
        const a = randInt(4, 15) * scale;
        const b = randInt(3, 12) * scale;
        return {
          theme: 'Xarid va pul',
          prompt: `Dilnoza do‘kondan ${a} so‘mlik daftar va ${b} so‘mlik qalam sotib oldi. U jami qancha pul to‘ladi?`,
          op: '+', a, b, answer: a + b, visualType: 'objects'
        };
      },
      () => {
        const a = randInt(12, 25) * scale;
        const b = randInt(3, 10) * scale;
        return {
          theme: 'O‘quv qurollari',
          prompt: `Qutida ${a} ta rangli qalam bor edi. Ali ${b} tasini do‘stiga berdi. Qutida nechta qalam qoldi?`,
          op: '-', a, b, answer: a - b, visualType: 'objects'
        };
      },
      () => {
        const a = randInt(2, 6);
        const b = randInt(3, 8) * (diff >= 3 ? 2 : 1);
        return {
          theme: 'Masofa va yo‘l',
          prompt: `Velosipedchi har soatda ${b} km yo‘l bosadi. U ${a} soatda necha km yo‘l yuradi?`,
          op: '*', a, b, answer: a * b, visualType: 'baskets'
        };
      },
      () => {
        const b = randInt(2, 5);
        const q = randInt(3, 8);
        const a = b * q;
        return {
          theme: 'Guruhlarga teng taqsimlash',
          prompt: `Sinfda ${a} nafar o‘quvchi bor. Ular ${b} ta guruhga teng taqsimlandi. Har bir guruhda nechta o‘quvchi bo‘ladi?`,
          op: '/', a, b, answer: q, visualType: 'sharing'
        };
      },
      () => {
        const a = randInt(15, 35) * scale;
        const b = randInt(10, 25) * scale;
        return {
          theme: 'Vaqt va davomiylik',
          prompt: `Anvar matematikadan uy vazifasini ${a} daqiqada, o‘qishni esa ${b} daqiqada bajardi. Jami necha daqiqa sarfladi?`,
          op: '+', a, b, answer: a + b, visualType: 'numberline'
        };
      },
      () => {
        const a = randInt(3, 6);
        const b = randInt(4, 9);
        return {
          theme: 'Mahsulotlar soni',
          prompt: `Har bir qutida ${b} tadan shokolad bor. ${a} ta qutida jami nechta shokolad bo‘ladi?`,
          op: '*', a, b, answer: a * b, visualType: 'baskets'
        };
      },
      () => {
        const a = randInt(20, 40) * scale;
        const b = randInt(5, 15) * scale;
        return {
          theme: 'Kitoblar va o‘quvchilar',
          prompt: `Kutubxona javonida ${a} ta kitob bor edi. O‘quvchilar ${b} tasini o‘qish uchun olishdi. Nechta kitob qoldi?`,
          op: '-', a, b, answer: a - b, visualType: 'numberline'
        };
      },
      () => {
        const b = randInt(3, 6);
        const q = randInt(4, 9);
        const a = b * q;
        return {
          theme: 'Sport natijalari',
          prompt: `Musobaqada ${a} ta medal ${b} ta jamoaga teng bo‘lib berildi. Har bir jamoa nechtadan medal oldi?`,
          op: '/', a, b, answer: q, visualType: 'sharing'
        };
      }
    ];

    const data = pick(templates)();
    return {
      type: 'word_problem',
      opCategory: 'word',
      op: data.op,
      a: data.a,
      b: data.b,
      answer: data.answer,
      expression: `${data.a} [ ? ] ${data.b} = ?`,
      prompt: data.prompt,
      visualType: data.visualType,
      concept: data.theme
    };
  }

  function generateCompareTask(diff) {
    const b = pick([2, 3, 4]);
    const k = randInt(2, diff <= 2 ? 4 : 8);
    const a = b * k;
    return {
      type: 'compare',
      opCategory: 'mixed',
      a,
      b,
      items: [
        { expr: `${a} + ${b}`, op: '+', answer: a + b },
        { expr: `${a} − ${b}`, op: '-', answer: a - b },
        { expr: `${a} × ${b}`, op: '*', answer: a * b },
        { expr: `${a} ÷ ${b}`, op: '/', answer: a / b }
      ],
      expression: `Sonlar: ${a} va ${b}`,
      prompt: 'Bir xil sonlar bilan 4 ta amalni bajaring va natijalarni taqqoslang:',
      visualType: 'compare',
      concept: 'Amallarni taqqoslash'
    };
  }

  function generateTask(regionOrOp, diff, stageIndex = 0) {
    switch (regionOrOp) {
      case 'add': return generateAddTask(diff, stageIndex);
      case 'sub': return generateSubTask(diff, stageIndex);
      case 'mul': return generateMulTask(diff, stageIndex);
      case 'div': return generateDivTask(diff, stageIndex);
      case 'props': return generatePropertyTask(diff);
      case 'inv': return generateInverseTask(diff);
      case 'word': return generateWordProblem(diff);
      case 'compare': return generateCompareTask(diff);
      case 'mixed':
      default: {
        const pool = ['add', 'sub', 'mul', 'div', 'props', 'inv', 'word'];
        return generateTask(pick(pool), diff, stageIndex);
      }
    }
  }

  function generateSessionTasks(regionOrOp, count, diff, stageIndex = 0) {
    const tasks = [];
    for (let i = 0; i < count; i++) {
      tasks.push(generateTask(regionOrOp, diff, stageIndex));
    }
    return tasks;
  }

  global.QuestionGenerator = {
    generateTask,
    generateSessionTasks
  };
})(window);
