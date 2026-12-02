/**
 * questions.js — Matnli masalalar bazasini yuklash va daraja uchun topshiriqlar to‘plamini tayyorlash.
 */
(function (RS) {
  'use strict';

  let cachedPool = null;

  const FALLBACK_WORD_PROBLEMS = [
    {
      id: 'wp-1',
      difficulty: 1,
      text: 'Kutubxonada 2 450 ta kitob bor edi. Yana 1 375 ta kitob olib kelindi. Keyin 860 ta kitob o‘quvchilarga tarqatildi. Kutubxonada nechta kitob qoldi?',
      ops: ['+', '-'],
      numbers: [2450, 1375, 860],
      answer: 2965,
      unit: 'ta kitob',
      explanation: '2 450 + 1 375 = 3 825; 3 825 − 860 = 2 965.'
    },
    {
      id: 'wp-2',
      difficulty: 1,
      text: 'Do‘konga 840 kg un olib kelindi. Birinchi kuni 275 kg, ikkinchi kuni 315 kg un sotildi. Do‘konda necha kg un qoldi?',
      ops: ['-', '-'],
      numbers: [840, 275, 315],
      answer: 250,
      unit: 'kg un',
      explanation: '840 − 275 − 315 = 250.'
    },
    {
      id: 'wp-3',
      difficulty: 2,
      text: 'Bir qutida 240 ta qalam bor. Maktabga shunday 4 ta quti olib kelindi va 160 ta qalam o‘quvchilarga berildi. Nechta qalam qoldi?',
      ops: ['*', '-'],
      numbers: [240, 4, 160],
      answer: 800,
      unit: 'ta qalam',
      explanation: '240 × 4 = 960; 960 − 160 = 800.'
    }
  ];

  async function loadWordProblems() {
    if (cachedPool) return cachedPool;
    try {
      const res = await fetch('data/questions.json');
      if (!res.ok) throw new Error('HTTP error');
      const data = await res.json();
      cachedPool = Array.isArray(data.wordProblems) ? data.wordProblems : FALLBACK_WORD_PROBLEMS;
    } catch (_) {
      cachedPool = FALLBACK_WORD_PROBLEMS;
    }
    return cachedPool;
  }

  async function buildLevelTasks(levelConfig) {
    const wpPool = await loadWordProblems();
    return RS.Generator.generateForLevel(levelConfig, wpPool);
  }

  RS.Questions = { loadWordProblems, buildLevelTasks };
})(window.RS = window.RS || {});
