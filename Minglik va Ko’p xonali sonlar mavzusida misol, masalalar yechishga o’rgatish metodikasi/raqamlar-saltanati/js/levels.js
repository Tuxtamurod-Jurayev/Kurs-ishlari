/**
 * levels.js — 4 ta matematik hudud va 7 ta daraja ma’lumotlarini yuklash va boshqarish.
 * Offline/file:// rejimda ham ishlashi uchun ichki zaxira ma’lumotlar bilan ta’minlangan.
 */
(function (RS) {
  'use strict';

  let cachedData = null;
  let cachedLessons = null;

  const FALLBACK_LEVELS = {
    regions: [
      { id: 1, title: 'Minglik qishlog‘i', subtitle: '100 dan 1 000 gacha sonlar', description: 'Uch xonali sonlarni o‘qish, yozish va xona birliklariga ajratish.', icon: 'fa-solid fa-house-chimney', levels: [1, 2] },
      { id: 2, title: 'Katta sonlar shahri', subtitle: 'Ming, o‘n ming, yuz ming va millionlar', description: '4–9 xonali sonlarning xona birliklari va taqqoslash.', icon: 'fa-solid fa-city', levels: [3, 4] },
      { id: 3, title: 'Amallar ko‘prigi', subtitle: 'Qo‘shish, ayirish, ko‘paytirish, bo‘lish', description: 'Ustun shaklida hisoblash va ko‘prik qurish.', icon: 'fa-solid fa-bridge', levels: [5] },
      { id: 4, title: 'Bilimlar qal’asi', subtitle: 'Matnli masalalar va yakuniy sinov', description: 'Hayotiy masalalar va yakuniy matematik sinov.', icon: 'fa-solid fa-chess-rook', levels: [6, 7] }
    ],
    levels: [
      { id: 1, regionId: 1, title: 'Minglik bilan tanishuv', description: '100–1000 oralig‘idagi sonlar.', questionCount: 20, minPassPercent: 70, modes: ['maze', 'place_value', 'compare'] },
      { id: 2, regionId: 1, title: 'Xona birliklari', description: 'Yuzlik, o‘nlik va birliklarga ajratish.', questionCount: 20, minPassPercent: 70, modes: ['place_value', 'maze'] },
      { id: 3, regionId: 2, title: 'Katta sonlar', description: '4–7 xonali sonlarni o‘qish va yozish.', questionCount: 20, minPassPercent: 70, modes: ['place_value', 'maze', 'build_max'] },
      { id: 4, regionId: 2, title: 'Sonlarni taqqoslash', description: 'O‘sish va kamayish tartibi.', questionCount: 20, minPassPercent: 70, modes: ['compare', 'order', 'build_max'] },
      { id: 5, regionId: 3, title: 'Arifmetik amallar', description: 'Qo‘shish, ayirish, ko‘paytirish va bo‘lish.', questionCount: 30, minPassPercent: 70, modes: ['bridge'] },
      { id: 6, regionId: 4, title: 'Matnli masalalar', description: 'Sodda va murakkab masalalar.', questionCount: 20, minPassPercent: 70, modes: ['treasure'] },
      { id: 7, regionId: 4, title: 'Bilimlar sinovi', description: 'Aralash savollar va yakuniy test.', questionCount: 30, minPassPercent: 70, modes: ['place_value', 'compare', 'order', 'bridge', 'maze', 'treasure', 'build_max'] }
    ]
  };

  async function loadLevelsData() {
    if (cachedData) return cachedData;
    try {
      const res = await fetch('data/levels.json');
      if (!res.ok) throw new Error('HTTP error');
      cachedData = await res.json();
    } catch (_) {
      cachedData = FALLBACK_LEVELS;
    }
    return cachedData;
  }

  async function loadLessonsData() {
    if (cachedLessons) return cachedLessons;
    try {
      const res = await fetch('data/lessons.json');
      if (!res.ok) throw new Error('HTTP error');
      cachedLessons = await res.json();
    } catch (_) {
      cachedLessons = [
        {
          id: 'lesson-1',
          regionId: 1,
          title: 'Minglik va uch xonali sonlar',
          summary: '100 dan 1 000 gacha sonlarning tuzilishi.',
          steps: [
            '10 ta birlik = 1 ta o‘nlik (10). 10 ta o‘nlik = 1 ta yuzlik (100).',
            '573 soni: 5 ta yuzlik (500) + 7 ta o‘nlik (70) + 3 ta birlik (3).'
          ],
          example: { expression: '573 = 500 + 70 + 3', note: 'Nol qatnashgan xona o‘qilmaydi, lekin yoziladi (masalan, 405).' }
        }
      ];
    }
    return cachedLessons;
  }

  RS.Levels = { loadLevelsData, loadLessonsData };
})(window.RS = window.RS || {});
