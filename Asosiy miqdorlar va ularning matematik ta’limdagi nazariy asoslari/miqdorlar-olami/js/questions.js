/**
 * questions.js — Har bir modul uchun asosiy topshiriqlar bazasi
 */
window.QuestionBank = (function () {
  const CURATED = {
    mass: [
      {
        id: 'm1', difficulty: 'Oson', topic: 'Massa birliklari', inputType: 'numeric', unit: 'g',
        prompt: '2 kg necha gramm?', answer: 2000,
        hint: '1 kg = 1000 g. Demak, 2 × 1000 ni hisoblang.',
        explanation: '1 kg = 1000 g bo‘lgani uchun 2 kg = 2 × 1000 = 2000 g.'
      },
      {
        id: 'm2', difficulty: 'Oson', topic: 'Massa taqqoslash', inputType: 'choice',
        prompt: '2500 g va 3 kg dan qaysi biri og‘ir?',
        choices: ['2500 g', '3 kg', 'Ikkalasi teng', 'Aniqlab bo‘lmaydi'],
        answer: '3 kg',
        hint: '3 kg ni grammga aylantiring: 3 × 1000 = 3000 g.',
        explanation: '3 kg = 3000 g. 3000 g > 2500 g bo‘lgani uchun 3 kg og‘irroq.'
      },
      {
        id: 'm3', difficulty: 'O‘rta', topic: 'Massa birliklari', inputType: 'choice',
        prompt: '4500 g necha kilogramm va gramm?',
        choices: ['4 kg 500 g', '45 kg 0 g', '4 kg 50 g', '5 kg 400 g'],
        answer: '4 kg 500 g',
        hint: '4500 g = 4000 g + 500 g. 4000 g = 4 kg.',
        explanation: '4500 g = 4000 g + 500 g = 4 kg 500 g.'
      },
      {
        id: 'm4', difficulty: 'O‘rta', topic: 'Tonna va kilogramm', inputType: 'numeric', unit: 'kg',
        prompt: '3 tonna necha kilogramm?', answer: 3000,
        hint: '1 tonna = 1000 kg.',
        explanation: '1 t = 1000 kg, demak 3 t = 3 × 1000 = 3000 kg.'
      },
      {
        id: 'm5', difficulty: 'O‘rta', topic: 'Sentner va kilogramm', inputType: 'numeric', unit: 'kg',
        prompt: '5 sentner necha kilogramm?', answer: 500,
        hint: '1 sentner = 100 kg.',
        explanation: '1 sr = 100 kg, shuning uchun 5 sr = 5 × 100 = 500 kg.'
      },
      {
        id: 'm6', difficulty: 'Oson', topic: 'Tarozi muvozanati', inputType: 'interactive', widget: 'mass',
        targetMass: 1500,
        prompt: '«Tarozi muvozanatini top»: Tarozi o‘ng pallasiga jami 1500 g (1 kg 500 g) bo‘ladigan buyumlarni qo‘ying.',
        answer: 1500,
        hint: 'Masalan, 1 kg qovun (1000 g) va 500 g olma qo‘yib ko‘ring.',
        explanation: '1000 g + 500 g = 1500 g bo‘lganda tarozi muvozanatga keladi!'
      },
      {
        id: 'm7', difficulty: 'Murakkab', topic: 'Tarozi muvozanati', inputType: 'interactive', widget: 'mass',
        targetMass: 2250,
        prompt: '«Tarozi muvozanatini top»: Tarozi o‘ng pallasida jami 2250 g massa hosil qiling.',
        answer: 2250,
        hint: '2 kg (2000 g) va 250 g li buyumlarni birlashtiring.',
        explanation: '2000 g + 250 g = 2250 g.'
      },
      {
        id: 'm8', difficulty: 'Murakkab', topic: 'Hayotiy masala (Massa)', inputType: 'numeric', unit: 'g',
        prompt: 'Savatda 2 kg olma va 750 g nok bor. Jami mevalar massasi necha gramm?', answer: 2750,
        hint: 'Avval 2 kg ni grammga aylantiring: 2000 g, so‘ng 750 g ni qo‘shing.',
        explanation: '2000 g + 750 g = 2750 g.'
      }
    ],

    capacity: [
      {
        id: 'c1', difficulty: 'Oson', topic: 'Sig‘im birliklari', inputType: 'numeric', unit: 'ml',
        prompt: '3 litr necha millilitr?', answer: 3000,
        hint: '1 litr = 1000 ml. 3 × 1000 ni hisoblang.',
        explanation: '1 l = 1000 ml, shuning uchun 3 l = 3000 ml.'
      },
      {
        id: 'c2', difficulty: 'O‘rta', topic: 'Sig‘im birliklari', inputType: 'choice',
        prompt: '2500 ml necha litr va millilitr?',
        choices: ['2 l 500 ml', '25 l', '2 l 50 ml', '1 l 500 ml'],
        answer: '2 l 500 ml',
        hint: '2500 ml = 2000 ml + 500 ml.',
        explanation: '2000 ml = 2 l, qoldiq 500 ml. Javob: 2 l 500 ml.'
      },
      {
        id: 'c3', difficulty: 'Murakkab', topic: 'Sig‘im masalasi', inputType: 'numeric', unit: 'ml',
        prompt: '5 litr suvdan 1500 ml ishlatildi. Qancha millilitr suv qoldi?', answer: 3500,
        hint: '5 litr = 5000 ml. 5000 - 1500 ni hisoblang.',
        explanation: '5000 ml - 1500 ml = 3500 ml.'
      },
      {
        id: 'c4', difficulty: 'O‘rta', topic: 'Sig‘im ko‘paytirish', inputType: 'numeric', unit: 'ml',
        prompt: '4 ta 500 ml idish jami qancha millilitr suv sig‘diradi?', answer: 2000,
        hint: '4 × 500 ml ni hisoblang.',
        explanation: '4 × 500 ml = 2000 ml (ya’ni 2 litr).'
      },
      {
        id: 'c5', difficulty: 'Oson', topic: 'Suv laboratoriyasi', inputType: 'interactive', widget: 'capacity',
        targetMl: 1250,
        prompt: '«Suv laboratoriyasi»: O‘lchov idishiga roppa-rosa 1250 ml suv quying.',
        answer: 1250,
        hint: '1000 ml (1 l) va 250 ml stakanlardan foydalaning.',
        explanation: '1000 ml + 250 ml = 1250 ml.'
      },
      {
        id: 'c6', difficulty: 'Murakkab', topic: 'Suv laboratoriyasi', inputType: 'interactive', widget: 'capacity',
        targetMl: 1750,
        prompt: '«Suv laboratoriyasi»: O‘lchov idishini 1750 ml ga to‘ldiring.',
        answer: 1750,
        hint: '1000 ml + 500 ml + 250 ml quyishingiz mumkin.',
        explanation: '1000 + 500 + 250 = 1750 ml.'
      }
    ],

    length: [
      {
        id: 'l1', difficulty: 'Oson', topic: 'Uzunlik birliklari', inputType: 'numeric', unit: 'cm',
        prompt: '5 metr necha santimetr?', answer: 500,
        hint: '1 m = 100 cm. 5 × 100 ni hisoblang.',
        explanation: '1 m = 100 cm, demak 5 m = 500 cm.'
      },
      {
        id: 'l2', difficulty: 'O‘rta', topic: 'Uzunlik birliklari', inputType: 'choice',
        prompt: '350 cm necha metr va santimetr?',
        choices: ['3 m 50 cm', '35 m', '3 m 5 cm', '30 m 50 cm'],
        answer: '3 m 50 cm',
        hint: '350 cm = 300 cm + 50 cm.',
        explanation: '300 cm = 3 m, demak 350 cm = 3 m 50 cm.'
      },
      {
        id: 'l3', difficulty: 'Oson', topic: 'Kilometr va metr', inputType: 'numeric', unit: 'm',
        prompt: '2 km necha metr?', answer: 2000,
        hint: '1 km = 1000 m.',
        explanation: '2 × 1000 = 2000 m.'
      },
      {
        id: 'l4', difficulty: 'O‘rta', topic: 'Santimetr va millimetr', inputType: 'choice',
        prompt: '45 mm necha santimetr va millimetr?',
        choices: ['4 cm 5 mm', '45 cm', '4 cm 50 mm', '5 cm 4 mm'],
        answer: '4 cm 5 mm',
        hint: '1 cm = 10 mm. 45 = 40 + 5.',
        explanation: '40 mm = 4 cm, qoldiq 5 mm. Javob: 4 cm 5 mm.'
      },
      {
        id: 'l5', difficulty: 'Oson', topic: 'Uzunlik taqqoslash', inputType: 'choice',
        prompt: '3 m 25 cm va 325 cm tengmi?',
        choices: ['Ha, teng', 'Yo‘q, 3 m 25 cm katta', 'Yo‘q, 325 cm katta'],
        answer: 'Ha, teng',
        hint: '3 m = 300 cm. 300 + 25 = 325 cm.',
        explanation: '3 m 25 cm = 300 cm + 25 cm = 325 cm. Ular teng!'
      },
      {
        id: 'l6', difficulty: 'Oson', topic: 'Chizg‘ich bilan o‘lchash', inputType: 'interactive', widget: 'length',
        objectName: 'Qalam', targetCm: 9,
        prompt: '«Predmetni o‘lcha»: Chizg‘ich yordamida qalam uzunligini o‘lchab, santimetrda kiriting.',
        answer: 9,
        hint: 'Qalamning uchi chizg‘ichdagi qaysi songa to‘g‘ri kelayotganiga qarang.',
        explanation: 'Qalam 0 dan 9 cm gacha cho‘zilgan, uzunligi 9 cm.'
      },
      {
        id: 'l7', difficulty: 'O‘rta', topic: 'Chizg‘ich bilan o‘lchash', inputType: 'interactive', widget: 'length',
        objectName: 'Daftar eni', targetCm: 14,
        prompt: '«Predmetni o‘lcha»: Daftarning enini chizg‘ich bilan o‘lchang (cm).',
        answer: 14,
        hint: 'Chizg‘ichdagi bo‘linmalarni 0 dan boshlab sanang.',
        explanation: 'Daftarning eni 14 cm ga teng.'
      }
    ],

    distance: [
      {
        id: 'd1', difficulty: 'Oson', topic: 'Borish-qaytish masofasi', inputType: 'numeric', unit: 'm',
        prompt: 'Uy va maktab orasidagi masofa 800 metr. Borish va qaytish yo‘li bilan jami qancha metr?', answer: 1600,
        hint: '800 m borish + 800 m qaytish.',
        explanation: '800 × 2 = 1600 metr.'
      },
      {
        id: 'd2', difficulty: 'O‘rta', topic: 'Masofalarni qo‘shish', inputType: 'numeric', unit: 'm',
        prompt: 'Sayohatchi 3 km yurdi, keyin yana 2500 metr yo‘l bosdi. Jami masofa necha metr?', answer: 5500,
        hint: '3 km = 3000 m. 3000 + 2500 ni hisoblang.',
        explanation: '3000 m + 2500 m = 5500 m.'
      },
      {
        id: 'd3', difficulty: 'Murakkab', topic: 'Qolgan masofa', inputType: 'numeric', unit: 'm',
        prompt: 'Ikki manzil orasidagi masofa 5 km. Sayohatchi 2 km 300 m yurgan bo‘lsa, qancha metr masofa qoldi?', answer: 2700,
        hint: '5 km = 5000 m, 2 km 300 m = 2300 m. 5000 - 2300 ni toping.',
        explanation: '5000 m - 2300 m = 2700 m (2 km 700 m).'
      },
      {
        id: 'd4', difficulty: 'O‘rta', topic: 'Eng qisqa yo‘l', inputType: 'interactive', widget: 'distance',
        routeOptionA: { label: 'Uy → Bog‘ → Kutubxona', seg1: 600, seg2: 700 },
        routeOptionB: { label: 'Uy → Maktab → Kutubxona', seg1: 450, seg2: 500 },
        prompt: '«Eng qisqa yo‘l»: Xaritada Uydan Kutubxonaga boradigan eng qisqa yo‘lni tanlang va jami masofani toping.',
        answer: 950,
        hint: 'Ikkala yo‘lning uzunligini qo‘shib taqqoslang: 600+700 va 450+500.',
        explanation: 'Uy → Maktab → Kutubxona = 450 + 500 = 950 m (eng qisqa yo‘l).'
      },
      {
        id: 'd5', difficulty: 'Murakkab', topic: 'Eng qisqa yo‘l', inputType: 'interactive', widget: 'distance',
        routeOptionA: { label: 'Uy → Bog‘ → Kutubxona', seg1: 1200, seg2: 900 },
        routeOptionB: { label: 'Uy → Maktab → Kutubxona', seg1: 1500, seg2: 800 },
        prompt: '«Eng qisqa yo‘l»: Xaritadagi eng qisqa yo‘lning uzunligini (metrda) aniqlang.',
        answer: 2100,
        hint: '1200 + 900 = 2100 m; 1500 + 800 = 2300 m.',
        explanation: 'Eng qisqa yo‘l 2100 m.'
      }
    ],

    time: [
      {
        id: 't1', difficulty: 'Oson', topic: 'Soat va minut', inputType: 'numeric', unit: 'minut',
        prompt: '2 soat 30 minut necha minut?', answer: 150,
        hint: '1 soat = 60 minut. 2 × 60 + 30 ni hisoblang.',
        explanation: '120 + 30 = 150 minut.'
      },
      {
        id: 't2', difficulty: 'Oson', topic: 'Sekund va minut', inputType: 'numeric', unit: 'minut',
        prompt: '180 sekund necha minut?', answer: 3,
        hint: '60 sekund = 1 minut. 180 ÷ 60 ni hisoblang.',
        explanation: '180 ÷ 60 = 3 minut.'
      },
      {
        id: 't3', difficulty: 'O‘rta', topic: 'Vaqt oralig‘i', inputType: 'numeric', unit: 'minut',
        prompt: 'Dars 09:00 da boshlandi va 09:45 da tugadi. Dars qancha minut davom etdi?', answer: 45,
        hint: '09:45 dan 09:00 ni ayiring.',
        explanation: '45 - 0 = 45 minut.'
      },
      {
        id: 't4', difficulty: 'Murakkab', topic: 'Vaqt oralig‘i', inputType: 'choice',
        prompt: '14:30 dan 16:15 gacha qancha vaqt o‘tdi?',
        choices: ['1 soat 45 minut', '2 soat 15 minut', '1 soat 15 minut', '2 soat 45 minut'],
        answer: '1 soat 45 minut',
        hint: '14:30 dan 15:30 gacha 1 soat, 15:30 dan 16:15 gacha 45 minut.',
        explanation: '1 soat + 45 minut = 1 soat 45 minut.'
      },
      {
        id: 't5', difficulty: 'O‘rta', topic: 'Sutka va soat', inputType: 'numeric', unit: 'soat',
        prompt: '3 sutka necha soat?', answer: 72,
        hint: '1 sutka = 24 soat. 3 × 24 ni hisoblang.',
        explanation: '3 × 24 = 72 soat.'
      },
      {
        id: 't6', difficulty: 'Murakkab', topic: 'Kabisa yili', inputType: 'choice',
        prompt: 'Kabisa yili necha kundan iborat bo‘ladi?',
        choices: ['365 kun', '366 kun', '360 kun', '364 kun'],
        answer: '366 kun',
        hint: 'Oddiy yilda 365 kun, kabisa yilida fevral 29 kun bo‘ladi.',
        explanation: 'Kabisa yilida 366 kun bo‘ladi.'
      },
      {
        id: 't7', difficulty: 'Oson', topic: 'Soatni to‘g‘rilash', inputType: 'interactive', widget: 'time',
        targetHour: 3, targetMinute: 30,
        prompt: '«Soatni to‘g‘rilang»: Soat millarini 03:30 ga sozlang.',
        answer: '03:30',
        hint: 'Soat milini 3 ga, minut milini 30 ga (6 raqamiga) qo‘ying.',
        explanation: '03:30 — soat 3 dan 30 minut o‘tdi.'
      },
      {
        id: 't8', difficulty: 'O‘rta', topic: 'Soatni to‘g‘rilash', inputType: 'interactive', widget: 'time',
        targetHour: 8, targetMinute: 45,
        prompt: '«Soatni to‘g‘rilang»: Soat millarini 08:45 ga sozlang.',
        answer: '08:45',
        hint: 'Soat milini 8 ga, minut milini 45 ga (9 raqamiga) qo‘ying.',
        explanation: '08:45 — to‘qqizga 15 minut kam.'
      }
    ],

    area: [
      {
        id: 'a1', difficulty: 'Oson', topic: 'To‘g‘ri to‘rtburchak yuzi', inputType: 'numeric', unit: 'cm²',
        prompt: 'Tomonlari 5 cm va 4 cm bo‘lgan to‘g‘ri to‘rtburchak yuzini toping (cm²).', answer: 20,
        hint: 'Yuza = bo‘yi × eni = 5 × 4.',
        explanation: '5 × 4 = 20 cm².'
      },
      {
        id: 'a2', difficulty: 'Oson', topic: 'Kvadrat yuzi', inputType: 'numeric', unit: 'cm²',
        prompt: 'Tomoni 6 cm bo‘lgan kvadrat yuzini hisoblang (cm²).', answer: 36,
        hint: 'Kvadrat yuzi = tomon × tomon = 6 × 6.',
        explanation: '6 × 6 = 36 cm².'
      },
      {
        id: 'a3', difficulty: 'O‘rta', topic: 'Yuza birliklari', inputType: 'numeric', unit: 'cm²',
        prompt: '3 dm² necha cm²?', answer: 300,
        hint: '1 dm² = 100 cm².',
        explanation: '3 × 100 = 300 cm².'
      },
      {
        id: 'a4', difficulty: 'O‘rta', topic: 'Yuza birliklari', inputType: 'numeric', unit: 'dm²',
        prompt: '2500 cm² necha dm²?', answer: 25,
        hint: '100 cm² = 1 dm². 2500 ÷ 100 ni hisoblang.',
        explanation: '2500 ÷ 100 = 25 dm².'
      },
      {
        id: 'a5', difficulty: 'Murakkab', topic: 'Hayotiy masala (Yuza)', inputType: 'numeric', unit: 'm²',
        prompt: 'Bo‘yi 8 m, eni 5 m bo‘lgan xonaning yuzi qancha (m²)?', answer: 40,
        hint: '8 × 5 ni hisoblang.',
        explanation: '8 × 5 = 40 m².'
      },
      {
        id: 'a6', difficulty: 'Oson', topic: 'Maydonni to‘ldirish', inputType: 'interactive', widget: 'area',
        targetCells: 12,
        prompt: '«Maydonni to‘ldir»: Katakli maydonda yuzi 12 cm² ga teng shakl bo‘yang (har bir katak = 1 cm²).',
        answer: 12,
        hint: 'Jami 12 ta katakni bosing va bo‘yang.',
        explanation: '12 ta 1 cm² katak = 12 cm² yuza.'
      },
      {
        id: 'a7', difficulty: 'O‘rta', topic: 'Maydonni to‘ldirish', inputType: 'interactive', widget: 'area',
        targetCells: 15,
        prompt: '«Maydonni to‘ldir»: Yuzi 15 cm² bo‘lgan shakl hosil qiling.',
        answer: 15,
        hint: 'Masalan, 3 qator va 5 ustun (3 × 5 = 15) katakni bo‘yang.',
        explanation: '15 ta katak = 15 cm².'
      }
    ]
  };

  return { CURATED };
})();
