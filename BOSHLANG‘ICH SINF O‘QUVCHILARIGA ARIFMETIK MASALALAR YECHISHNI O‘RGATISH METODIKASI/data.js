/* ==========================================================================
   Arifmetika Akademiyasi — Kurs Ishi Ma'lumotlari va O'yin Bosqichlari
   ========================================================================== */

window.GAME_DATA = {
  chapters: [
    {
      id: "kirish",
      badge: "KIRISH",
      color: "#4f46e5",
      title: "Kirish: Matematika ta’limiga sayohat",
      stages: [
        {
          id: "0-1",
          code: "KIRISH",
          title: "Arifmetik masalalarning ahamiyati va maqsadi",
          icon: "🚪",
          gameLabel: "Boshlang‘ich viktorina",
          gameType: "quiz",
          theory: {
            lead: "Boshlang‘ich sinflarda matematika o‘qitishning markaziy bo‘g‘ini — bu arifmetik masalalar yechishga o‘rgatishdir.",
            blocks: [
              {
                icon: "🎯",
                title: "Dolzarbligi",
                text: "Masala yechish orqali o‘quvchilar hayotiy vaziyatlarni matematik tilga o‘girishni va amaliy muammolarni hal qilishni o‘rganadilar."
              },
              {
                icon: "🧠",
                title: "Tafakkurni rivojlantirish",
                text: "Arifmetik masalalar tahlil qilish, taqqoslash, umumlashtirish va mantiqiy xulosa chiqarish qobiliyatlarini charxlaydi."
              },
              {
                icon: "🔗",
                title: "Nazariya va amaliyot",
                text: "Qo‘shish, ayirish, ko‘paytirish va bo‘lish amallarining ma’nosi aynan masalalar yordamida chuqur anglanadi."
              }
            ],
            example: "💡 Misol: 'Savatda 5 ta olma bor edi, yana 3 ta qo‘shildi' — bu oddiy 5 + 3 misoldan farqli o‘laroq, hayotiy mazmunga ega arifmetik masaladir."
          },
          questions: [
            {
              q: "Boshlang‘ich sinflarda arifmetik masalalar yechishning asosiy vazifasi nimadan iborat?",
              hint: "Nazariya va amaliyot bog‘liqligini eslang.",
              options: [
                "Faqat tez yozishni o‘rgatish",
                "Hayotiy vaziyatlarni matematik amallar bilan bog‘lash va fikrlashni rivojlantirish",
                "Faqat ko‘paytirish jadvalini yodlatish",
                "Dars vaqtini to‘ldirish"
              ],
              correct: 1,
              explain: "To‘g‘ri! Masala yechish nazariy bilimlarni hayotiy amaliyot bilan bog‘laydi."
            },
            {
              q: "Qaysi biri haqiqiy arifmetik masala hisoblanadi?",
              hint: "Unda shart va savol bo‘lishi kerak.",
              options: [
                "12 + 8 = ?",
                "Anvar 4 ta daftar va 3 ta qalam sotib oldi. U jami nechta o‘quv quroli oldi?",
                "Bugun ob-havo juda yaxshi.",
                "25 dan 10 ni ayiring."
              ],
              correct: 1,
              explain: "Barakalla! Hayotiy syujet, ma’lum sonlar va savoldan iborat matn arifmetik masaladir."
            },
            {
              q: "Masala yechish o‘quvchining qaysi sifatini ko‘proq rivojlantiradi?",
              hint: "Aqliy jarayon haqida o‘ylang.",
              options: [
                "Mantiqiy va tahliliy tafakkurni",
                "Faqat chiroyli husnixatni",
                "Jismoniy chidamlilikni",
                "Rasm chizish texnikasini"
              ],
              correct: 0,
              explain: "Ajoyib! Tahlil, sintez va mantiqiy fikrlash masala yechishda asosiy o‘rin tutadi."
            }
          ]
        }
      ]
    },
    {
      id: "bob1",
      badge: "I BOB",
      color: "#0ea5e9",
      title: "Arifmetik masalalarning nazariy-matematik asoslari",
      stages: [
        {
          id: "1-1",
          code: "1.1-mavzu",
          title: "Arifmetik masala tushunchasi va uning o‘rni",
          icon: "📘",
          gameLabel: "Tushunchalar saralagichi",
          gameType: "quiz",
          theory: {
            lead: "Arifmetik masala — bu so‘z bilan ifodalangan, tarkibida ma’lum miqdorlar va ular orasidagi bog‘lanish asosida topilishi lozim bo‘lgan noma’lum miqdor mavjud bo‘lgan matematik topshiriqdir.",
            blocks: [
              {
                icon: "📌",
                title: "Ta’limiy o‘rni",
                text: "Yangi tushunchalarni (son, amal, ulush, tezlik, vaqt) kiritish va mustahkamlashda asosiy vosita."
              },
              {
                icon: "🌱",
                title: "Tarbiyaviy o‘rni",
                text: "Mehnatsevarlik, tejamkorlik, tartiblilik va vatanga muhabbat kabi sifatlarni mazmun orqali singdiradi."
              },
              {
                icon: "🚀",
                title: "Rivojlantiruvchi o‘rni",
                text: "O‘quvchilarning diqqati, xotirasi, nutqi va mustaqil fikrlashini o‘stiradi."
              }
            ],
            example: "💡 Esda tuting: Har qanday misol masala emas, lekin har bir arifmetik masala oxirida misol (ifoda) tuzish orqali yechiladi."
          },
          questions: [
            {
              q: "Arifmetik masalaning oddiy matematik misoldan (masalan, 15 - 7) asosiy farqi nimada?",
              hint: "Matn va hayotiy bog‘lanishga e’tibor bering.",
              options: [
                "Sonlarning kattaligida",
                "Unda hayotiy syujet, shart va miqdorlar orasidagi bog‘lanish so‘z bilan berilishida",
                "Unda faqat qo‘shish amali bo‘lishida",
                "Hech qanday farqi yo‘q"
              ],
              correct: 1,
              explain: "To‘g‘ri! Masalada miqdorlar orasidagi munosabat hayotiy vaziyat orqali beriladi."
            },
            {
              q: "Masalaning 'tarbiyaviy vazifasi' deganda nima tushuniladi?",
              hint: "Ma’naviy va axloqiy jihatni toping.",
              options: [
                "O‘quvchiga baho qo‘yish",
                "Masala mazmuni orqali mehnatsevarlik, tejamkorlik va ijobiy fazilatlarni shakllantirish",
                "Daftar tutishni tekshirish",
                "Formulalarni yodlatish"
              ],
              correct: 1,
              explain: "Barakalla! Masalalar mazmuni tarbiyaviy ahamiyatga ham ega."
            },
            {
              q: "Matematika ta’limida yangi arifmetik amalni (masalan, ko‘paytirishni) tushuntirishda nima asosiy tayanch bo‘ladi?",
              hint: "1-2-sinf darsliklarini eslang.",
              options: [
                "Quruq qoidani yodlash",
                "Hayotiy ko‘rgazmali arifmetik masalalar",
                "Kalkulyatordan foydalanish",
                "Murakkab tenglamalar"
              ],
              correct: 1,
              explain: "Zo‘r! Yangi amallar avvalo sodda hayotiy masalalar misolida ochib beriladi."
            }
          ]
        },
        {
          id: "1-2",
          code: "1.2-mavzu",
          title: "Arifmetik masalalarning turlari va tasnifi",
          icon: "🗂️",
          gameLabel: "Tasniflash laboratoriyasi",
          gameType: "quiz",
          theory: {
            lead: "Arifmetik masalalar bajariladigan amallar soniga, matematik mazmuniga va yechish usuliga ko‘ra turlicha tasniflanadi.",
            blocks: [
              {
                icon: "1️⃣",
                title: "Sodda masalalar",
                text: "Faqat bitta arifmetik amal (+, −, ×, ÷) yordamida yechiladigan masalalar (yig‘indi topish, qoldiq topish, taqqoslash va h.k.)."
              },
              {
                icon: "🔢",
                title: "Murakkab masalalar",
                text: "Ikki va undan ortiq o‘zaro bog‘liq amallar yordamida yechiladigan masalalar."
              },
              {
                icon: "🧭",
                title: "Tipik (maxsus) masalalar",
                text: "Harakatga doir (tezlik, vaqt, masofa), narx-miqdor-qiymat, birgalikda ishlash va ulushlarga doir masalalar."
              }
            ],
            example: "💡 Tasnif: '1-sinfda 12 ta, 2-sinfda undan 4 ta ko‘p bola bor. Ikkala sinfda jami nechta bola bor?' — Bu 2 amalli MURAKKAB masala."
          },
          questions: [
            {
              q: "“Bog‘da 14 ta olma va 9 ta nok daraxti bor. Bog‘da jami nechta daraxt bor?” — Bu qanday masala?",
              hint: "Nechta amal bajariladi?",
              options: [
                "Sodda masala (1 amalli, yig‘indini topish)",
                "Murakkab masala (2 amalli)",
                "Harakatga doir masala",
                "Teskari masala"
              ],
              correct: 0,
              explain: "To‘g‘ri! 14 + 9 = 23 — bitta amal bilan yechilgani uchun sodda masala."
            },
            {
              q: "“Bir qutida 6 ta qalam bor. Shunday 4 ta qutida nechta qalam bor?” — Qaysi turga kiradi?",
              hint: "Bir xil qo‘shiluvchilar yig‘indisi.",
              options: [
                "Ayirma bilan taqqoslash masalasi",
                "Ko‘paytirishga doir sodda masala",
                "Murakkab masala",
                "Tezlikka doir masala"
              ],
              correct: 1,
              explain: "Barakalla! 6 × 4 = 24 — ko‘paytirish amaliga doir sodda masala."
            },
            {
              q: "“Avtomobil 60 km/soat tezlik bilan 3 soat yurdi. U necha km yo‘l bosdi?” — Bu qaysi turkumga kiradi?",
              hint: "Tezlik, vaqt, masofa qatnashmoqda.",
              options: [
                "Harakatga doir masala",
                "Ulush topish masalasi",
                "Qoldiqni topish masalasi",
                "Geometrik masala"
              ],
              correct: 0,
              explain: "Ajoyib! S = v × t formulasiga asoslangan harakatga doir masala."
            },
            {
              q: "“Do‘konga 30 kg olma va undan 10 kg kam nok keltirildi. Jami necha kg meva keltirildi?” — Bu qanday masala?",
              hint: "Avval nokni, keyin jami mevani topish kerak.",
              options: [
                "Sodda masala",
                "2 amalli murakkab masala",
                "3 amalli murakkab masala",
                "Mantiqiy topishmoq"
              ],
              correct: 1,
              explain: "To‘g‘ri! 1) 30 - 10 = 20 (nok); 2) 30 + 20 = 50 (jami)."
            }
          ]
        },
        {
          id: "1-3",
          code: "1.3-mavzu",
          title: "Tarkibiy qismlar va yechish bosqichlari",
          icon: "🧩",
          gameLabel: "Bosqichlar konstruktori",
          gameType: "order",
          theory: {
            lead: "Har bir arifmetik masala aniq tarkibiy qismlardan tashkil topadi va 4 ta izchil metodik bosqichda yechiladi.",
            blocks: [
              {
                icon: "🧱",
                title: "Tarkibiy qismlari",
                text: "1) Shart (ma’lum sonlar va bog‘lanish); 2) Savol (noma’lum); 3) Yechim (amallar); 4) Javob (xulosa)."
              },
              {
                icon: "🪜",
                title: "4 ta yechish bosqichi",
                text: "1. Masala matni bilan tanishish va tahlil; 2. Yechish rejasini tuzish; 3. Rejani amalga oshirish (yechish); 4. Tekshirish va javob yozish."
              }
            ],
            example: "💡 Masalani tekshirish (4-bosqich) o‘quvchida o‘z-o‘zini nazorat qilish madaniyatini tarbiyalaydi!"
          },
          orderTask: {
            prompt: "Arifmetik masalani yechishning 4 ta metodik bosqichini to‘g‘ri ketma-ketlikda joylashtiring:",
            items: [
              { id: "s1", text: "1. Masala sharti bilan tanishish va tahlil qilish" },
              { id: "s2", text: "2. Yechish rejasini tuzish" },
              { id: "s3", text: "3. Rejani bajarish (amallarni hisoblash)" },
              { id: "s4", text: "4. Yechimni tekshirish va javobni yozish" }
            ]
          }
        }
      ]
    },
    {
      id: "bob2",
      badge: "II BOB",
      color: "#10b981",
      title: "Boshlang‘ich sinf o‘quvchilariga arifmetik masalalar yechishni o‘rgatish metodikasi",
      stages: [
        {
          id: "2-1",
          code: "2.1-mavzu",
          title: "Ko‘nikmalarni shakllantirish maqsad va vazifalari",
          icon: "🎓",
          gameLabel: "Metodist tanlovi",
          gameType: "quiz",
          theory: {
            lead: "O‘qituvchining asosiy maqsadi — o‘quvchiga tayyor yechimni ko‘rsatish emas, balki mustaqil yechish ko‘nikmasini shakllantirishdir.",
            blocks: [
              {
                icon: "📖",
                title: "Matnni tushunish",
                text: "O‘quvchi har bir so‘zning ('jami', 'qoldi', '...ta ortiq', '...marta kam') matematik ma’nosini anglashi kerak."
              },
              {
                icon: "⚖️",
                title: "Amalni to‘g‘ri tanlash",
                text: "Sonlar orasidagi munosabatga qarab qo‘shish, ayirish, ko‘paytirish yoki bo‘lishni asosli tanlash."
              },
              {
                icon: "💬",
                title: "Matematik nutq",
                text: "O‘z fikrini izchil, ravon va dalillar bilan tushuntira olish ko‘nikmasini o‘stirish."
              }
            ],
            example: "💡 Pedagogik sir: 'Nega qo‘shding?' degan savol o‘quvchini mexanik hisoblashdan ongli fikrlashga o‘tkazadi."
          },
          questions: [
            {
              q: "O‘quvchi masalada '...ta ortiq' iborasini ko‘rib har doim qo‘shishni tanlasa, qaysi xatoga yo‘l qo‘yishi mumkin?",
              hint: "Bilvosita (kosvenniy) shakldagi masalalarni eslang.",
              options: [
                "Bilvosita shakldagi masalada (masalan, 'birinchi savatda 10 ta, bu ikkinchisidan 3 ta ortiq') ayirish kerak bo‘lganda adashadi",
                "Hech qachon adashmaydi",
                "Faqat ko‘paytirishda adashadi",
                "Sonlarni noto‘g‘ri o‘qiydi"
              ],
              correct: 0,
              explain: "To‘ppa-to‘g‘ri! Kalit so‘zga emas, ma’noga tayanib fikrlashni o‘rgatish shart."
            },
            {
              q: "1-sinfda masala yechish ko‘nikmasini shakllantirish nimadan boshlanadi?",
              hint: "Eng dastlabki qadam.",
              options: [
                "3 amalli murakkab masalalardan",
                "Rasm va predmetlar asosida og‘zaki sodda masalalar tuzish va yechishdan",
                "X harfli tenglamalardan",
                "Tezlikka doir formulalardan"
              ],
              correct: 1,
              explain: "Barakalla! Ko‘rgazmali predmetlar va og‘zaki nutq eng birinchi poydevordir."
            }
          ]
        },
        {
          id: "2-2",
          code: "2.2-mavzu",
          title: "Sodda va murakkab masalalarni yechishga o‘rgatish",
          icon: "⚙️",
          gameLabel: "Bosqichma-bosqich yechuvchi",
          gameType: "stepSolver",
          theory: {
            lead: "Murakkab masala — bu o‘zaro bog‘langan bir nechta sodda masalalarning birlashmasidir. Uni yechish uchun avval yordamchi savolga javob topiladi.",
            blocks: [
              {
                icon: "🔹",
                title: "Sodda masala usuli",
                text: "Savolga darhol javob berish uchun bitta amal tanlanadi va bajariladi."
              },
              {
                icon: "🔸",
                title: "Murakkab masala usuli",
                text: "Masala mantiqiy qismlarga ajratiladi: 'Avval nimani bilishimiz kerak?' degan savol qo‘yiladi."
              }
            ],
            example: "💡 Yondashuv: Murakkab masalani 'mayda' sodda masalalarga bo‘lib ko‘rsating!"
          },
          problems: [
            {
              title: "1-masala (Sodda masala)",
              text: "Kutubxona javonida 24 ta ertak kitob va 16 ta she’rlar kitobi bor. Javonda jami nechta kitob bor?",
              steps: [
                {
                  prompt: "Qaysi amalni bajaramiz?",
                  options: ["24 + 16 = 40", "24 - 16 = 8", "24 × 2 = 48"],
                  correct: 0
                }
              ],
              finalAnswer: "Javob: 40 ta kitob."
            },
            {
              title: "2-masala (Murakkab masala — 2 amalli)",
              text: "Birinchi bog‘bon 18 tup, ikkinchisi esa undan 6 tup ko‘p ko‘chat ekdi. Ikkala bog‘bon birgalikda jami necha tup ko‘chat ekkan?",
              steps: [
                {
                  prompt: "1-qadam: Avval nimani topamiz?",
                  options: [
                    "Ikkinchi bog‘bon ekkan ko‘chatlarni: 18 + 6 = 24",
                    "Ikkala bog‘bon farqini: 18 - 6 = 12",
                    "Darhol jami ko‘chatni: 18 + 6 = 24"
                  ],
                  correct: 0
                },
                {
                  prompt: "2-qadam: Endi jami ko‘chatlar sonini toping:",
                  options: [
                    "24 - 18 = 6",
                    "18 + 24 = 42",
                    "24 × 2 = 48"
                  ],
                  correct: 1
                }
              ],
              finalAnswer: "Javob: Jami 42 tup ko‘chat."
            }
          ]
        },
        {
          id: "2-3",
          code: "2.3-mavzu",
          title: "Shartni tahlil qilish, reja tuzish va asoslash",
          icon: "🔍",
          gameLabel: "Tahlil detektivi",
          gameType: "quiz",
          theory: {
            lead: "Masala shartini tahlil qilishning ikki asosiy usuli bor: Sintetik usul (ma’lumlardan savolga) va Analitik usul (savoldan ma’lumlarga).",
            blocks: [
              {
                icon: "➡️",
                title: "Sintetik tahlil",
                text: "'Bu ikki sondan nimani topsak bo‘ladi?' — ma’lumlardan savolga qarab yurish."
              },
              {
                icon: "⬅️",
                title: "Analitik tahlil",
                text: "'Asosiy savolga javob berish uchun qaysi ikki sonni bilishimiz kerak?' — savoldan boshlash."
              },
              {
                icon: "🗣️",
                title: "Javobni asoslash",
                text: "Har bir amaldan keyin izoh (tushuntirish) yozish va javobning mantiqiy to‘g‘riligini tekshirish."
              }
            ],
            example: "💡 Analitik savol: 'Jami narxni topish uchun nimalarni bilish kerak? — Bitta daftar narxi va daftarlar sonini!'"
          },
          questions: [
            {
              q: "O‘qituvchi: 'Jami qancha pul sarflanganini bilish uchun bizga qaysi ma’lumotlar kerak?' — Bu qaysi tahlil usuli?",
              hint: "Savoldan ma’lumotlarga qarab ketilmoqda.",
              options: [
                "Analitik tahlil usuli",
                "Mexanik yodlash usuli",
                "Tasodifiy tanlash",
                "Grafik chizish"
              ],
              correct: 0,
              explain: "Ajoyib! Savoldan boshlab zarur ma’lumotlarni aniqlash — analitik tahlil."
            },
            {
              q: "Masala yechimida har bir amal yoniga qisqa izoh yozish (masalan, '24 + 6 = 30 (ta) — 2-kun terilgani') nima uchun kerak?",
              hint: "O‘quvchi nima topganini unutmasligi uchun.",
              options: [
                "Yechim rejasini asoslash va mantiqiy nazorat qilish uchun",
                "Daftarni tezroq to‘ldirish uchun",
                "Faqat chiroyli ko‘rinishi uchun",
                "Keraksiz ortiqcha ish"
              ],
              correct: 0,
              explain: "To‘g‘ri! Izoh yozish o‘quvchining ongli fikrlashini ko‘rsatadi."
            }
          ]
        }
      ]
    },
    {
      id: "bob3",
      badge: "III BOB",
      color: "#f59e0b",
      title: "Arifmetik masalalar yechishda amaliy mashqlar va pedagogik yondashuvlar",
      stages: [
        {
          id: "3-1",
          code: "3.1-mavzu",
          title: "Ko‘rgazmali vositalar, chizma va jadvallar",
          icon: "📊",
          gameLabel: "Kesma chizma ustaxonasi",
          gameType: "barModel",
          theory: {
            lead: "Ko‘rgazmalilik tamoyili boshlang‘ich sinf o‘quvchilarining konkret-obrazli tafakkuriga mos keladi. Kesma chizma (sxema) va jadvallar murakkab bog‘lanishni ko‘zga ko‘rinadigan qiladi.",
            blocks: [
              {
                icon: "📏",
                title: "Kesma chizmalar",
                text: "Miqdorlarni uzunlik kesmalari bilan tasvirlash ('ortiq', 'kam', 'necha marta' munosabatlarini yaqqol ko‘rsatadi)."
              },
              {
                icon: "📋",
                title: "Qisqa yozuv va jadvallar",
                text: "Harakat, xarid va ish unumdorligiga doir masalalarni jadvalga solish yechimni 2 barobar osonlashtiradi."
              }
            ],
            example: "💡 Sinab ko‘ring: Quyidagi amaliy o‘yinda kesma bloklarni o‘zingiz qurib, masalani yeching!"
          },
          barTask: {
            problem: "1-savatda 4 ta olma bor. 2-savatda esa 1-savatdagidan 3 ta ko‘p olma bor. Ikkala savatda jami nechta olma bor?",
            targetA: 4,
            targetB: 7,
            question: "2-savat bloklarini kerakli songa moslang va jami olmalar sonini kiriting:"
          }
        },
        {
          id: "3-2",
          code: "3.2-mavzu",
          title: "Interfaol metodlar va didaktik o‘yinlar",
          icon: "🕹️",
          gameLabel: "Tezkor didaktik arena",
          gameType: "arcade",
          theory: {
            lead: "Didaktik o‘yinlar va interfaol metodlar ('Klaster', 'Zanjir', 'Tezkor hisob', 'Xatoni top') darsni jonlantiradi va o‘quvchilarda sog‘lom raqobat uyg‘otadi.",
            blocks: [
              {
                icon: "⚡",
                title: "Didaktik o‘yin nima?",
                text: "Bu — ta’limiy maqsadni o‘yin qoidalari bilan uyg‘unlashtirgan pedagogik faoliyat turi."
              },
              {
                icon: "🤝",
                title: "Interfaol metodlar",
                text: "Juftlikda va kichik guruhlarda ishlash orqali o‘quvchilar bir-biriga tushuntirishni o‘rganadilar."
              }
            ],
            example: "💡 Hozir siz 30 soniyalik 'Tezkor Matematika' didaktik o‘yinini o‘zingiz sinab ko‘rasiz!"
          }
        },
        {
          id: "3-3",
          code: "3.3-mavzu",
          title: "Mustaqil fikrlashni rivojlantiruvchi topshiriqlar",
          icon: "💡",
          gameLabel: "Mantiqiy laboratoriya",
          gameType: "quiz",
          theory: {
            lead: "O‘quvchilarning ijodiy va mustaqil fikrlashini o‘stirish uchun tayyor masalalarni yechishdan tashqari, masala tuzish, shartni o‘zgartirish va mantiqiy masalalar berish zarur.",
            blocks: [
              {
                icon: "🔄",
                title: "Teskari masala tuzish",
                text: "Berilgan masalaning javobini ma’lum qilib, avvalgi ma’lumlardan birini noma’lumga aylantirish."
              },
              {
                icon: "🧠",
                title: "Nostandart masalalar",
                text: "Shablon formula bilan emas, zukkolik va mantiq bilan yechiladigan qiziqarli topshiriqlar."
              }
            ],
            example: "💡 Mantiqiy misol: 'Stolda 4 ta sham yonib turgan edi. Shamol 1 tasini o‘chirdi. Ertalab stolda nechta sham qoladi?' (Javob: 1 ta, chunki qolgan 3 tasi erib tugaydi!)"
          },
          questions: [
            {
              q: "2 ta bola shaxmatni 2 soat o‘ynadi. Har bir bola necha soatdan o‘ynagan?",
              hint: "Ular bir vaqtda qarama-qarshi o‘ynashgan!",
              options: [
                "1 soatdan",
                "2 soatdan",
                "4 soatdan",
                "3 soatdan"
              ],
              correct: 1,
              explain: "Zukkolik! Ular birga o‘ynagani uchun har biri 2 soatdan o‘ynagan."
            },
            {
              q: "“6 + 4 = 10” yechimga mos keladigan teskari masalani toping:",
              hint: "Yig‘indi ma’lum bo‘lib, qo‘shiluvchilardan biri so‘ralishi kerak.",
              options: [
                "Javonda 10 ta kitob bor edi, 4 tasi olindi. Nechta qoldi?",
                "2 ta kitob 10 so‘m turadi.",
                "6 ta daftar va 4 ta kitob necha pul?",
                "10 × 4 nechiga teng?"
              ],
              correct: 0,
              explain: "Barakalla! 10 - 4 = 6 — teskari masala tuzish mustaqil fikrlashni o‘stiradi."
            },
            {
              q: "Daraxt shoxida 7 ta qush o‘tirgan edi. Ovchi 1 tasini otdi (yoki tosh otdi). Shoxda nechta qush qoldi?",
              hint: "Ovozdan qolgan qushlar nima qiladi?",
              options: [
                "6 ta qush",
                "0 ta (barchasi uchib ketdi)",
                "7 ta qush",
                "1 ta qush"
              ],
              correct: 1,
              explain: "Ajoyib! Nostandart mantiqiy masala — qolgan qushlar qo‘rqib uchib ketadi."
            }
          ]
        }
      ]
    }
  ],

  badges: [
    { id: "first_step", emoji: "🌱", name: "Ilk Qadam", desc: "Birinchi bosqichni yakunladingiz" },
    { id: "bob1_master", emoji: "📘", name: "Nazariya Bilimdoni", desc: "I Bobning barcha bekatlarini tugatdingiz" },
    { id: "bob2_master", emoji: "🎓", name: "Mohir Metodist", desc: "II Bobning barcha bekatlarini tugatdingiz" },
    { id: "bob3_master", emoji: "🕹️", name: "Innovator Pedagog", desc: "III Bobning barcha bekatlarini tugatdingiz" },
    { id: "streak_5", emoji: "🔥", name: "Olovli Seriya", desc: "Ketma-ket 5 ta to‘g‘ri javob berdingiz" },
    { id: "grand_master", emoji: "👑", name: "Arifmetika Qiroli", desc: "Barcha 9 ta bekatni 100% yakunladingiz" }
  ],

  bibliography: [
    "Bikboyeva N.U., Yangiboyeva E.Ya. Boshlang‘ich sinflarda matematika o‘qitish metodikasi. — Toshkent: O‘qituvchi, 2018.",
    "Jumayev M.E., Tadjiyeva Z.G‘. Boshlang‘ich sinflarda matematika o‘qitish metodikasi (OO‘Y uchun darslik). — Toshkent: Fan va texnologiya, 2005.",
    "Jumayev M.E. Matematika o‘qitish metodikasidan praktikum. — Toshkent: O‘qituvchi, 2004.",
    "Azizxodjayeva N.N. Pedagogik texnologiyalar va pedagogik mahorat. — Toshkent: TDPU, 2006.",
    "O‘zbekiston Respublikasi Xalq ta’limi vazirligi. Umumiy o‘rta ta’limning boshlang‘ich sinf (1–4-sinf) Matematika darsliklari. — Toshkent, 2021–2024.",
    "Polya D. Masalani qanday yechish kerak (How to Solve It). — Matematika ta’limi metodikasi klassik qo‘llanmasi.",
    "Ishmuhamedov R., Abduqodirov A., Pardayev A. Ta’limda innovatsion texnologiyalar. — Toshkent: Iste’dod, 2008."
  ]
};
