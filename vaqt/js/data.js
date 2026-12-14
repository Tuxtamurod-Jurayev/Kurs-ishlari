/**
 * Kontent va savollar bazasi (TZ 6-bo‘limdagi JSON tuzilmasiga muvofiq)
 * Barcha 4 modul + Yakuniy "Katta Musobaqa" + Nishonlar + Avatarlar
 */
window.GAME_DATA = {
  avatars: [
    { id: 'astro', emoji: '🧑‍🚀', name: 'Kosmonavt' },
    { id: 'boy', emoji: '👦', name: 'Bilimdon' },
    { id: 'girl', emoji: '👧', name: 'Zukko Qiz' },
    { id: 'robot', emoji: '🤖', name: 'Robotcha' },
    { id: 'lion', emoji: '🦁', name: 'Shercha' },
    { id: 'owl', emoji: '🦉', name: 'Donishmand' }
  ],

  badges: [
    { id: 'time_keeper', emoji: '⏰', name: 'Vaqt Bilimdoni', desc: '1-modul: "Vaqt Qo‘riqchisi"ni yakunla' },
    { id: 'measure_master', emoji: '📏', name: 'O‘lchov Ustasi', desc: '2-modul: "O‘lchov Ustasi"ni yakunla' },
    { id: 'speed_champ', emoji: '🏎️', name: 'Tezlik Chempioni', desc: '3-modul: "Tezlik Poygasi"ni yakunla' },
    { id: 'great_traveler', emoji: '🗺️', name: 'Buyuk Sayohatchi', desc: '4-modul: "Katta Sayohat"ni yakunla' },
    { id: 'grand_winner', emoji: '🏆', name: 'Katta Musobaqa G‘olibi', desc: 'Yakuniy "Katta Musobaqa"da g‘olib bo‘l' },
    { id: 'star_collector', emoji: '🌟', name: 'Yulduzlar Yig‘uvchi', desc: 'Kamida 20 ta yulduzcha to‘pla' }
  ],

  /* ========================================================================
     1-MODUL: "Vaqt Qo‘riqchisi"
     ======================================================================== */
  mod1: {
    clockTasks: [
      {
        id: 'task_101',
        module: 'time_clock',
        grade: 2,
        difficulty: 'easy',
        event: 'Ertalabki badantarbiya',
        emoji: '🤸',
        targetHour: 7,
        targetMinute: 0,
        displayTime: '07:00',
        question_text: 'Ertalabki badantarbiya soat 07:00 da boshlanadi. Analog soat strelkalarini 07:00 ga qo‘y!',
        hint: 'Kichik strelka (soat) 7 ga, katta strelka (minut) esa 12 ga qarab turishi kerak.'
      },
      {
        id: 'task_102',
        module: 'time_clock',
        grade: 2,
        difficulty: 'medium',
        event: 'Dars boshlandi',
        emoji: '🏫',
        targetHour: 8,
        targetMinute: 30,
        displayTime: '08:30',
        question_text: 'Maktabda birinchi dars 08:30 da boshlanadi. Soatni 08:30 ga to‘g‘rila!',
        hint: '30 minut — bu yarim soat! Katta strelka 6 ga, kichik strelka esa 8 va 9 orasiga qaraydi.'
      },
      {
        id: 'task_103',
        module: 'time_clock',
        grade: 3,
        difficulty: 'medium',
        event: 'Katta tanaffus',
        emoji: '🍎',
        targetHour: 10,
        targetMinute: 15,
        displayTime: '10:15',
        question_text: 'Katta tanaffus 10:15 da bo‘ladi. Soat strelkalarini 10:15 ga qo‘y!',
        hint: 'Har bir katta raqam 5 minutni bildiradi. 15 minut uchun katta strelka 3 ga qaraydi.'
      },
      {
        id: 'task_104',
        module: 'time_clock',
        grade: 3,
        difficulty: 'hard',
        event: 'To‘garak mashg‘uloti',
        emoji: '🎨',
        targetHour: 3,
        targetMinute: 45,
        displayTime: '03:45',
        question_text: 'Rasm to‘garagi kunduzgi soat 3:45 (15:45) da boshlanadi. Soatni 03:45 ga to‘g‘rila!',
        hint: '45 minut uchun katta strelka 9 ga, soat strelkasi esa 3 dan o‘tib 4 ga yaqinlashgan bo‘ladi.'
      }
    ],

    scaleTasks: [
      {
        id: 'task_111',
        leftLabel: '1 soat',
        correct: '60 minut',
        options: ['60 minut', '30 minut', '100 minut', '24 minut'],
        question_text: 'Vaqt tarozisini tenglashtir: 1 soat nechta minutga teng?',
        hint: 'Esingda tut: 1 soatda roppa-rosa 60 minut bor!'
      },
      {
        id: 'task_112',
        leftLabel: '2 sutka',
        correct: '48 soat',
        options: ['24 soat', '48 soat', '36 soat', '60 soat'],
        question_text: 'Tarozi pallalarini tenglashtir: 2 sutka necha soatga teng?',
        hint: '1 sutkada 24 soat bor. Demak, 2 sutka = 24 + 24 = 48 soat.'
      },
      {
        id: 'task_113',
        leftLabel: '1 yil',
        correct: '12 oy',
        options: ['10 oy', '7 oy', '12 oy', '24 oy'],
        question_text: '1 yil nechta oydan iborat? To‘g‘ri kartochkani taroziga qo‘y!',
        hint: 'Yanvardan dekabrgacha sanab ko‘r — jami 12 ta oy bor!'
      },
      {
        id: 'task_114',
        leftLabel: '3 minut',
        correct: '180 sekund',
        options: ['120 sekund', '180 sekund', '300 sekund', '90 sekund'],
        question_text: '3 minut necha sekundga teng bo‘ladi?',
        hint: '1 minut = 60 sekund. 3 minutni topish uchun 60 × 3 ni hisobla!'
      }
    ],

    sortTasks: [
      {
        id: 'task_121',
        question_text: 'Quyidagi kundalik ishlarni eng QISQA vaqtdan eng UZUN vaqtgacha tartib bilan joylashtir!',
        hint: 'Minutlarni taqqosla: 3 minut eng kichigi, keyin 10, keyin 20, eng oxirida 45 minut turadi.',
        items: [
          { id: 'd1', emoji: '🪥', label: 'Tish yuvish', durationText: '3 minut', minutes: 3 },
          { id: 'd2', emoji: '🔔', label: 'Tanaffus', durationText: '10 minut', minutes: 10 },
          { id: 'd3', emoji: '🎬', label: 'Multfilm ko‘rish', durationText: '20 minut', minutes: 20 },
          { id: 'd4', emoji: '📚', label: 'Maktab darsi', durationText: '45 minut', minutes: 45 }
        ]
      },
      {
        id: 'task_122',
        question_text: 'Vaqt birliklarini eng KICHIGIDAN eng KATTASIGACHA o‘sish tartibida joylashtir!',
        hint: 'Sekund eng qisqa, so‘ngra minut, keyin soat va eng uzuni sutka!',
        items: [
          { id: 'u1', emoji: '⚡', label: '40 sekund', durationText: '40 sekund', minutes: 0.67 },
          { id: 'u2', emoji: '⏱️', label: '5 minut', durationText: '5 minut', minutes: 5 },
          { id: 'u3', emoji: '🕒', label: '1 soat', durationText: '1 soat (60 min)', minutes: 60 },
          { id: 'u4', emoji: '🌍', label: '1 sutka', durationText: '1 sutka (24 soat)', minutes: 1440 }
        ]
      }
    ]
  },

  /* ========================================================================
     2-MODUL: "O‘lchov Ustasi"
     ======================================================================== */
  mod2: {
    rulerTasks: [
      {
        id: 'task_201',
        objectName: 'Rangli qalam',
        emoji: '✏️',
        color: 'linear-gradient(90deg, #f97316, #fb923c)',
        correctTool: 'ruler',
        unit: 'sm',
        maxScale: 20,
        targetValue: 14,
        question_text: 'Rangli qalamni o‘lchash uchun mos asbobni tanla va uning uzunligini top!',
        hint: 'Qalam kichik buyum — uni chizg‘ich bilan o‘lchaymiz. Qalamning uchi chizg‘ichda 14 sm raqamiga to‘g‘ri kelgan.'
      },
      {
        id: 'task_202',
        objectName: 'O‘quvchi partasi',
        emoji: '🪑',
        color: 'linear-gradient(90deg, #16a34a, #4ade80)',
        correctTool: 'tape',
        unit: 'dm',
        maxScale: 15,
        targetValue: 12,
        question_text: 'Maktab partasining uzunligini o‘lchash uchun qaysi asbob qulay? Tanla va uzunligini aniqlab qo‘y!',
        hint: 'Parta chizg‘ichdan katta, shuning uchun metr lenta (ruletka) tanlaymiz. Uzunligi 12 dm.'
      },
      {
        id: 'task_203',
        objectName: 'Xona eshigi balandligi',
        emoji: '🚪',
        color: 'linear-gradient(90deg, #8b5cf6, #a78bfa)',
        correctTool: 'tape',
        unit: 'm',
        maxScale: 5,
        targetValue: 2,
        question_text: 'Sinf xonasi eshigining balandligini qaysi asbob bilan o‘lchaymiz? Uzunligini belgilang!',
        hint: 'Xona eshigi metr lenta bilan o‘lchanadi va uning balandligi 2 m ga teng.'
      }
    ],

    estimateTasks: [
      {
        id: 'task_211',
        emoji: '🐜',
        name: 'Chumolining uzunligi',
        correct: 'mm',
        question_text: 'Chumoli juda kichkina! Uning uzunligini qaysi birlikda o‘lchash eng to‘g‘ri?',
        hint: 'Eng kichik narsalar (chumoli, tirnoq qalinligi) millimetr (mm) da o‘lchanadi.'
      },
      {
        id: 'task_212',
        emoji: '📖',
        name: 'Matematika darsligi',
        correct: 'sm',
        question_text: 'Kitobning bo‘yi va enini odatda qaysi birlikda o‘lchaymiz?',
        hint: 'Kitob va daftarlarni chizg‘ichda santimetr (sm) bilan o‘lchaymiz.'
      },
      {
        id: 'task_213',
        emoji: '🌳',
        name: 'Baland chinor daraxti',
        correct: 'm',
        question_text: 'Baland daraxt yoki uyning bo‘yini qaysi birlikda o‘lchash qulay?',
        hint: 'Daraxt, bino va xona uzunligi metr (m) da o‘lchanadi.'
      },
      {
        id: 'task_214',
        emoji: '🛣️',
        name: 'Toshkentdan Samarqandgacha yo‘l',
        correct: 'km',
        question_text: 'Shaharlararo uzun masofani qaysi o‘lchov birligida ifodalaymiz?',
        hint: 'Katta masofalar (shaharlararo yo‘l) kilometr (km) da o‘lchanadi. 1 km = 1000 m.'
      }
    ],

    bridgeTasks: [
      {
        id: 'task_221',
        gapLabel: '5 m 40 sm',
        correct: '540 sm',
        options: ['540 sm', '54 sm', '5040 sm', '450 sm'],
        question_text: 'Ko‘prik uzilgan! 5 m 40 sm ga teng taxtachani tanlab ko‘prikni ula!',
        hint: '1 m = 100 sm. Demak, 5 m = 500 sm. 500 sm + 40 sm = 540 sm.'
      },
      {
        id: 'task_222',
        gapLabel: '3 km',
        correct: '3000 m',
        options: ['300 m', '3000 m', '30 m', '30000 m'],
        question_text: 'Qahramon o‘tishi uchun 3 km ga teng ko‘prik bo‘lagini joylashtir!',
        hint: '1 km = 1000 m. Shunda 3 km = 3 × 1000 = 3000 m.'
      },
      {
        id: 'task_223',
        gapLabel: '2 dm 5 sm',
        correct: '25 sm',
        options: ['205 sm', '25 sm', '7 sm', '250 sm'],
        question_text: '2 dm 5 sm nechta santimetrga teng? To‘g‘ri taxtachani qo‘y!',
        hint: '1 dm = 10 sm. Demak, 2 dm = 20 sm, yana 5 sm qo‘shsak 25 sm bo‘ladi.'
      },
      {
        id: 'task_224',
        gapLabel: '1 km 200 m',
        correct: '1200 m',
        options: ['1020 m', '120 m', '1200 m', '12000 m'],
        question_text: 'Oxirgi ko‘prik! 1 km 200 m necha metrga teng?',
        hint: '1 km = 1000 m. 1000 m + 200 m = 1200 m.'
      }
    ]
  },

  /* ========================================================================
     3-MODUL: "Tezlik Poygasi"
     ======================================================================== */
  mod3: {
    raceTasks: [
      {
        id: 'task_301',
        question_text: 'Poygani boshla! Piyoda, velosipedchi va avtomobil 1 soatda qancha yo‘l bosishini kuzat va savolga javob ber:',
        followUpQuestion: '1 soat ichida avtomobil piyodadan qancha ko‘p masofa bosib o‘tdi?',
        racers: [
          { name: 'Piyoda', emoji: '🚶', speed: 5, unit: 'km/soat', maxPercent: 12 },
          { name: 'Velosipedchi', emoji: '🚴', speed: 15, unit: 'km/soat', maxPercent: 32 },
          { name: 'Avtomobil', emoji: '🚗', speed: 60, unit: 'km/soat', maxPercent: 86 }
        ],
        options: ['55 km ko‘p', '45 km ko‘p', '65 km ko‘p', '12 km ko‘p'],
        correct_answer: '55 km ko‘p',
        hint: 'Avtomobil 1 soatda 60 km, piyoda esa 5 km yurdi. Farqni topish uchun ayiramiz: 60 − 5 = 55 km!'
      },
      {
        id: 'task_302',
        question_text: 'Hayvonlar poygasini kuzat! 1 sekundda toshbaqa, quyon va gepard qancha yugurishini ko‘r:',
        followUpQuestion: 'Gepard quyondan necha marta tezroq yuguradi?',
        racers: [
          { name: 'Toshbaqa', emoji: '🐢', speed: 1, unit: 'm/s', maxPercent: 10 },
          { name: 'Quyon', emoji: '🐇', speed: 10, unit: 'm/s', maxPercent: 36 },
          { name: 'Gepard', emoji: '🐆', speed: 30, unit: 'm/s', maxPercent: 86 }
        ],
        options: ['3 marta tezroq', '2 marta tezroq', '20 marta tezroq', '5 marta tezroq'],
        correct_answer: '3 marta tezroq',
        hint: 'Gepardning tezligi 30 m/s, quyonniki 10 m/s. Necha marta tezligini topish uchun bo‘lamiz: 30 : 10 = 3!'
      }
    ],

    speedoTasks: [
      {
        id: 'task_311',
        mode: 'dial',
        vehicleName: 'Shahar avtobusi',
        emoji: '🚌',
        targetSpeed: 40,
        maxSpeed: 120,
        step: 5,
        question_text: 'Spidometrni boshqar! Shahar avtobusining tezligini roppa-rosa 40 km/soat ga keltir!',
        hint: 'Slayderni chapga yoki o‘ngga surib, ekrandagi raqamni 40 km/soat ga to‘g‘rila.'
      },
      {
        id: 'task_312',
        mode: 'match',
        targetSpeed: 15,
        maxSpeed: 120,
        question_text: 'Spidometr 15 km/soat tezlikni ko‘rsatyapti. Bu qaysi harakatlanuvchi obyektning odatiy tezligi?',
        options: ['🚴 Velosipedchi', '✈️ Samolyot', '🐢 Toshbaqa', '🚄 Tezyurar poyezd'],
        correct_answer: '🚴 Velosipedchi',
        hint: 'Piyoda ~5 km/soat, velosipedchi ~15 km/soat, mashina ~60 km/soat tezlikda yuradi!'
      },
      {
        id: 'task_313',
        mode: 'dial',
        vehicleName: 'Tezyurar poyezd',
        emoji: '🚄',
        targetSpeed: 100,
        maxSpeed: 120,
        step: 5,
        question_text: 'Spidometrni 100 km/soat tezlikka ko‘tar! Poyezd yo‘lga chiqishga tayyor.',
        hint: 'Slayderni o‘ngga surib 100 km/soat qiymatiga olib bor.'
      },
      {
        id: 'task_314',
        mode: 'match',
        targetSpeed: 5,
        maxSpeed: 120,
        question_text: 'Spidometrda 5 km/soat ko‘rsatilgan. Qaysi biri bu tezlikda harakatlanadi?',
        options: ['🚶 Piyoda odam', '🚗 Yengil avtomobil', '🚁 Vertolyot', '🚤 Kater'],
        correct_answer: '🚶 Piyoda odam',
        hint: 'Odam piyoda yurganda o‘rtacha 1 soatda 5 km yo‘l bosadi.'
      }
    ]
  },

  /* ========================================================================
     4-MODUL: "Katta Sayohat" (S = v · t, v = S : t, t = S : v)
     TZ 6-bo‘limdagi JSON sxemasiga to‘liq mos
     ======================================================================== */
  mod4: [
    {
      id: 'task_401',
      module: 'speed_distance_time',
      grade: 3,
      difficulty: 'easy',
      type: 'calculate_distance',
      stopName: '1-bekat: Bog‘',
      question_text: 'Velosipedchi 12 km/soat tezlik bilan 3 soat yurdi. U qancha masofani bosib o‘tgan?',
      visual_data: {
        vehicle: 'bicycle',
        emoji: '🚴',
        speed: 12,
        speed_unit: 'km/soat',
        time: 3,
        time_unit: 'soat',
        distance: null,
        distance_unit: 'km'
      },
      options: ['36 km', '15 km', '4 km', '24 km'],
      correct_answer: '36 km',
      hint: 'Masofani topish uchun tezlikni vaqtga ko‘paytirish kerak: S = v × t = 12 × 3 = 36 km.'
    },
    {
      id: 'task_402',
      module: 'speed_distance_time',
      grade: 3,
      difficulty: 'medium',
      type: 'calculate_speed',
      stopName: '2-bekat: Ko‘prik',
      question_text: 'Avtomobil 2 soat ichida 120 km yo‘l bosdi. Avtomobil qanday tezlik bilan yurgan?',
      visual_data: {
        vehicle: 'car',
        emoji: '🚗',
        speed: null,
        speed_unit: 'km/soat',
        time: 2,
        time_unit: 'soat',
        distance: 120,
        distance_unit: 'km'
      },
      options: ['60 km/soat', '240 km/soat', '122 km/soat', '50 km/soat'],
      correct_answer: '60 km/soat',
      hint: 'Tezlikni topish uchun masofani vaqtga bo‘lamiz: v = S : t = 120 : 2 = 60 km/soat.'
    },
    {
      id: 'task_403',
      module: 'speed_distance_time',
      grade: 3,
      difficulty: 'medium',
      type: 'calculate_time',
      stopName: '3-bekat: Tog‘ dovoni',
      question_text: 'Sayohatchi 5 km/soat tezlik bilan 20 km yo‘l yurishi kerak. U manzilga necha soatda yetib boradi?',
      visual_data: {
        vehicle: 'walker',
        emoji: '🥾',
        speed: 5,
        speed_unit: 'km/soat',
        time: null,
        time_unit: 'soat',
        distance: 20,
        distance_unit: 'km'
      },
      options: ['4 soat', '15 soat', '25 soat', '5 soat'],
      correct_answer: '4 soat',
      hint: 'Vaqtni topish uchun masofani tezlikka bo‘lamiz: t = S : v = 20 : 5 = 4 soat.'
    },
    {
      id: 'task_404',
      module: 'speed_distance_time',
      grade: 4,
      difficulty: 'medium',
      type: 'calculate_distance',
      stopName: '4-bekat: Daryo porti',
      question_text: 'Kater daryo bo‘ylab 25 km/soat tezlik bilan 4 soat suzdi. Kater qancha masofa suzib o‘tgan?',
      visual_data: {
        vehicle: 'boat',
        emoji: '🚤',
        speed: 25,
        speed_unit: 'km/soat',
        time: 4,
        time_unit: 'soat',
        distance: null,
        distance_unit: 'km'
      },
      options: ['100 km', '29 km', '75 km', '80 km'],
      correct_answer: '100 km',
      hint: 'Masofa formulasi: S = v × t. Demak, 25 × 4 = 100 km!'
    },
    {
      id: 'task_405',
      module: 'speed_distance_time',
      grade: 4,
      difficulty: 'hard',
      type: 'calculate_speed',
      stopName: '5-bekat: Temir yo‘l',
      question_text: 'Poyezd 3 soatda 210 km masofani bosib o‘tdi. Poyezdning tezligi qancha?',
      visual_data: {
        vehicle: 'train',
        emoji: '🚆',
        speed: null,
        speed_unit: 'km/soat',
        time: 3,
        time_unit: 'soat',
        distance: 210,
        distance_unit: 'km'
      },
      options: ['70 km/soat', '630 km/soat', '80 km/soat', '60 km/soat'],
      correct_answer: '70 km/soat',
      hint: 'Tezlikni topish uchun: v = S : t = 210 : 3 = 70 km/soat.'
    },
    {
      id: 'task_406',
      module: 'speed_distance_time',
      grade: 4,
      difficulty: 'hard',
      type: 'calculate_time',
      stopName: '6-bekat: Oltin Qal’a',
      question_text: 'Kuryer skuterda 30 km/soat tezlik bilan 90 km uzoqlikdagi shaharchaga jo‘nadi. U necha soatda yetib boradi?',
      visual_data: {
        vehicle: 'scooter',
        emoji: '🛵',
        speed: 30,
        speed_unit: 'km/soat',
        time: null,
        time_unit: 'soat',
        distance: 90,
        distance_unit: 'km'
      },
      options: ['3 soat', '60 soat', '2 soat', '4 soat'],
      correct_answer: '3 soat',
      hint: 'Vaqtni topish formulasi: t = S : v. Demak, 90 : 30 = 3 soat!'
    }
  ],

  /* ========================================================================
     YAKUNIY BOSQICH: "Katta Musobaqa" va Jamoaviy o‘yin savollari
     ======================================================================== */
  finalQuiz: [
    {
      id: 'fin_1',
      tag: '⏰ Vaqt',
      question_text: '1 soat 20 minut jami necha minutga teng?',
      options: ['80 minut', '120 minut', '60 minut', '70 minut'],
      correct_answer: '80 minut',
      hint: '1 soat = 60 minut. 60 + 20 = 80 minut bo‘ladi!'
    },
    {
      id: 'fin_2',
      tag: '📏 Masofa',
      question_text: '4 m 5 sm necha santimetrga teng?',
      options: ['405 sm', '45 sm', '450 sm', '4005 sm'],
      correct_answer: '405 sm',
      hint: '1 m = 100 sm. Demak, 4 m = 400 sm. 400 + 5 = 405 sm.'
    },
    {
      id: 'fin_3',
      tag: '🏎️ Tezlik',
      question_text: 'Agar avtomobil 80 km/soat tezlik bilan yursa, u 2 soatda qancha yo‘l bosadi?',
      options: ['160 km', '40 km', '82 km', '140 km'],
      correct_answer: '160 km',
      hint: 'S = v × t = 80 × 2 = 160 km.'
    },
    {
      id: 'fin_4',
      tag: '⏰ Vaqt',
      question_text: 'Dars 09:00 da boshlanib, 45 minut davom etdi. Dars soat nechada tugaydi?',
      options: ['09:45', '09:30', '10:00', '09:50'],
      correct_answer: '09:45',
      hint: '09:00 ga 45 minut qo‘shsak, 09:45 bo‘ladi!'
    },
    {
      id: 'fin_5',
      tag: '📏 Masofa',
      question_text: '2 km 500 m qancha metrga teng?',
      options: ['2500 m', '250 m', '2050 m', '25000 m'],
      correct_answer: '2500 m',
      hint: '1 km = 1000 m. 2 km = 2000 m. 2000 + 500 = 2500 m.'
    },
    {
      id: 'fin_6',
      tag: '🗺️ S = v · t',
      question_text: 'Velosipedchi 45 km yo‘lni 3 soatda bosib o‘tdi. Uning tezligini toping!',
      options: ['15 km/soat', '135 km/soat', '42 km/soat', '12 km/soat'],
      correct_answer: '15 km/soat',
      hint: 'v = S : t = 45 : 3 = 15 km/soat.'
    },
    {
      id: 'fin_7',
      tag: '🗺️ S = v · t',
      question_text: 'Samolyot 500 km/soat tezlik bilan 1000 km masofani necha soatda uchib o‘tadi?',
      options: ['2 soat', '3 soat', '5 soat', '1 soat'],
      correct_answer: '2 soat',
      hint: 't = S : v = 1000 : 500 = 2 soat.'
    },
    {
      id: 'fin_8',
      tag: '⏰ Vaqt',
      question_text: '3 hafta necha kundan (sutkadan) iborat?',
      options: ['21 kun', '14 kun', '30 kun', '24 kun'],
      correct_answer: '21 kun',
      hint: '1 haftada 7 kun bor. 3 × 7 = 21 kun!'
    }
  ]
};
