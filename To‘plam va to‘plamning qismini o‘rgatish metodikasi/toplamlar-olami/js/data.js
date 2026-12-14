/* ==========================================================================
   TO‘PLAMLAR OLAMI — BARCHA 7 BOSQICH (A–G) MA’LUMOTLAR BAZASI
   ========================================================================== */

const GAME_DATA = {
  praiseMessages: [
    "Barakalla! Juda to‘g‘ri topding!",
    "Ajoyib! Sen haqiqiy bilimdon ekansan!",
    "Zo‘r! Shunday davom et!",
    "Ofarin! Aniq va chaqqon bajarding!",
    "Qoyil! To‘plamlar senga bo‘ysunmoqda!"
  ],

  levels: [
    /* ==================== 1-BOSQICH (A): SARALASH LABORATORIYASI ==================== */
    {
      id: 1,
      code: "A",
      title: "Saralash laboratoriyasi",
      topic: "To‘plam tushunchasi va umumiy belgi",
      icon: "🧺",
      introText:
        "Umumiy belgiga ega bo‘lgan narsalar guruhi TO‘PLAM deyiladi. Elementlarni mos savatlarga sudrab tashla (yoki bosib ko‘chir). Hech bir savatga kirmaydigan begona narsalarni chetda qoldir!",
      introVisual: "🍎 🍌 🍐 → Mevalar to‘plami (M) &nbsp;|&nbsp; 🚗 🚌 → Transportlar to‘plami (T)",
      type: "sort",
      rounds: [
        {
          prompt: "Mevalar va Transportlar to‘plamlarini ajrat! (Begona narsalar chetda qolsin)",
          buckets: [
            { id: "fruits", label: "Mevalar to‘plami (M)", color: "#3B82F6" },
            { id: "transport", label: "Transportlar to‘plami (T)", color: "#F59E0B" }
          ],
          items: [
            { id: "a1_1", icon: "🍎", name: "Olma", target: "fruits", wrongMsg: "Olma — transport emas, u meva!" },
            { id: "a1_2", icon: "🚌", name: "Avtobus", target: "transport", wrongMsg: "Avtobus meva emas, u transport!" },
            { id: "a1_3", icon: "🍌", name: "Banan", target: "fruits", wrongMsg: "Banan mevalar to‘plamiga kiradi!" },
            { id: "a1_4", icon: "🚗", name: "Mashina", target: "transport", wrongMsg: "Mashina transportlar to‘plamiga kiradi!" },
            { id: "a1_5", icon: "🍐", name: "Nok", target: "fruits", wrongMsg: "Nok — shirin meva!" },
            { id: "a1_6", icon: "🚲", name: "Velosiped", target: "transport", wrongMsg: "Velosiped — transport vositasi!" },
            { id: "a1_7", icon: "🥕", name: "Sabzi", target: null, wrongMsg: "Sabzi meva ham, transport ham emas — u sabzavot! Chetda qolsin." },
            { id: "a1_8", icon: "⚽", name: "To‘p", target: null, wrongMsg: "To‘p o‘yinchoq, hech bir savatga kirmaydi!" }
          ]
        },
        {
          prompt: "Uy hayvonlari va Yovvoyi hayvonlar to‘plamini sarala!",
          buckets: [
            { id: "pets", label: "Uy hayvonlari (U)", color: "#10B981" },
            { id: "wild", label: "Yovvoyi hayvonlar (Y)", color: "#8B5CF6" }
          ],
          items: [
            { id: "a2_1", icon: "🐕", name: "It", target: "pets", wrongMsg: "It uyda yashaydi — u uy hayvoni!" },
            { id: "a2_2", icon: "🦁", name: "Sher", target: "wild", wrongMsg: "Sher o‘rmon va savannada yashaydigan yovvoyi hayvon!" },
            { id: "a2_3", icon: "🐄", name: "Sigir", target: "pets", wrongMsg: "Sigir — uy hayvoni!" },
            { id: "a2_4", icon: "🐻", name: "Ayiq", target: "wild", wrongMsg: "Ayiq — yovvoyi hayvon!" },
            { id: "a2_5", icon: "🐈", name: "Mushuk", target: "pets", wrongMsg: "Mushuk — uy hayvoni!" },
            { id: "a2_6", icon: "🐺", name: "Bo‘ri", target: "wild", wrongMsg: "Bo‘ri — yovvoyi hayvon!" },
            { id: "a2_7", icon: "🌻", name: "Kungaboqar", target: null, wrongMsg: "Kungaboqar hayvon emas, u o‘simlik! Chetda qolsin." }
          ]
        },
        {
          prompt: "O‘quv qurollari va O‘yinchoqlar to‘plamini ajrat!",
          buckets: [
            { id: "school", label: "O‘quv qurollari (O‘)", color: "#3B82F6" },
            { id: "toys", label: "O‘yinchoqlar (Q)", color: "#EC4899" }
          ],
          items: [
            { id: "a3_1", icon: "✏️", name: "Qalam", target: "school", wrongMsg: "Qalam darsda yozish uchun — o‘quv quroli!" },
            { id: "a3_2", icon: "🧸", name: "Ayiqcha", target: "toys", wrongMsg: "Ayiqcha — yumshoq o‘yinchoq!" },
            { id: "a3_3", icon: "📚", name: "Kitob", target: "school", wrongMsg: "Kitob — o‘quv quroli!" },
            { id: "a3_4", icon: "🪀", name: "Yo-yo", target: "toys", wrongMsg: "Yo-yo — o‘yinchoq!" },
            { id: "a3_5", icon: "📏", name: "Chizg‘ich", target: "school", wrongMsg: "Chizg‘ich — o‘quv quroli!" },
            { id: "a3_6", icon: "🪁", name: "Varrak", target: "toys", wrongMsg: "Varrak — o‘yinchoq!" },
            { id: "a3_7", icon: "🍞", name: "Non", target: null, wrongMsg: "Non oziq-ovqat, o‘quv quroli ham, o‘yinchoq ham emas!" }
          ]
        },
        {
          prompt: "Geometrik shakllar va Sonlar to‘plamini sarala!",
          buckets: [
            { id: "shapes", label: "Shakllar (S)", color: "#F59E0B" },
            { id: "numbers", label: "Sonlar (N)", color: "#3B82F6" }
          ],
          items: [
            { id: "a4_1", icon: "🔺", name: "Uchburchak", target: "shapes", wrongMsg: "Uchburchak — geometrik shakl!" },
            { id: "a4_2", icon: "5️⃣", name: "5 soni", target: "numbers", wrongMsg: "5 — bu son!" },
            { id: "a4_3", icon: "🟦", name: "Kvadrat", target: "shapes", wrongMsg: "Kvadrat — geometrik shakl!" },
            { id: "a4_4", icon: "8️⃣", name: "8 soni", target: "numbers", wrongMsg: "8 — bu son!" },
            { id: "a4_5", icon: "⚪", name: "Doira", target: "shapes", wrongMsg: "Doira — geometrik shakl!" },
            { id: "a4_6", icon: "3️⃣", name: "3 soni", target: "numbers", wrongMsg: "3 — bu son!" },
            { id: "a4_7", icon: "🎈", name: "Shar", target: null, wrongMsg: "Havo shari na son, na geometrik shakl — chetda qolsin!" }
          ]
        }
      ]
    },

    /* ==================== 2-BOSQICH (B): ELEMENTLAR USTAXONASI ==================== */
    {
      id: 2,
      code: "B",
      title: "Elementlar ustaxonasi",
      topic: "Element, ∈ / ∉ belgilari, takrorlanmaslik",
      icon: "🔧",
      introText:
        "To‘plamni tashkil etuvchi har bir narsa ELEMENT deyiladi. To‘plam katta harf va figurali qavs { ... } bilan yoziladi. Element to‘plamga kirsa ∈ (tegishli), kirmasa ∉ (tegishli emas) belgisi qo‘yiladi. To‘plamda bir xil element ikki marta yozilmaydi!",
      introVisual: "A = {🍎, 🍐, 🍌} &nbsp;→&nbsp; 🍎 ∈ A &nbsp;,&nbsp; 🚗 ∉ A",
      type: "elements",
      rounds: [
        {
          mode: "belong",
          prompt: "Tegishlilik belgilarini (∈ yoki ∉) bo‘sh kataklarga joylashtir!",
          setName: "A",
          setItems: ["🍎", "🍐", "🍌"],
          statements: [
            { item: "🍎", expected: "∈", hint: "🍎 olma A to‘plamining ichida bor, demak ∈!" },
            { item: "🚗", expected: "∉", hint: "🚗 mashina A to‘plamida yo‘q, demak ∉!" },
            { item: "🍌", expected: "∈", hint: "🍌 banan A to‘plamida bor, demak ∈!" }
          ]
        },
        {
          mode: "belong",
          prompt: "Sonlar to‘plami uchun ∈ yoki ∉ belgisini tanla!",
          setName: "B",
          setItems: ["2", "4", "6", "8"],
          statements: [
            { item: "4", expected: "∈", hint: "4 soni B to‘plamida bor!" },
            { item: "5", expected: "∉", hint: "5 toq son, B to‘plamida yo‘q!" },
            { item: "8", expected: "∈", hint: "8 soni B to‘plamida bor!" }
          ]
        },
        {
          mode: "dedup",
          prompt: "To‘plamda bir xil element ikki marta yozilmaydi! Ortiqcha takrorlangan elementlarni bosib yo‘q qil:",
          setName: "K",
          elements: ["2", "5", "2", "8", "5"],
          hint: "2 va 5 sonlari ikki martadan yozilgan — ulardan bittadan o‘chir!"
        },
        {
          mode: "dedup",
          prompt: "Mevalar to‘plamidagi takrorlangan ortiqcha elementlarni bosib o‘chir!",
          setName: "M",
          elements: ["🍎", "🍌", "🍎", "🍇", "🍌", "🍐"],
          hint: "🍎 va 🍌 ikki marta uchradi — ortiqchalarini bos!"
        },
        {
          mode: "order",
          prompt: "Diqqat! To‘plamda elementlar tartibi muhimmi? Ikki to‘plamni solishtir:",
          setLeft: "A = {1, 2, 3}",
          setRight: "B = {3, 1, 2}",
          question: "A va B to‘plamlari bir xil to‘plammi?",
          options: [
            { text: "✅ Ha, ular bir xil to‘plam (tartib muhim emas)", correct: true },
            { text: "❌ Yo‘q, o‘rni almashgani uchun har xil", correct: false }
          ],
          explanation: "Barakalla! To‘plamda elementlarning joylashish tartibi muhim emas: {1, 2, 3} = {3, 1, 2}!"
        }
      ]
    },

    /* ==================== 3-BOSQICH (C): ICHMA-ICH OLAM ==================== */
    {
      id: 3,
      code: "C",
      title: "Ichma-ich olam",
      topic: "Qism to‘plam (⊂ va ⊄)",
      icon: "🎯",
      introText:
        "Agar U to‘plamning BARCHA elementlari K to‘plamiga ham tegishli bo‘lsa, U — K ning QISM TO‘PLAMI deyiladi va U ⊂ K deb yoziladi. Agar kamida bitta element kirmasa, ⊄ belgisi ishlatiladi.",
      introVisual: "Uy hayvonlari (U) ⊂ Barcha hayvonlar (K)",
      type: "subset",
      rounds: [
        {
          mode: "nested",
          prompt: "Katta K doirasidan faqat UY HAYVONLARINI ichki U doirasiga ko‘chir!",
          outerName: "K",
          outerLabel: "K = {Barcha hayvonlar}",
          innerName: "U",
          innerLabel: "U = {Uy hayvonlari}",
          items: [
            { id: "c1_1", icon: "🐕", name: "It", inInner: true },
            { id: "c1_2", icon: "🐺", name: "Bo‘ri", inInner: false, wrongMsg: "Bo‘ri uy hayvoni emas, u katta K doirasida qoladi!" },
            { id: "c1_3", icon: "🐈", name: "Mushuk", inInner: true },
            { id: "c1_4", icon: "🐻", name: "Ayiq", inInner: false, wrongMsg: "Ayiq yovvoyi hayvon, U doirasiga kirmaydi!" },
            { id: "c1_5", icon: "🐄", name: "Sigir", inInner: true },
            { id: "c1_6", icon: "🦁", name: "Sher", inInner: false, wrongMsg: "Sher yovvoyi hayvon, U doirasiga kirmaydi!" }
          ],
          successText: "U ⊂ K — Uy hayvonlari (U) barcha hayvonlar (K) to‘plamining qism to‘plami!"
        },
        {
          mode: "nested",
          prompt: "Barcha sonlar (S) ichidan faqat JUFT SONLARNI ichki J doirasiga joylashtir!",
          outerName: "S",
          outerLabel: "S = {1, 2, 3, 4, 5, 6}",
          innerName: "J",
          innerLabel: "J = {Juft sonlar}",
          items: [
            { id: "c2_1", icon: "1", name: "1", inInner: false, wrongMsg: "1 — toq son!" },
            { id: "c2_2", icon: "2", name: "2", inInner: true },
            { id: "c2_3", icon: "3", name: "3", inInner: false, wrongMsg: "3 — toq son!" },
            { id: "c2_4", icon: "4", name: "4", inInner: true },
            { id: "c2_5", icon: "5", name: "5", inInner: false, wrongMsg: "5 — toq son!" },
            { id: "c2_6", icon: "6", name: "6", inInner: true }
          ],
          successText: "J ⊂ S — Juft sonlar (J) berilgan sonlar (S) to‘plamining qism to‘plami!"
        },
        {
          mode: "symbol",
          prompt: "Ikki to‘plam orasiga mos belgini (⊂ yoki ⊄) tanla:",
          leftSet: "A = {2, 4}",
          rightSet: "B = {1, 2, 3, 4, 5}",
          expected: "⊂",
          hint: "A dagi 2 va 4 sonlarining ikkalasi ham B da bor, demak A ⊂ B!",
          successText: "To‘g‘ri! {2, 4} ⊂ {1, 2, 3, 4, 5}"
        },
        {
          mode: "symbol",
          prompt: "Diqqat bilan qara! Qaysi belgi to‘g‘ri: ⊂ yoki ⊄?",
          leftSet: "M = {🍎, 🚗}",
          rightSet: "N = {🍎, 🍌, 🍐}",
          expected: "⊄",
          hint: "🚗 mashina N to‘plamida yo‘q! Demak M qism to‘plam emas (⊄).",
          successText: "Ajoyib! 🚗 elementi N da yo‘qligi uchun M ⊄ N."
        }
      ]
    },

    /* ==================== 4-BOSQICH (D): TAROZI VA BO‘SH QUTI ==================== */
    {
      id: 4,
      code: "D",
      title: "Tarozi va Bo‘sh quti",
      topic: "Teng to‘plamlar (=) va Bo‘sh to‘plam (∅)",
      icon: "⚖️",
      introText:
        "Bir xil elementlardan iborat ikki to‘plam TENG TO‘PLAMLAR (A = B) deyiladi. Birorta ham elementi bo‘lmagan to‘plam esa BO‘SH TO‘PLAM deyiladi va ∅ belgisi bilan belgilanadi!",
      introVisual: "{🔴, 🔵, 🟢} = {🟢, 🔴, 🔵} &nbsp;|&nbsp; Elementi yo‘q to‘plam = ∅",
      type: "equal_empty",
      rounds: [
        {
          mode: "scale",
          prompt: "Tarozini muvozanatga keltir! Chap palladagi A to‘plamiga TENG bo‘lgan to‘plamni tanla:",
          leftLabel: "A = {🔴, 🔵, 🟢}",
          options: [
            { label: "{🔴, 🔵}", correct: false, msg: "Bu yerda 🟢 yetishmaydi, ular teng emas!" },
            { label: "{🟢, 🔴, 🔵}", correct: true, msg: "Ajoyib! Elementlar aynan bir xil, tartib muhim emas: A = B!" },
            { label: "{🔴, 🔵, 🟡}", correct: false, msg: "Bu yerda 🟢 o‘rniga 🟡 bor, ular teng emas!" }
          ]
        },
        {
          mode: "scale",
          prompt: "Yana bir sinov! B = {5, 10, 15} to‘plamiga teng to‘plamni top:",
          leftLabel: "B = {5, 10, 15}",
          options: [
            { label: "{15, 5, 10}", correct: true, msg: "Barakalla! Tarozi tenglashdi: {5, 10, 15} = {15, 5, 10}!" },
            { label: "{5, 10, 20}", correct: false, msg: "20 soni B to‘plamida yo‘q!" },
            { label: "{5, 15}", correct: false, msg: "10 soni yetishmayapti!" }
          ]
        },
        {
          mode: "empty",
          prompt: "Bo‘sh to‘plam ovchisi! Quyidagi ta’rifga mos javobni top:",
          riddle: "4 ta burchakka ega bo‘lgan uchburchaklar to‘plami",
          options: [
            { label: "{🔺}", correct: false, msg: "Uchburchakda faqat 3 ta burchak bo‘ladi, 4 ta burchakli uchburchak mavjud emas!" },
            { label: "{🟦}", correct: false, msg: "Kvadrat uchburchak emas! Bunday uchburchak yo‘q." },
            { label: "Bo‘sh to‘plam (∅)", isEmptyBtn: true, correct: true, msg: "To‘g‘ri! 4 burchakli uchburchak mavjud emas, shuning uchun bu bo‘sh to‘plam (∅)!" }
          ]
        },
        {
          mode: "empty",
          prompt: "Diqqat bilan o‘yla! Bu to‘plamda nechta element bor?",
          riddle: "30-fevral kuni tug‘ilgan bolalar to‘plami",
          options: [
            { label: "{👦, 👧}", correct: false, msg: "Fevral oyida atigi 28 yoki 29 kun bor! 30-fevral bo‘lmaydi." },
            { label: "{📅 30}", correct: false, msg: "Taqvimda 30-fevral sanasi yo‘q!" },
            { label: "Bo‘sh to‘plam (∅)", isEmptyBtn: true, correct: true, msg: "Ofarin! 30-fevral mavjud emas, demak bu to‘plam bo‘sh (∅)!" }
          ]
        },
        {
          mode: "empty",
          prompt: "Mantiqiy qopqon! Quyidagi to‘plamni aniqla:",
          riddle: "1 dan kichik bo‘lgan natural sonlar to‘plami",
          options: [
            { label: "{1}", correct: false, msg: "1 soni 1 dan kichik emas, unga teng!" },
            { label: "{2, 3}", correct: false, msg: "2 va 3 sonlari 1 dan katta!" },
            { label: "Bo‘sh to‘plam (∅)", isEmptyBtn: true, correct: true, msg: "Barakalla! Eng kichik natural son 1, undan kichik natural son yo‘q — ∅!" }
          ]
        }
      ]
    },

    /* ==================== 5-BOSQICH (E): SEHRLI VENN DOIRALARI ==================== */
    {
      id: 5,
      code: "E",
      title: "Sehrli Venn doiralari",
      topic: "Birlashma (∪), Kesishma (∩), Ayirma (\\)",
      icon: "🔮",
      introText:
        "Eyler-Venn doiralari ikki to‘plam ustida amallarni ko‘rgazmali ko‘rsatadi: Kesishma (A ∩ B) — ikkalasida ham bor umumiy elementlar; Birlashma (A ∪ B) — barcha elementlar birgalikda; Ayirma (A \\ B) — faqat A da bor, lekin B da yo‘q elementlar!",
      introVisual: "∩ (Umumiy) &nbsp;|&nbsp; ∪ (Hammasi birga) &nbsp;|&nbsp; \\ (Faqat birinchisida)",
      type: "venn_ops",
      rounds: [
        {
          mode: "venn_intersect",
          prompt: "1-qadam: Sonlarni Venn doirasining mos zonalariga joylashtir! A = {1, 2, 3, 4}, B = {3, 4, 5, 6}",
          setA: ["1", "2", "3", "4"],
          setB: ["3", "4", "5", "6"],
          items: [
            { id: "v1", label: "1", zone: "onlyA" },
            { id: "v2", label: "2", zone: "onlyA" },
            { id: "v3", label: "3", zone: "both" },
            { id: "v4", label: "4", zone: "both" },
            { id: "v5", label: "5", zone: "onlyB" },
            { id: "v6", label: "6", zone: "onlyB" }
          ],
          step2Prompt: "2-qadam: Endi o‘rtadagi KESISHMA (A ∩ B) hududini bosib yashil rangga bo‘ya!",
          resultFormula: "A ∩ B = {3, 4}"
        },
        {
          mode: "venn_union",
          prompt: "Birlashma (A ∪ B): A va B to‘plamlarining BARCHA elementlarini takrorlamasdan umumiy savatga birlashtir!",
          setA: ["🍎", "🍐", "🍌"],
          setB: ["🍌", "🍇", "🍓"],
          expectedUnion: ["🍎", "🍐", "🍌", "🍇", "🍓"],
          resultFormula: "A ∪ B = {🍎, 🍐, 🍌, 🍇, 🍓}"
        },
        {
          mode: "venn_diff",
          prompt: "Ayirma (A \\ B): A = {2, 4, 6, 8} to‘plamidan B = {6, 8, 10} ga tegishli elementlarni bosib uchirib yubor!",
          setA: ["2", "4", "6", "8"],
          setB: ["6", "8", "10"],
          toRemove: ["6", "8"],
          resultFormula: "A \\ B = {2, 4}"
        },
        {
          mode: "venn_paint",
          prompt: "Venn ustasi! Berilgan amalga mos hududlarni bosib bo‘ya va 'Tekshirish' tugmasini bos:",
          targetOp: "A \\ B",
          targetDesc: "Faqat A ga tegishli qismni (A \\ B) bo‘ya!",
          expectedZones: ["onlyA"],
          items: { onlyA: ["1", "2"], both: ["3"], onlyB: ["4", "5"] },
          resultFormula: "A \\ B — faqat A doirasining o‘ziga tegishli hudud!"
        }
      ]
    },

    /* ==================== 6-BOSQICH (F): DIDAKTIK O‘YINLAR & SANDBOX ==================== */
    {
      id: 6,
      code: "F",
      title: "Didaktik o‘yinlar & Sandbox",
      topic: "Tezkor fikrlash va Erkin Venn Konstruktori",
      icon: "🎮",
      introText:
        "Bu bosqichda ikkita ajoyib rejim bor: 1) 'Ortiqchasini top!' — 45 soniyada to‘plamga kirmaydigan ortiqcha elementni topib ball yig‘! 2) 'Venn Konstruktori' — o‘zing xohlagan to‘plamlarni yasab, natijalarni jonli kuzat!",
      introVisual: "⚡ 45 soniyalik tezkor o‘yin &nbsp;+&nbsp; 🧪 Erkin Venn Laboratoriyasi",
      type: "didactic_sandbox",
      oddQuestions: [
        { items: [{ i: "🔺", n: "Uchburchak" }, { i: "🟦", n: "Kvadrat" }, { i: "⚪", n: "Doira" }, { i: "🍎", n: "Olma" }], oddIndex: 3, why: "Qolganlari geometrik shakllar, olma esa meva!" },
        { items: [{ i: "🍎", n: "Olma" }, { i: "🍌", n: "Banan" }, { i: "🚗", n: "Mashina" }, { i: "🍇", n: "Uzum" }], oddIndex: 2, why: "Mashina transport, qolganlari mevalar!" },
        { items: [{ i: "🐕", n: "It" }, { i: "🐈", n: "Mushuk" }, { i: "🐄", n: "Sigir" }, { i: "🦁", n: "Sher" }], oddIndex: 3, why: "Sher yovvoyi hayvon, qolganlari uy hayvonlari!" },
        { items: [{ i: "2", n: "2" }, { i: "4", n: "4" }, { i: "7", n: "7" }, { i: "8", n: "8" }], oddIndex: 2, why: "7 — toq son, qolganlari juft sonlar!" },
        { items: [{ i: "✏️", n: "Qalam" }, { i: "📚", n: "Kitob" }, { i: "📏", n: "Chizg‘ich" }, { i: "⚽", n: "To‘p" }], oddIndex: 3, why: "To‘p o‘yinchoq, qolganlari o‘quv qurollari!" },
        { items: [{ i: "🚗", n: "Mashina" }, { i: "🚌", n: "Avtobus" }, { i: "🚲", n: "Velosiped" }, { i: "🌳", n: "Daraxt" }], oddIndex: 3, why: "Daraxt o‘simlik, qolganlari transport!" },
        { items: [{ i: "🥕", n: "Sabzi" }, { i: "🍅", n: "Pomidor" }, { i: "🥒", n: "Bodring" }, { i: "🍐", n: "Nok" }], oddIndex: 3, why: "Nok meva, qolganlari sabzavotlar!" },
        { items: [{ i: "☀️", n: "Quyosh" }, { i: "🌙", n: "Oy" }, { i: "⭐", n: "Yulduz" }, { i: "🏠", n: "Uy" }], oddIndex: 3, why: "Uy yerdagi bino, qolganlari osmon jismlari!" },
        { items: [{ i: "1", n: "1" }, { i: "3", n: "3" }, { i: "5", n: "5" }, { i: "6", n: "6" }], oddIndex: 3, why: "6 — juft son, qolganlari toq sonlar!" },
        { items: [{ i: "🦅", n: "Burgut" }, { i: "🦉", n: "Boyo‘g‘li" }, { i: "🦆", n: "O‘rdak" }, { i: "🐟", n: "Baliq" }], oddIndex: 3, why: "Baliq suvda suzadi, qolganlari qushlar!" },
        { items: [{ i: "🔴", n: "Qizil" }, { i: "🔵", n: "Ko‘k" }, { i: "🟢", n: "Yashil" }, { i: "🔔", n: "Qo‘ng‘iroq" }], oddIndex: 3, why: "Qo‘ng‘iroq rangli doira emas!" },
        { items: [{ i: "🎸", n: "Gitara" }, { i: "🎹", n: "Pianino" }, { i: "🥁", n: "Nog‘ora" }, { i: "🔨", n: "Bolg‘a" }], oddIndex: 3, why: "Bolg‘a asbob, qolganlari musiqa cholg‘ulari!" }
      ],
      sandboxPalette: ["🍎", "🍌", "🍇", "🚗", "⭐", "🔺", "1", "2", "3", "4", "5", "6"]
    },

    /* ==================== 7-BOSQICH (G): MASALALAR VA YAKUNIY SINOV ==================== */
    {
      id: 7,
      code: "G",
      title: "Masalalar va Yakuniy sinov",
      topic: "Vizual matnli masalalar, Test va Diplom",
      icon: "🏆",
      introText:
        "So‘nggi va eng muhim bosqich! Avval 3 ta qiziqarli matnli masalani Venn doirasi yordamida yechasan, keyin esa 12 savollik yakuniy sinovdan o‘tib, o‘z DIPLOMINGNI qo‘lga kiritasan!",
      introVisual: "🧠 3 ta Venn masalasi &nbsp;→&nbsp; 📝 12 savollik test &nbsp;→&nbsp; 🎓 Diplom",
      type: "final_exam",
      wordProblems: [
        {
          title: "1-masala: Sport to‘garaklari",
          text: "Sinfda 10 ta o‘quvchi shaxmatga (A), 8 ta o‘quvchi futbolga (B), 3 ta o‘quvchi esa ikkala to‘garakka ham qatnashadi. Sinfda jami nechta o‘quvchi to‘garaklarga qatnashadi?",
          labelA: "Shaxmat (A)",
          labelB: "Futbol (B)",
          both: 3,
          onlyA: 7,
          onlyB: 5,
          total: 15,
          hint: "Avval o‘rtaga 3 yoz. Faqat shaxmat: 10 - 3 = 7. Faqat futbol: 8 - 3 = 5. Jami: 7 + 3 + 5 = 15."
        },
        {
          title: "2-masala: San’at to‘garaklari",
          text: "12 ta o‘quvchi rasm chizishga (A), 9 ta o‘quvchi musiqaga (B), 4 ta o‘quvchi esa ikkalasiga ham qatnashadi. Jami nechta o‘quvchi san’at to‘garaklarida qatnashadi?",
          labelA: "Rasm (A)",
          labelB: "Musiqa (B)",
          both: 4,
          onlyA: 8,
          onlyB: 5,
          total: 17,
          hint: "O‘rtaga 4 yoz. Faqat rasm: 12 - 4 = 8. Faqat musiqa: 9 - 4 = 5. Jami: 8 + 4 + 5 = 17."
        },
        {
          title: "3-masala: Sevimli mevalar",
          text: "15 ta bola olmani (A), 11 ta bola bananni (B), 5 ta bola esa ikkala mevani ham yaxshi ko‘radi. So‘rovnomada jami nechta bola qatnashgan?",
          labelA: "Olma (A)",
          labelB: "Banan (B)",
          both: 5,
          onlyA: 10,
          onlyB: 6,
          total: 21,
          hint: "O‘rtaga 5 yoz. Faqat olma: 15 - 5 = 10. Faqat banan: 11 - 5 = 6. Jami: 10 + 5 + 6 = 21."
        }
      ],
      quizBank: [
        { section: "A", q: "Umumiy belgiga ega bo‘lgan obyektlar guruhi nima deyiladi?", options: ["To‘plam", "Kesma", "Chiziq", "Burchak"], answer: 0 },
        { section: "A", q: "Quyidagilardan qaysi biri 'Mevalar to‘plami'ga kirmaydi?", options: ["Olma 🍎", "Sabzi 🥕", "Nok 🍐", "Banan 🍌"], answer: 1 },
        { section: "B", q: "A = {1, 3, 5, 7} to‘plami uchun qaysi yozuv to‘g‘ri?", options: ["4 ∈ A", "5 ∈ A", "3 ∉ A", "2 ∈ A"], answer: 1 },
        { section: "B", q: "{4, 7, 4, 9, 7} to‘plamini to‘g‘ri (takrorlashsiz) yozing:", options: ["{4, 7, 9}", "{4, 4, 7, 9}", "{4, 7}", "{7, 9}"], answer: 0 },
        { section: "B", q: "To‘plam elementlarining joylashish tartibi muhimmi?", options: ["Ha, doim muhim", "Yo‘q, tartib muhim emas", "Faqat sonlarda muhim", "Faqat mevalarda muhim"], answer: 1 },
        { section: "C", q: "Agar U = {it, mushuk} va K = {it, mushuk, bo‘ri, sher} bo‘lsa, qaysi yozuv to‘g‘ri?", options: ["K ⊂ U", "U ⊂ K", "U ⊄ K", "U = K"], answer: 1 },
        { section: "C", q: "{2, 9} to‘plami {1, 2, 3, 4, 5} to‘plamining qism to‘plamimi?", options: ["Ha (⊂)", "Yo‘q (⊄)", "Ular teng (=)", "Bo‘sh to‘plam"], answer: 1 },
        { section: "D", q: "Birorta ham elementi bo‘lmagan to‘plam qanday belgilanadi?", options: ["∪", "∩", "∅", "∈"], answer: 2 },
        { section: "D", q: "Quyidagilardan qaysi biri bo‘sh to‘plam (∅)?", options: ["Juft sonlar to‘plami", "30-fevral kuni tug‘ilganlar to‘plami", "Mevalar to‘plami", "10 dan kichik sonlar to‘plami"], answer: 1 },
        { section: "E", q: "A = {1, 2, 3} va B = {3, 4, 5} bo‘lsa, A ∩ B (kesishma) nimaga teng?", options: ["{1, 2, 3, 4, 5}", "{3}", "{1, 2}", "{4, 5}"], answer: 1 },
        { section: "E", q: "A = {1, 2} va B = {2, 3} bo‘lsa, A ∪ B (birlashma) nimaga teng?", options: ["{2}", "{1, 2, 3}", "{1, 3}", "∅"], answer: 1 },
        { section: "E", q: "A = {2, 4, 6} va B = {6, 8} bo‘lsa, A \\ B (ayirma) nimaga teng?", options: ["{6}", "{8}", "{2, 4}", "{2, 4, 6, 8}"], answer: 2 }
      ]
    }
  ]
};
