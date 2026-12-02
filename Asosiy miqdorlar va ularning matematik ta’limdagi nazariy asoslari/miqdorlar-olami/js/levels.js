/**
 * levels.js — 8 ta bosqich va 6 ta modulning nazariy ma'lumotlari
 */
window.GameLevels = (function () {
  const MODULES = [
    {
      id: 'mass',
      name: 'Massa oroli',
      shortName: 'Massa',
      subtitle: '«Sehrli tarozi» — Gramm, kilogramm, sentner va tonna',
      icon: 'fa-weight-hanging',
      color: '#4361EE',
      units: [
        { unit: 'Milligramm', symbol: 'mg', relation: '1000 mg = 1 g' },
        { unit: 'Gramm', symbol: 'g', relation: '1000 g = 1 kg' },
        { unit: 'Kilogramm', symbol: 'kg', relation: '100 kg = 1 sentner (sr)' },
        { unit: 'Sentner', symbol: 'sr', relation: '10 sr = 1 tonna (t)' },
        { unit: 'Tonna', symbol: 't', relation: '1000 kg = 1 t' }
      ],
      examples: [
        '1 kg olma = 1000 g olma.',
        '2 kg 500 g = 2500 g.',
        '3 tonna = 3000 kg = 30 sentner.',
        'Tarozi ikki pallasi teng bo‘lsa, massalar bir xil bo‘ladi.'
      ]
    },
    {
      id: 'capacity',
      name: 'Sig‘im ko‘li',
      shortName: 'Sig‘im',
      subtitle: '«Suv laboratoriyasi» — Millilitr va litr',
      icon: 'fa-glass-water',
      color: '#06B6D4',
      units: [
        { unit: 'Millilitr', symbol: 'ml', relation: 'Kichik suyuqlik hajmi (choy qoshiq ≈ 5 ml)' },
        { unit: 'Litr', symbol: 'l', relation: '1 l = 1000 ml' }
      ],
      examples: [
        '1 litr suv = 1000 ml suv.',
        '2 ta 500 ml idish = 1000 ml = 1 litr.',
        '4 ta 250 ml stakan = 1000 ml = 1 litr.',
        '2500 ml = 2 litr 500 ml.'
      ]
    },
    {
      id: 'length',
      name: 'Uzunlik shahri',
      shortName: 'Uzunlik',
      subtitle: '«Sehrli chizg‘ich» — mm, cm, dm, m va km',
      icon: 'fa-ruler',
      color: '#22C55E',
      units: [
        { unit: 'Millimetr', symbol: 'mm', relation: '10 mm = 1 cm' },
        { unit: 'Santimetr', symbol: 'cm', relation: '10 cm = 1 dm' },
        { unit: 'Detsimetr', symbol: 'dm', relation: '10 dm = 1 m (100 cm = 1 m)' },
        { unit: 'Metr', symbol: 'm', relation: '1000 m = 1 km' },
        { unit: 'Kilometr', symbol: 'km', relation: '1 km = 1000 m' }
      ],
      examples: [
        'Chizg‘ich bilan o‘lchashda predmet boshini 0 belgisiga qo‘yamiz.',
        '5 m = 500 cm.',
        '350 cm = 3 m 50 cm.',
        '2 km = 2000 m.'
      ]
    },
    {
      id: 'distance',
      name: 'Masofa yo‘li',
      shortName: 'Masofa',
      subtitle: '«Sayohatchi» — Ikki manzil orasidagi yo‘l uzunligi',
      icon: 'fa-route',
      color: '#D97706',
      units: [
        { unit: 'Metr', symbol: 'm', relation: 'Qisqa masofalar (uy va maktab orasi)' },
        { unit: 'Kilometr', symbol: 'km', relation: '1 km = 1000 m (shaharlar va uzun yo‘llar)' }
      ],
      examples: [
        'Borish va qaytish yo‘li: masofani 2 ga ko‘paytiramiz.',
        '3 km + 2500 m = 3000 m + 2500 m = 5500 m = 5 km 500 m.',
        'Eng qisqa yo‘lni topish uchun barcha yo‘l variantlarini qo‘shib taqqoslaymiz.'
      ]
    },
    {
      id: 'time',
      name: 'Vaqt minorasi',
      shortName: 'Vaqt',
      subtitle: '«Vaqt minorasi» — Sekund, minut, soat, sutka, hafta, oy, yil',
      icon: 'fa-clock',
      color: '#8B5CF6',
      units: [
        { unit: 'Sekund', symbol: 's', relation: '60 sekund = 1 minut' },
        { unit: 'Minut', symbol: 'min', relation: '60 minut = 1 soat' },
        { unit: 'Soat', symbol: 'soat', relation: '24 soat = 1 sutka' },
        { unit: 'Sutka', symbol: 'sutka', relation: '7 sutka = 1 hafta' },
        { unit: 'Yil', symbol: 'yil', relation: '12 oy = 1 yil (365 yoki kabisa yilida 366 kun)' }
      ],
      examples: [
        '2 soat 30 minut = 120 + 30 = 150 minut.',
        '180 sekund = 3 minut.',
        '14:30 dan 16:15 gacha = 1 soat 45 minut (105 minut).',
        'Kabisa yili (masalan, 2024) 4 ga bo‘linadi va 366 kundan iborat.'
      ]
    },
    {
      id: 'area',
      name: 'Yuza bog‘i',
      shortName: 'Yuza',
      subtitle: '«Geometrik bog‘» — cm², dm², m² va km²',
      icon: 'fa-shapes',
      color: '#EC4899',
      units: [
        { unit: 'Kvadrat santimetr', symbol: 'cm²', relation: 'Tomoni 1 cm bo‘lgan kvadrat yuzi' },
        { unit: 'Kvadrat detsimetr', symbol: 'dm²', relation: '1 dm² = 100 cm²' },
        { unit: 'Kvadrat metr', symbol: 'm²', relation: '1 m² = 100 dm² = 10 000 cm²' },
        { unit: 'Kvadrat kilometr', symbol: 'km²', relation: '1 km² = 1 000 000 m²' }
      ],
      examples: [
        'To‘g‘ri to‘rtburchak yuzi: S = bo‘yi × eni.',
        'Tomonlari 5 cm va 4 cm: S = 5 × 4 = 20 cm².',
        'Tomoni 6 cm bo‘lgan kvadrat: S = 6 × 6 = 36 cm².',
        '3 dm² = 300 cm², 2500 cm² = 25 dm².'
      ]
    }
  ];

  const STAGES = [
    { id: 1, moduleId: 'mass', title: '1-bosqich: Massa oroli', desc: 'Tarozi va massa birliklari', totalTasks: 20, color: '#4361EE', icon: 'fa-weight-hanging' },
    { id: 2, moduleId: 'capacity', title: '2-bosqich: Sig‘im ko‘li', desc: 'Suv laboratoriyasi, litr va millilitr', totalTasks: 20, color: '#06B6D4', icon: 'fa-glass-water' },
    { id: 3, moduleId: 'length', title: '3-bosqich: Uzunlik shahri', desc: 'Sehrli chizg‘ich va uzunlik birliklari', totalTasks: 20, color: '#22C55E', icon: 'fa-ruler' },
    { id: 4, moduleId: 'distance', title: '4-bosqich: Masofa yo‘li', desc: 'Xarita, yo‘nalish va masofa hisoblash', totalTasks: 20, color: '#D97706', icon: 'fa-route' },
    { id: 5, moduleId: 'time', title: '5-bosqich: Vaqt minorasi', desc: 'Soat, vaqt oralig‘i va kalendar', totalTasks: 20, color: '#8B5CF6', icon: 'fa-clock' },
    { id: 6, moduleId: 'area', title: '6-bosqich: Yuza bog‘i', desc: 'Kataklar va geometrik shakl yuzi', totalTasks: 20, color: '#EC4899', icon: 'fa-shapes' },
    { id: 7, moduleId: 'mixed', title: '7-bosqich: Aralash amaliy mashqlar', desc: 'Barcha 6 miqdor bo‘yicha amaliy masalalar', totalTasks: 30, color: '#4361EE', icon: 'fa-puzzle-piece' },
    { id: 8, moduleId: 'final', title: '8-bosqich: Yakuniy sinov', desc: 'Katta matematik chempionat', totalTasks: 30, color: '#EF4444', icon: 'fa-trophy' }
  ];

  function getModule(id) {
    return MODULES.find(m => m.id === id);
  }

  function getStage(id) {
    return STAGES.find(s => s.id === Number(id));
  }

  return { MODULES, STAGES, getModule, getStage };
})();
