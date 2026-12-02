import { randInt, shuffle } from './utils/random.js';

/**
 * Dynamic Problem Generator (TZ Section 14)
 * Generates fresh, mathematically valid variants per grade with non-negative results.
 */
export function generateDynamicProblem(grade = 2) {
  const items = [
    { name: 'olma', unit: 'ta', ill: 'apple' },
    { name: 'qalam', unit: 'ta', ill: 'pencil' },
    { name: 'daftar', unit: 'ta', ill: 'book' },
    { name: 'konfet', unit: 'ta', ill: 'candy' },
    { name: 'kitob', unit: 'ta', ill: 'book' }
  ];
  const item = items[randInt(0, items.length - 1)];
  const names = ['Ali', 'Aziza', 'Sardor', 'Madina', 'Jasur'];
  const person = names[randInt(0, names.length - 1)];

  if (grade === 1) {
    const a = randInt(4, 12);
    const b = randInt(2, 8);
    const total = a + b;
    return {
      id: `GEN-${Date.now()}-${randInt(10, 99)}`,
      grade: 1,
      topic: 'unknown_addend',
      difficulty: 'easy',
      text: `Savatchada bir nechta ${item.name} bor edi. Yana ${b} ${item.unit} ${item.name} solindi. Jami ${total} ${item.unit} bo‘ldi. Dastlab nechta ${item.name} bor edi?`,
      knownValues: [`Solindi: ${b} ${item.unit}`, `Jami: ${total} ${item.unit}`],
      unknown: `Dastlabki ${item.name} soni`,
      ask: `Dastlab nechta ${item.name} bor edi?`,
      expectedTable: {
        template: 'two_col_basic',
        rows: [['Dastlab', `? ${item.unit}`], ['Solindi', `${b} ${item.unit}`], ['Jami', `${total} ${item.unit}`]]
      },
      equation: `x + ${b} = ${total}`,
      answer: a,
      unit: item.unit,
      explanation: `x + ${b} = ${total}, demak x = ${total} - ${b} = ${a} ${item.unit}.`,
      hints: [
        `Masalada oxirgi jami son (${total}) va qo‘shilgan son (${b}) ma’lum.`,
        `Noma’lum dastlabki sonni x deb belgilang: x + ${b} = ${total}.`,
        `${total} - ${b} = ${a}`
      ],
      distractors: ['Savatcha: yog‘och', 'Kun: dushanba'],
      illustration: item.ill,
      wrongOptions: shuffle([a + 2, Math.max(1, a - 1), total + b])
    };
  }

  if (grade === 2) {
    const taken = randInt(5, 16);
    const left = randInt(8, 22);
    const initial = taken + left;
    return {
      id: `GEN-${Date.now()}-${randInt(10, 99)}`,
      grade: 2,
      topic: 'unknown_minuend',
      difficulty: 'medium',
      text: `${person}da bir nechta ${item.name} bor edi. U ${taken} ${item.unit}sini do‘stiga bergach, ${left} ${item.unit} qoldi. Dastlab ${person}da nechta ${item.name} bo‘lgan?`,
      knownValues: [`Berildi: ${taken} ${item.unit}`, `Qoldi: ${left} ${item.unit}`],
      unknown: `Dastlabki ${item.name} soni`,
      ask: `Dastlab nechta ${item.name} bo‘lgan?`,
      expectedTable: {
        template: 'three_col_compare',
        rows: [['Dastlab', `? ${item.unit}`], ['Berildi', `${taken} ${item.unit}`], ['Qoldi', `${left} ${item.unit}`]]
      },
      equation: `x - ${taken} = ${left}`,
      answer: initial,
      unit: item.unit,
      explanation: `x - ${taken} = ${left} => x = ${left} + ${taken} = ${initial} ${item.unit}.`,
      hints: [
        `Dastlabki son berilgan va qolganlar yig‘indisiga teng.`,
        `x - ${taken} = ${left} tenglamasini tuzing.`,
        `${left} + ${taken} = ${initial}`
      ],
      distractors: ['Rang: yashil', 'Sinf: 2-A'],
      illustration: item.ill,
      wrongOptions: shuffle([Math.max(1, left - taken), initial + 3, initial - 2])
    };
  }

  if (grade === 3) {
    const perBox = randInt(4, 9);
    const boxes = randInt(3, 8);
    const total = perBox * boxes;
    return {
      id: `GEN-${Date.now()}-${randInt(10, 99)}`,
      grade: 3,
      topic: 'mul_div',
      difficulty: 'medium',
      text: `Har bir qutida ${perBox} tadan ${item.name} bor. Bir nechta qutida jami ${total} ${item.unit} ${item.name} mavjud. Nechta quti bor?`,
      knownValues: [`1 qutida: ${perBox} ${item.unit}`, `Jami: ${total} ${item.unit}`],
      unknown: 'Qutilar soni',
      ask: 'Nechta quti bor?',
      expectedTable: {
        template: 'mul_div_table',
        rows: [['1 qutida', `${perBox} ${item.unit}`], ['Qutilar soni', '? ta'], ['Jami', `${total} ${item.unit}`]]
      },
      equation: `${perBox} × x = ${total}`,
      answer: boxes,
      unit: 'ta',
      explanation: `${perBox} × x = ${total} => x = ${total} ÷ ${perBox} = ${boxes} ta.`,
      hints: [
        'Noma’lum ko‘paytuvchini topish uchun bo‘lish amalidan foydalaning.',
        `${perBox} × x = ${total}`,
        `${total} ÷ ${perBox} = ${boxes}`
      ],
      distractors: ['Quti: katta', 'Og‘irligi: 2 kg'],
      illustration: item.ill,
      wrongOptions: shuffle([boxes + 1, Math.max(1, boxes - 1), perBox + boxes])
    };
  }

  // Grade 4: Motion
  const speed = randInt(4, 8) * 10;
  const time = randInt(2, 6);
  const dist = speed * time;
  return {
    id: `GEN-${Date.now()}-${randInt(10, 99)}`,
    grade: 4,
    topic: 'motion',
    difficulty: 'medium',
    text: `Avtomobil ${speed} km/soat tezlik bilan ${time} soat yo‘l yurdi. Avtomobil qancha masofa bosgan?`,
    knownValues: [`Tezlik: ${speed} km/soat`, `Vaqt: ${time} soat`],
    unknown: 'Masofa (km)',
    ask: 'Qancha masofa bosgan?',
    expectedTable: {
      template: 'speed_time_dist',
      rows: [['Vaqt', `${time} soat`], ['Tezlik', `${speed} km/soat`], ['Masofa', '? km']]
    },
    equation: `${speed} × ${time} = x`,
    answer: dist,
    unit: 'km',
    explanation: `Masofa = Tezlik × Vaqt = ${speed} × ${time} = ${dist} km.`,
    hints: [
      'Tezlik va vaqt berilgan, masofani topish kerak.',
      'Masofa = Tezlik × Vaqt.',
      `${speed} × ${time} = ${dist}`
    ],
    distractors: ['Yo‘l: ravon', 'Yonilg‘i: benzin'],
    illustration: 'car',
    wrongOptions: shuffle([dist + 20, Math.max(10, dist - 20), speed + time])
  };
}
