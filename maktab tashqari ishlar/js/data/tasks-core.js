window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.TasksCore = [
  // ==================== 1. BOSHQARUV MARKAZI (26 ta topshiriq) ====================
  {
    id: 'bosh_01',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Yangi o‘quv yili boshida sinfdan tashqari ishlar yillik rejasini tuzish kerak.',
    question: 'Yillik tarbiyaviy ishlar rejasini tuzishda eng avvalo nimaga asoslanish maqsadga muvofiq?',
    options: [
      'Faqat o‘tgan yilgi rejani sanasini o‘zgartirib ko‘chirishga',
      'O‘quvchilarning yosh xususiyatlari, qiziqishlari va maktabning ustuvor maqsadlariga',
      'Faqat sinf rahbarining bo‘sh vaqtiga',
      'Hech qanday tahlilsiz tasodifiy sanalarni belgilashga'
    ],
    correct: 1,
    explanation: 'Samarali reja o‘quvchilarning ehtiyoji, yosh xususiyati va maktabning tarbiyaviy maqsadlari tahliliga asoslanadi.',
    xp: 12
  },
  {
    id: 'bosh_02',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Bir haftada uchta yirik tadbir ketma-ket to‘g‘ri kelib qoldi.',
    question: 'O‘quvchilar charchab qolmasligi va dars sifatiga ta’sir etmasligi uchun qanday boshqaruv qarori to‘g‘ri?',
    options: [
      'Barcha tadbirlarni bir kunga zichlab o‘tkazish',
      'Tadbirlarni oy davomida mutanosib taqsimlash va ustuvorlarini tanlash',
      'Tadbirlarni butunlay bekor qilish',
      'Faqat bir sinfga barcha yukni yuklash'
    ],
    correct: 1,
    explanation: 'Yuklamani mutanosib taqsimlash o‘quvchilarning darsdagi faolligini ham, tadbir sifatini ham saqlaydi.',
    xp: 12
  },
  {
    id: 'bosh_03',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Maktab miqyosidagi katta tadbir uchun tashkiliy guruh tuzilmoqda.',
    question: 'Tashkiliy guruhda mas’uliyatni taqsimlashning eng samarali usuli qaysi?',
    options: [
      'Barcha vazifani bitta faol o‘quvchiga topshirish',
      'Aniq rollar (boshlovchi, texnik, bezak, tartib) belgilab, har biriga mas’ul biriktirish',
      'Vazifalarni tadbir boshlanishidan 5 daqiqa oldin aytish',
      'Hech kimga aniq vazifa bermaslik'
    ],
    correct: 1,
    explanation: 'Aniq rol va mas’uliyat taqsimoti tartibsizlikning oldini oladi va jamoaviy mas’uliyatni oshiradi.',
    xp: 10
  },
  {
    id: 'bosh_04',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Sinfdan tashqari tadbir yakunlandi.',
    question: 'Tadbir natijasini baholashda qaysi mezon eng muhim hisoblanadi?',
    options: [
      'Faqat olingan fotosuratlar soni',
      'Qo‘yilgan tarbiyaviy maqsadga erishilganligi va o‘quvchilarning faol ishtiroki',
      'Tadbirning qancha vaqt cho‘zilganligi',
      'Faqat zalning to‘lganligi'
    ],
    correct: 1,
    explanation: 'Har bir tadbirning asosiy mezoni — o‘quvchilarda shakllangan ko‘nikma, xulosa va faol ishtirokdir.',
    xp: 10
  },
  {
    id: 'bosh_05',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'O‘quvchilar o‘zini o‘zi boshqarish kengashi yangi loyiha taklif qildi.',
    question: 'Tashabbuskor o‘quvchilarning taklifiga rahbar qanday munosabatda bo‘lishi kerak?',
    options: [
      '“Hali yoshsizlar” deb rad etish',
      'Taklifni tinglab, uni amalga oshirish uchun metodik ko‘mak va yo‘nalish berish',
      'Taklifni o‘z nomidan rasmiylashtirish',
      'E’tiborsiz qoldirish'
    ],
    correct: 1,
    explanation: 'O‘quvchilar tashabbusini qo‘llab-quvvatlash yetakchilik va mustaqil fikrlashni rivojlantiradi.',
    xp: 12
  },
  {
    id: 'bosh_06',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbir smetasi va jihozlar ro‘yxati tuzilmoqda.',
    question: 'Resurslardan oqilona foydalanish uchun qaysi yondashuv ma’qul?',
    options: [
      'Maktabda mavjud jihoz va imkoniyatlarni inventarizatsiya qilib, tejamkor reja tuzish',
      'Har bir tadbir uchun yangi qimmatbaho dekoratsiya sotib olish',
      'Xarajatlarni umuman hisobga olmaslik',
      'O‘quvchilardan majburiy pul yig‘ish'
    ],
    correct: 0,
    explanation: 'Mavjud resurslardan oqilona va ijodiy foydalanish moliyaviy intizom va hamkorlikni ta’minlaydi.',
    xp: 12
  },
  {
    id: 'bosh_07',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Sinf rahbarlari o‘rtasida tajriba almashish uchrashuvi rejalashtirilmoqda.',
    question: 'Uchrashuv amaliy foyda berishi uchun uni qanday shaklda o‘tkazish yaxshi?',
    options: [
      'Faqat uzun ma’ruzalar o‘qish shaklida',
      'Ochiq muloqot, muvaffaqiyatli keyslar tahlili va amaliy mashg‘ulot shaklida',
      'Faqat hisobot yig‘ish shaklida',
      'Ishtirokchilarsiz onlayn hujjat yuborish bilan'
    ],
    correct: 1,
    explanation: 'Interaktiv keys tahlili va amaliy almashinuv pedagoglar malakasini tezroq oshiradi.',
    xp: 10
  },
  {
    id: 'bosh_08',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Maktabda “Faol sinf” tanlovi e’lon qilindi.',
    question: 'Tanlov mezonlari qanday bo‘lishi adolatli?',
    options: [
      'Oldindan barcha uchun ochiq, aniq ball tizimiga ega va o‘quvchilarning sifatli ishtirokiga tayangan',
      'Faqat hakamlarning shaxsiy simpatiyasiga asoslangan',
      'Tanlov oxirida o‘ylab topilgan',
      'Faqat yuqori sinflar g‘olib bo‘ladigan'
    ],
    correct: 0,
    explanation: 'Shaffof va oldindan e’lon qilingan mezonlar sog‘lom raqobat va ishonchni ta’minlaydi.',
    xp: 10
  },
  {
    id: 'bosh_09',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbirga mehmonlar taklif etilmoqda.',
    question: 'Taklifnoma va dastur qachon yuborilishi professional hisoblanadi?',
    options: [
      'Tadbirdan 1 soat oldin',
      'Kamida 5–7 kun oldin aniq vaqt, manzil va maqsad ko‘rsatilgan holda',
      'Tadbir tugagandan keyin',
      'Vaqti noaniq holda og‘zaki aytib qo‘yish'
    ],
    correct: 1,
    explanation: 'Oldindan yuborilgan aniq taklifnoma mehmonlarga tayyorgarlik ko‘rish imkonini beradi.',
    xp: 10
  },
  {
    id: 'bosh_10',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'O‘quvchilarning bo‘sh vaqtini mazmunli tashkil etish bo‘yicha monitoring o‘tkazilmoqda.',
    question: 'Monitoringning asosiy maqsadi nima?',
    options: [
      'Kamchilik topib jazolash',
      'Qamrov darajasini aniqlash, passiv o‘quvchilarni jalb etish va sifatni yaxshilash',
      'Faqat papka to‘ldirish',
      'To‘garaklar sonini sun’iy kamaytirish'
    ],
    correct: 1,
    explanation: 'Monitoring muammoni erta aniqlash va barcha o‘quvchilarni qamrab olishga xizmat qiladi.',
    xp: 12
  },
  {
    id: 'bosh_11',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Bir vaqtning o‘zida 2 ta sinf akt zalini band qilmoqchi.',
    question: 'Bunday to‘qnashuvning oldini olish uchun qaysi vosita eng qulay?',
    options: [
      'Kim birinchi kirsa, o‘sha foydalanishi',
      'Umumiy maktab tadbirlar jadvali va zallarni band qilish kalendarini yuritish',
      'Ikkala tadbirni ham bekor qilish',
      'Sinf rahbarlari o‘zaro tortishib hal qilishi'
    ],
    correct: 1,
    explanation: 'Yagona jadval va kalendar resurslardan to‘qnashuvsiz foydalanishni kafolatlaydi.',
    xp: 10
  },
  {
    id: 'bosh_12',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbir davomida elektr ta’minotida uzilish yuz berdi.',
    question: 'Boshqaruvchi sifatida zaxira reja (Plan B) qanday bo‘lishi kerak?',
    options: [
      'Darhol vahima ko‘tarib tadbirni to‘xtatish',
      'Oldindan tayyorlangan akustik/interaktiv o‘yinlar yoki tabiiy yorug‘likdagi muloqotga o‘tish',
      'O‘quvchilarni qorong‘uda kutishga majburlash',
      'Aybdorni qidirib vaqt o‘tkazish'
    ],
    correct: 1,
    explanation: 'Har bir tadbir ssenariysida texnik nosozliklar uchun zaxira faoliyat ko‘zda tutilishi lozim.',
    xp: 12
  },
  {
    id: 'bosh_13',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Yangi kelgan yosh pedagog sinfdan tashqari ish boshlashda qiynalmoqda.',
    question: 'Unga qanday yordam berish eng samarali?',
    options: [
      'Tajribali ustoz-murabbiy (mentor) biriktirish va tayyor metodik namunalar bilan bo‘lishish',
      'Tanbeh berish',
      'Barcha ishlarni o‘rniga bajarib berish',
      'Hech qanday tadbir bermaslik'
    ],
    correct: 0,
    explanation: 'Mentorlik tizimi yosh kadrlarning kasbiy moslashuvini tezlashtiradi.',
    xp: 10
  },
  {
    id: 'bosh_14',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'O‘quvchilarning ta’til kunlari uchun reja tuzilmoqda.',
    question: 'Ta’til davridagi sinfdan tashqari ishlarning o‘ziga xos jihati nimada?',
    options: [
      'Majburiy dars shaklida bo‘lishi kerak',
      'Ixtiyoriylik, dam olish, sayohat, ijodiy va sport mashg‘ulotlari uyg‘unligida bo‘lishi',
      'Faqat uy vazifasi tekshirishdan iborat bo‘lishi',
      'Ta’tilda hech qanday to‘garak ishlamasligi'
    ],
    correct: 1,
    explanation: 'Ta’til mashg‘ulotlari o‘quvchiga hordiq va ijobiy hissiyot berishi zarur.',
    xp: 10
  },
  {
    id: 'bosh_15',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbir haqida maktab devoriy gazetasi va kanalida xabar berish kerak.',
    question: 'Axborot yoritishda nimalarga e’tibor berish lozim?',
    options: [
      'Faqat rahbarlarning ismini yozishga',
      'O‘quvchilar mehnati, erishilgan natija va ijobiy tarbiyaviy xulosani ko‘rsatishga',
      'Faqat rasmlarni izohsiz tashlashga',
      'Kamchiliklarni masxara qilib yozishga'
    ],
    correct: 1,
    explanation: 'O‘quvchilar mehnatini e’tirof etish ularning motivatsiyasini oshiradi.',
    xp: 10
  },
  {
    id: 'bosh_16',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Maktabda 5 ta muhim tashabbus doirasida haftalik o‘tkazilmoqda.',
    question: 'Haftalikni samarali tashkil etish uchun kunlar qanday taqsimlanadi?',
    options: [
      'Har bir kun alohida yo‘nalishga (san’at, sport, IT, kitobxonlik, kasb-hunar) bag‘ishlanadi',
      'Barcha kunlar faqat bir xil ma’ruza o‘qiladi',
      'Faqat bir sinf qatnashadi',
      'Rejasiz o‘tkaziladi'
    ],
    correct: 0,
    explanation: 'Mavzuli kunlar barcha yo‘nalishlardagi o‘quvchilarni qamrab olish imkonini beradi.',
    xp: 12
  },
  {
    id: 'bosh_17',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbirga tayyorgarlik jarayonida muddat (dedlayn) yaqinlashmoqda.',
    question: 'Ishlar o‘z vaqtida bitishi uchun qaysi boshqaruv usuli foydali?',
    options: [
      'Oxirgi kechagacha kutish',
      'Oraliq nazorat nuqtalarini (kontrol tekshiruv) belgilash',
      'Vazifani doimiy kechiktirish',
      'Hujjatlarni tadbirdan keyin yozish'
    ],
    correct: 1,
    explanation: 'Oraliq nazorat nuqtalari xatolarni vaqtida tuzatishga yordam beradi.',
    xp: 10
  },
  {
    id: 'bosh_18',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'O‘quvchilar o‘rtasida so‘rovnoma o‘tkazildi.',
    question: 'So‘rovnoma natijalaridan qanday foydalanish kerak?',
    options: [
      'Arxivga tashlab qo‘yish',
      'O‘quvchilar eng ko‘p qiziqqan mavzular bo‘yicha yangi to‘garak va tadbirlar ochish',
      'Natijalarni o‘quvchilarga qarshi ishlatish',
      'Faqat qog‘oz uchun saqlash'
    ],
    correct: 1,
    explanation: 'Teskari aloqa (feedback) tahlili tadbirlarni o‘quvchilar uchun jozibador qiladi.',
    xp: 10
  },
  {
    id: 'bosh_19',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Sinfdan tashqari ishlar bo‘yicha chorak yakunlanmoqda.',
    question: 'Choraklik tahlilda nima aks etishi shart?',
    options: [
      'Qancha qog‘oz sarflangani',
      'Rejalashtirilgan va bajarilgan ishlar qiyosi, muammolar va keyingi chorak takliflari',
      'Faqat g‘olib sinflar ro‘yxati',
      'Hech qanday xulosa yozmaslik'
    ],
    correct: 1,
    explanation: 'Tizimli tahlil keyingi davr ishlarini sifat jihatidan yaxshilaydi.',
    xp: 12
  },
  {
    id: 'bosh_20',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Imkoniyati cheklangan o‘quvchi ham tadbirda qatnashish istagini bildirdi.',
    question: 'Inklyuziv yondashuvga ko‘ra qanday yo‘l tutish to‘g‘ri?',
    options: [
      '“Sizga qiyin bo‘ladi” deb chetlatish',
      'Uning imkoniyatiga mos qulay sharoit va rol yaratib, teng ishtirokini ta’minlash',
      'Faqat tomoshabin qilib o‘tqazish',
      'Tadbirga umuman chaqirmaslik'
    ],
    correct: 1,
    explanation: 'Inklyuziv ta’lim har bir bolaning teng huquqli ishtiroki va qadr-qimmatini ta’minlaydi.',
    xp: 12
  },
  {
    id: 'bosh_21',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbir ssenariysini tasdiqlash bosqichidasiz.',
    question: 'Ssenariyda qaysi jihat alohida tekshirilishi kerak?',
    options: [
      'Faqat shriftning chiroyliligi',
      'Vaqti (reglament), tarbiyaviy mazmuni, yoshga mosligi va xavfsizligi',
      'Matnning iloji boricha uzunligi',
      'Faqat musiqa balandligi'
    ],
    correct: 1,
    explanation: 'Reglament, mazmun va yoshga moslik tadbirning muvaffaqiyatli o‘tishini belgilaydi.',
    xp: 10
  },
  {
    id: 'bosh_22',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Maktabda turli millat vakillari tahsil oladi.',
    question: 'Madaniy tadbirlarni rejalashtirishda qaysi tamoyil ustuvor?',
    options: [
      'Bag‘rikenglik, barcha madaniyatlarga hurmat va do‘stlik g‘oyasi',
      'Faqat bitta guruhni ustun qo‘yish',
      'Madaniy tadbirlardan voz kechish',
      'Guruhlarni bir-biridan ajratish'
    ],
    correct: 0,
    explanation: 'Bag‘rikenglik va o‘zaro hurmat maktabda sog‘lom ijtimoiy muhit yaratadi.',
    xp: 10
  },
  {
    id: 'bosh_23',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Ko‘ngillilar (volontyorlar) klubi tashkil etilmoqda.',
    question: 'Volontyorlik faoliyatining asosiy tamoyili nima?',
    options: [
      'Majburiy jalb qilish',
      'Ixtiyoriylik, beg‘araz yordam va ijtimoiy foydali tashabbus',
      'Faqat baho uchun ishlash',
      'Moddiy manfaat talab qilish'
    ],
    correct: 1,
    explanation: 'Volontyorlik ixtiyoriy va samimiy ijtimoiy faollikka asoslanadi.',
    xp: 10
  },
  {
    id: 'bosh_24',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Tadbir boshlanishidan 15 daqiqa oldin asosiy boshlovchi betob bo‘lib qoldi.',
    question: 'Bunday holatga oldindan qanday tayyorgarlik ko‘rilgan bo‘lishi kerak?',
    options: [
      'Hech qanday tayyorgarlik kerak emas',
      'Har bir asosiy rol uchun zaxira (dublyor) o‘quvchi tayyorlab qo‘yilishi',
      'Tadbirni bekor qilish',
      'Tomoshabinlardan birovni chiqarib qo‘yish'
    ],
    correct: 1,
    explanation: 'Dublyor tayyorlash favqulodda vaziyatlarda tadbirni uzluksiz davom ettirish imkonini beradi.',
    xp: 12
  },
  {
    id: 'bosh_25',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'O‘quvchilarning loyiha ishlarini baholash komissiyasi tuzilmoqda.',
    question: 'Komissiya tarkibiga kimlarni kiritish obyektivlikni oshiradi?',
    options: [
      'Faqat bitta o‘qituvchini',
      'Turli fan o‘qituvchilari, psixolog va yuqori sinf sardorlari vakilini',
      'Faqat tadbir tashkilotchisining o‘zini',
      'Loyiha mualliflarining yaqin do‘stlarini'
    ],
    correct: 1,
    explanation: 'Turli vakillardan iborat hay’at xolislik va ko‘p qirrali baholashni ta’minlaydi.',
    xp: 10
  },
  {
    id: 'bosh_26',
    zoneId: 'boshqaruv',
    zoneTitle: 'Boshqaruv markazi',
    context: 'Maktabda raqamli xavfsizlik haftaligi o‘tkazilmoqda.',
    question: 'O‘quvchilar bilan qaysi mavzuda suhbat o‘tkazish eng dolzarb?',
    options: [
      'Internetdan umuman foydalanmaslik',
      'Shaxsiy ma’lumotlarni himoyalash, kiberbullingdan saqlanish va foydali manbalarni tanlash',
      'Faqat o‘yinlar ro‘yxatini tuzish',
      'Parollarni hammaga aytish'
    ],
    correct: 1,
    explanation: 'Mediasavodxonlik va kiberxavfsizlik zamonaviy tarbiyaning muhim qismidir.',
    xp: 12
  },

  // ==================== 2. TO‘GARAKLAR SAROYI (26 ta topshiriq) ====================
  {
    id: 'tog_01',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: '7-sinf o‘quvchisi darslarda jim o‘tiradi, lekin tanaffusda daftariga doim rasmlar chizadi.',
    question: 'Bu o‘quvchini qaysi to‘garakka taklif qilish eng to‘g‘ri?',
    options: [
      'Boks to‘garagiga',
      'Tasviriy san’at va grafik dizayn to‘garagiga',
      'Majburan notiqlik to‘garagiga',
      'Hech qaysi to‘garakka chaqirmaslik'
    ],
    correct: 1,
    explanation: 'O‘quvchining tabiiy qiziqishiga mos to‘garak uning iqtidorini ochadi va ijtimoiylashuvini kuchaytiradi.',
    xp: 10
  },
  {
    id: 'tog_02',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'O‘quvchi bir vaqtning o‘zida 5 ta to‘garakka yozilib oldi va darslarni o‘zlashtira olmayapti.',
    question: 'Pedagogik maslahat qanday bo‘lishi kerak?',
    options: [
      'Barcha to‘garaklardan haydash',
      'O‘quvchi bilan suhbatlashib, 1–2 ta asosiy qiziqishiga mos to‘garakni tanlashga yordam berish',
      'Yana 2 ta to‘garak qo‘shish',
      'E’tibor bermaslik'
    ],
    correct: 1,
    explanation: 'Haddan tashqari yuklama charchoqqa olib keladi; sifatli 1–2 yo‘nalish ko‘proq samara beradi.',
    xp: 12
  },
  {
    id: 'tog_03',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak mashg‘ulotiga o‘quvchilar qiziqishi pasayib, qatnashuvchilar kamaymoqda.',
    question: 'Rahbar vaziyatni o‘nglash uchun nima qilishi kerak?',
    options: [
      'Qatnashmaganlarni jazolash',
      'Mashg‘ulot metodikasini yangilab, amaliy loyihalar, o‘yinlar va ko‘rgazmalar qo‘shish',
      'To‘garakni yopib qo‘yish',
      'Faqat davomat daftarini to‘ldirib yurish'
    ],
    correct: 1,
    explanation: 'To‘garak maktab darsining takrori emas, balki ijodiy va amaliy makon bo‘lishi lozim.',
    xp: 12
  },
  {
    id: 'tog_04',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Yangi o‘quv yilida to‘garaklar yarmarkasi tashkil etilmoqda.',
    question: 'Yarmarkaning asosiy maqsadi nima?',
    options: [
      'O‘quvchilarga to‘garaklar imkoniyatini jonli ko‘rsatib, ongli tanlov qilishga yordam berish',
      'Faqat hisobot uchun rasm tushish',
      'O‘quvchilarni ro‘yxatga majburlab yozish',
      'Eski jihozlarni sotish'
    ],
    correct: 0,
    explanation: 'Jonli taqdimot va mahorat darslari o‘quvchida haqiqiy qiziqish uyg‘otadi.',
    xp: 10
  },
  {
    id: 'tog_05',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Robototexnika to‘garagida qiz bolalar soni juda kam.',
    question: 'Gender stereotiplarini kamaytirish va qizlarni ham jalb qilish uchun nima qilish mumkin?',
    options: [
      'Qizlar uchun alohida taqiq qo‘yish',
      'Muvaffaqiyatli ayol muhandislar haqida taqdimot va qizlar uchun ochiq sinov darsi o‘tkazish',
      '“Bu o‘g‘il bolalar ishi” deyish',
      'Hech narsa qilmaslik'
    ],
    correct: 1,
    explanation: 'Namuna va ochiq sinov darslari barcha o‘quvchilarga teng imkoniyat eshigini ochadi.',
    xp: 12
  },
  {
    id: 'tog_06',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'O‘quvchi texnikaga qiziqadi, lekin matematikadan biroz qiynaladi.',
    question: 'Uni modellashtirish to‘garagiga qabul qilish kerakmi?',
    options: [
      'Yo‘q, faqat a’lochilar qabul qilinadi',
      'Ha, amaliy to‘garak uning matematikaga bo‘lgan qiziqishini ham oshirishi mumkin',
      'Faqat sinovdan o‘tsa qabul qilinadi',
      'Unga to‘garak mumkin emas'
    ],
    correct: 1,
    explanation: 'To‘garaklar iqtidorni kashf etish va o‘quvchini o‘ziga ishonchini oshirish vositasidir.',
    xp: 12
  },
  {
    id: 'tog_07',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak a’zolari yarim yil davomida yaxshi ishlar tayyorlashdi.',
    question: 'Ularning mehnatini qanday rag‘batlantirish eng ta’sirchan?',
    options: [
      'Ishlarni shkafga solib qo‘yish',
      'Maktab ko‘rgazmasi va ota-onalar oldida taqdimot tashkil etish',
      'Faqat og‘zaki “yaxshi” deb qo‘yish',
      'Keyingi yilga qoldirish'
    ],
    correct: 1,
    explanation: 'Ommaviy e’tirof va ko‘rgazma o‘quvchida faxr va davom ettirish istagini uyg‘otadi.',
    xp: 10
  },
  {
    id: 'tog_08',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak jadvali darsdan keyin darhol boshlanadigan qilib qo‘yilgan.',
    question: 'O‘quvchilarning fiziologik holatini hisobga olganda nima yetishmayapti?',
    options: [
      'Tanaffus va ovqatlanish/dam olish uchun kamida 20–30 daqiqalik oraliq vaqt',
      'Darhol nazorat ishi olish',
      'Mashg‘ulotni 3 soat qilish',
      'Hech narsa'
    ],
    correct: 0,
    explanation: 'Dars va to‘garak orasidagi tanaffus o‘quvchi miyasining dam olishi uchun zarur.',
    xp: 12
  },
  {
    id: 'tog_09',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Sinfda giperfaol (juda harakatchan) o‘quvchi bor.',
    question: 'Uning energiyasini ijobiy yo‘naltirish uchun qaysi to‘garak mos?',
    options: [
      'Uzoq vaqt jim o‘tirishni talab qiluvchi to‘garak',
      'Sport, harakatli o‘yinlar yoki teatr/sahna to‘garagi',
      'Hech qanday to‘garakka qo‘ymaslik',
      'Jazo tariqasida qo‘shimcha ko‘chirib yozish'
    ],
    correct: 1,
    explanation: 'Harakatli va ijodiy to‘garaklar giperfaol bolalarning energiyasini foydali yo‘naltiradi.',
    xp: 10
  },
  {
    id: 'tog_10',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak rahbari har mashg‘ulotda faqat tayyor ma’ruza o‘qiydi.',
    question: 'Bu to‘garakning qaysi asosiy tamoyiliga zid?',
    options: [
      'Faollik, amaliylik va ijodiy hamkorlik tamoyiliga',
      'Intizom tamoyiliga',
      'Hujjat yuritish tamoyiliga',
      'Vaqt tejash tamoyiliga'
    ],
    correct: 0,
    explanation: 'To‘garakda o‘quvchi tinglovchi emas, bevosita yaratuvchi va ijrochi bo‘lishi kerak.',
    xp: 10
  },
  {
    id: 'tog_11',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Maktabda “Yosh jurnalistlar” to‘garagi ochildi.',
    question: 'Ular uchun ilk amaliy loyiha sifatida nima taklif qilish yaxshi?',
    options: [
      'Maktab hayoti va ustozlar haqida kichik intervyular hamda devoriy gazeta tayyorlash',
      'Faqat imlo qoidalarini yodlash',
      'Boshqa maktablarni tanqid qilish',
      'Hech narsa yozmaslik'
    ],
    correct: 0,
    explanation: 'Real maktab hayoti haqida material tayyorlash kasbiy ko‘nikmani tez shakllantiradi.',
    xp: 10
  },
  {
    id: 'tog_12',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'O‘quvchi to‘garakni yil o‘rtasida boshqasiga almashtirmoqchi.',
    question: 'Qanday yo‘l tutish pedagogik jihatdan to‘g‘ri?',
    options: [
      'Taqiqlash va yil oxirigacha majburlash',
      'Sababini o‘rganib, o‘zini boshqa yo‘nalishda sinab ko‘rishiga ruxsat berish',
      'Ikki to‘garakdan ham chiqarish',
      'Ota-onasiga jarima solish'
    ],
    correct: 1,
    explanation: 'O‘smirlik davrida qiziqishlar o‘zgarishi tabiiy; izlanishga imkon berish muhim.',
    xp: 10
  },
  {
    id: 'tog_13',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Chet tili to‘garagida o‘quvchilar gapirishga tortinmoqda.',
    question: 'Nutqiy to‘siqni yengish uchun qanday usul qo‘llash kerak?',
    options: [
      'Har bir xato uchun tanbeh berish',
      'Rolli o‘yinlar, juftlikda suhbat va xatoga do‘stona munosabat muhitini yaratish',
      'Faqat grammatika yozdirish',
      'Gapirmaganlarni chiqarib yuborish'
    ],
    correct: 1,
    explanation: 'Psixologik xavfsiz muhit va o‘yin elementlari til o‘rganishdagi qo‘rquvni yo‘qotadi.',
    xp: 12
  },
  {
    id: 'tog_14',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garakda turli yoshdagi (6- va 9-sinf) o‘quvchilar qatnashmoqda.',
    question: 'Mashg‘ulotni qanday tashkil etish samarali?',
    options: [
      'Kichiklarni e’tibordan chetda qoldirish',
      'Tabiiy murabbiylik (katta kichikka yordam berishi) va tabaqalashtirilgan topshiriqlar berish',
      'Hammaga bir xil murakkab vazifa berish',
      'Kichiklarni haydash'
    ],
    correct: 1,
    explanation: 'Tabaqalashtirilgan vazifa va o‘zaro yordam turli yoshli guruhda hamkorlikni kuchaytiradi.',
    xp: 12
  },
  {
    id: 'tog_15',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Shaxmat to‘garagi uchun xona tanlanmoqda.',
    question: 'Qaysi sharoit eng muhim?',
    options: [
      'Shovqinli sport zalining bir burchagi',
      'Tinch, yorug‘ va diqqatni jamlashga qulay xona',
      'Oshxona yonidagi yo‘lak',
      'Qorong‘u omborxona'
    ],
    correct: 1,
    explanation: 'Aqliy mashg‘ulotlar uchun tinch va yorug‘ muhit zarur.',
    xp: 10
  },
  {
    id: 'tog_16',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Pazandachilik yoki hunarmandchilik to‘garagida asboblar ishlatiladi.',
    question: 'Birinchi mashg‘ulot nimadan boshlanishi shart?',
    options: [
      'Darhol murakkab buyum yasashdan',
      'Texnika xavfsizligi va sanitariya qoidalari bilan tanishtirishdan',
      'Baholashdan',
      'Hisobot yozishdan'
    ],
    correct: 1,
    explanation: 'Amaliy to‘garaklarda xavfsizlik texnikasi birinchi o‘rinda turadi.',
    xp: 10
  },
  {
    id: 'tog_17',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'O‘quvchi musiqaga qiziqadi, lekin uyida cholg‘u asbobi yo‘q.',
    question: 'To‘garak rahbari qanday yordam bera oladi?',
    options: [
      'Asbob sotib olmaguncha qabul qilmaslik',
      'Maktab asboblaridan mashg‘ulot va tanaffus paytida foydalanish jadvalini tuzib berish',
      'Boshqa to‘garakka majburlash',
      'E’tibor bermaslik'
    ],
    correct: 1,
    explanation: 'Maktab resurslaridan adolatli foydalanish ijtimoiy tenglikni ta’minlaydi.',
    xp: 12
  },
  {
    id: 'tog_18',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak mashg‘ulotida o‘quvchilar loyihasi muvaffaqiyatsiz chiqdi.',
    question: 'Rahbarning to‘g‘ri reaksiyasi qanday bo‘ladi?',
    options: [
      '“Qo‘lingizdan kelmaydi” deb tanbeh berish',
      'Xatoni birga tahlil qilib, sababini topish va qayta urinishga ruhlantirish',
      'Loyihani o‘zi yasab berish',
      'Boshqalar oldida kulgi qilish'
    ],
    correct: 1,
    explanation: 'Xato — o‘rganish jarayonining tabiiy qismi; tahlil o‘quvchini chidamli qiladi.',
    xp: 12
  },
  {
    id: 'tog_19',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Maktabda kasbga yo‘naltirish to‘garagi ochilmoqda.',
    question: 'Qaysi faoliyat o‘quvchilarga kasb tanlashda ko‘proq yordam beradi?',
    options: [
      'Faqat kasblar ro‘yxatini yodlash',
      'Turli soha mutaxassislari bilan uchrashuvlar va amaliy sinov mashg‘ulotlari',
      'Faqat test yechish',
      'O‘qituvchi xohlagan kasbni aytib berishi'
    ],
    correct: 1,
    explanation: 'Jonli muloqot va amaliy sinov kasb haqida real tasavvur beradi.',
    xp: 10
  },
  {
    id: 'tog_20',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak dasturi tuzilmoqda.',
    question: 'Dasturning davomiyligi va mavzulari nimaga mos bo‘lishi kerak?',
    options: [
      'Oddiydan murakkabga tamoyili va o‘quvchilarning yosh imkoniyatiga',
      'Tasodifiy mavzularga',
      'Oliy o‘quv yurti dasturiga aynan',
      'Faqat nazariy ma’ruzalarga'
    ],
    correct: 0,
    explanation: 'Oddiydan murakkabga borish o‘quvchida muvaffaqiyat hissini saqlaydi.',
    xp: 10
  },
  {
    id: 'tog_21',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'O‘quvchi do‘stlari bilan birga bo‘lish uchungina to‘garakka yozildi.',
    question: 'Uni haqiqiy faoliyatga qanday jalb qilish mumkin?',
    options: [
      'Do‘stlaridan ajratib qo‘yish',
      'Juftlik va kichik guruhli qiziqarli topshiriqlar berib, o‘z rolini topishiga yordam berish',
      'Ro‘yxatdan o‘chirish',
      'Jazolash'
    ],
    correct: 1,
    explanation: 'Ijtimoiy motivatsiyani asta-sekin qiziqishga aylantirish mumkin.',
    xp: 10
  },
  {
    id: 'tog_22',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Matematika olimpiadasi to‘garagida faqat kuchli o‘quvchilar qolgan.',
    question: 'Qolgan o‘quvchilar ham mantiqiy fikrlashini rivojlantirishi uchun nima qilish kerak?',
    options: [
      'Qiziqarli mantiqiy o‘yinlar va hayotiy masalalar klubini alohida ochish',
      'Boshqalarga ruxsat bermaslik',
      'To‘garakni yopish',
      'Faqat test berish'
    ],
    correct: 0,
    explanation: 'Qiziqarli matematika klubi kengroq o‘quvchilar qatlamini jalb etadi.',
    xp: 10
  },
  {
    id: 'tog_23',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'To‘garak rahbari o‘quvchilarning davomatini qanday nazorat qilishi ma’qul?',
    options: [
      'Elektron yoki qog‘oz jurnalda aniq yuritish va sababsiz qoldirganda do‘stona xabar olish',
      'Umuman yozmaslik',
      'Kelmaganlarga dars bahosini pasaytirish',
      'O‘ylab topilgan raqamlar yozish'
    ],
    correct: 0,
    explanation: 'To‘g‘ri hisobdorlik va samimiy e’tibor intizomni mustahkamlaydi.',
    xp: 10
  },
  {
    id: 'tog_24',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Axborot texnologiyalari to‘garagida o‘quvchilar o‘yin o‘ynashni xohlashyapti.',
    question: 'Bu istakni qanday foydali tomonga burish mumkin?',
    options: [
      'Kompyuterlarni o‘chirib qo‘yish',
      'O‘yin o‘ynash o‘rniga o‘zlarining kichik ta’limiy o‘yinini yaratishni (Scratch/JS) o‘rgatish',
      'Butun dars o‘yin o‘ynatish',
      'To‘garakdan chiqarish'
    ],
    correct: 1,
    explanation: 'Iste’molchilikdan yaratuvchilikka o‘tkazish IT to‘garagining eng yaxshi natijasidir.',
    xp: 12
  },
  {
    id: 'tog_25',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'Yil oxirida to‘garaklar hisobot konserti va ko‘rgazmasi o‘tkazilmoqda.',
    question: 'Kimlarni taklif qilish eng katta samara beradi?',
    options: [
      'Faqat direktor o‘rinbosarini',
      'Ota-onalar, boshqa sinf o‘quvchilari va mahalla faollarini',
      'Hech kimni chaqirmaslik',
      'Faqat to‘garak rahbarlarini'
    ],
    correct: 1,
    explanation: 'Ota-onalar va tengdoshlar oldidagi chiqish to‘garak nufuzini oshiradi.',
    xp: 10
  },
  {
    id: 'tog_26',
    zoneId: 'togaraklar',
    zoneTitle: 'To‘garaklar saroyi',
    context: 'O‘quvchi she’r yozishga qiziqadi, lekin ko‘rsatishdan uyaladi.',
    question: 'Uni qanday qo‘llab-quvvatlash kerak?',
    options: [
      'Majburlab sahnaga chiqarish',
      'Avval yakka tartibda o‘qib, ijobiy fikr bildirish va kichik davrada o‘qishga taklif etish',
      '“Bu yaxshi emas” deb qaytarish',
      'She’rini ruxsatsiz hammaga o‘qib berish'
    ],
    correct: 1,
    explanation: 'Nozik ijodkor o‘quvchiga ehtiyotkor va iliq munosabat zarur.',
    xp: 12
  },

  // ==================== 3. TARBIYA VA PSIXOLOGIYA XONASI (26 ta topshiriq) ====================
  {
    id: 'psi_01',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Tadbirga tayyorgarlik paytida ikki o‘quvchi bosh rol uchun tortishib qoldi.',
    question: 'Pedagog sifatida nizoni qanday hal qilish eng to‘g‘ri?',
    options: [
      'Ikkalasini ham roldan chetlatish',
      'Har ikkisining kuchli tomonini ko‘rsatib, qo‘shimcha muhim rol yaratish yoki ikki tarkib (dublyor) tashkil etish',
      'Ovozini baland ko‘targaniga rol berish',
      'Qur’a tashlab, yutqazganiga e’tibor bermaslik'
    ],
    correct: 1,
    explanation: 'Konstruktiv yondashuv har ikki o‘quvchining o‘zini qadrli his qilishini ta’minlaydi.',
    xp: 12
  },
  {
    id: 'psi_02',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Bir o‘quvchi sinf tadbirlarida umuman qatnashmaydi va chetda turadi.',
    question: 'Uni jamoaga qo‘shishning eng nozik va samarali usuli qaysi?',
    options: [
      'Sinf oldida “Nega hech narsa qilmaysan?” deb uyaltirish',
      'Yakka suhbatda qiziqishini bilib, sahna ortidagi mas’uliyatli (masalan, musiqa/texnika) vazifadan boshlash',
      'Bahosini pasaytirish bilan qo‘rqitish',
      'Umuman tegmaslik'
    ],
    correct: 1,
    explanation: 'Tortinchoq o‘quvchini bosqichma-bosqich, o‘ziga qulay vazifa orqali jamoaga jalb qilish samarali.',
    xp: 12
  },
  {
    id: 'psi_03',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Musobaqada sinf jamoasi mag‘lub bo‘ldi, o‘quvchilar ruhan tushkunlikda.',
    question: 'Ustozning birinchi gapi qanday bo‘lishi kerak?',
    options: [
      '“Sharmanda qildingiz!” deyish',
      'Harakat va jamoaviylik uchun minnatdorlik bildirib, tajriba sifatida xulosa chiqarishga undash',
      'Aybdor o‘quvchini ajratib ko‘rsatish',
      'Boshqa musobaqaga chiqmaslikni aytish'
    ],
    correct: 1,
    explanation: 'Mag‘lubiyatdan keyingi qo‘llab-quvvatlash psixologik chidamlilikni shakllantiradi.',
    xp: 12
  },
  {
    id: 'psi_04',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Sinfda bir o‘quvchini tengdoshlari laqab qo‘yib masxara qilmoqda (bulling belgilari).',
    question: 'Zudlik bilan qanday chora ko‘rish lozim?',
    options: [
      '“Bolalar o‘zaro hazillashyapti” deb e’tibor bermaslik',
      'Jabrlanuvchini himoya qilish, psixolog bilan hamkorlikda yakka va guruhiy tarbiyaviy suhbat o‘tkazish',
      'Jabrlanuvchini boshqa sinfga o‘tkazib qo‘yish',
      'Hammaning oldida urishish'
    ],
    correct: 1,
    explanation: 'Bullingga nisbatan murosasiz, ammo tizimli psixologik-pedagogik yondashuv zarur.',
    xp: 15
  },
  {
    id: 'psi_05',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi sahnaga chiqishdan oldin qattiq hayajonlanib, matnini unutib qo‘yishdan qo‘rqmoqda.',
    question: 'Unga qanday yordam berish mumkin?',
    options: [
      '“Unutsang hamma kuladi” deyish',
      'Chuqur nafas olish mashqini bajartirish, dalda berish va tayanch kartochka tayyorlab qo‘yish',
      'Boshqa birovga almashtirish',
      'E’tibor bermaslik'
    ],
    correct: 1,
    explanation: 'Tinchlantirish va kichik tayanch (kartochka) o‘quvchida ishonch uyg‘otadi.',
    xp: 10
  },
  {
    id: 'psi_06',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Ikki sinf o‘rtasidagi futbol o‘yinidan keyin bahs kelib chiqdi.',
    question: 'Yarashtirish va sport madaniyatini singdirish uchun nima qilish kerak?',
    options: [
      'Har ikki jamoa sardorlari bilan vaziyatni xolis muhokama qilib, o‘zaro qo‘l siqishish marosimini o‘tkazish',
      'Futbol o‘ynashni taqiqlash',
      'Faqat bitta sinfni jazolash',
      'Ota-onalarni chaqirib janjal qilish'
    ],
    correct: 0,
    explanation: 'Adolatli muhokama va sport odobi nizoni ijobiy yakunlashga yordam beradi.',
    xp: 12
  },
  {
    id: 'psi_07',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi doimiy ravishda tadbirga kechikib keladi.',
    question: 'Tanbeh berishdan oldin nima qilish to‘g‘ri?',
    options: [
      'Darhol haydash',
      'Kechikish sababini (oila, masofa, vaqt taqsimoti) yakka suhbatda aniqlash',
      'Sinf oldida izza qilish',
      'Hech narsa demaslik'
    ],
    correct: 1,
    explanation: 'Sababni bilmasdan jazolash muammoni hal qilmaydi, aksincha begonalashuvga olib keladi.',
    xp: 10
  },
  {
    id: 'psi_08',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Sinf sardori o‘z vazifasidan foydalanib, boshqa o‘quvchilarga buyruqbozlik qilmoqda.',
    question: 'Sardor bilan qanday suhbat o‘tkazish lozim?',
    options: [
      'Haqiqiy yetakchilik buyruq berish emas, balki namuna bo‘lish va jamoani eshitish ekanini tushuntirish',
      'Uni qo‘llab-quvvatlash',
      'Sardorlikni butunlay bekor qilish',
      'Boshqalarga unga bo‘ysunishni aytish'
    ],
    correct: 0,
    explanation: 'Demokratik yetakchilik madaniyatini o‘rgatish sardorlik institutining asosidir.',
    xp: 12
  },
  {
    id: 'psi_09',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘smir yoshdagi o‘quvchi o‘qituvchining taklifiga keskin norozilik bildirdi.',
    question: 'Pedagogik takt nuqtai nazaridan qanday javob qaytarish kerak?',
    options: [
      'Baland ovozda javob qaytarish',
      'Xotirjamlikni saqlab, uning fikrini tinglash va dars/tadbirdan so‘ng xotirjam muhokama qilish',
      'Sinfdan chiqarib yuborish',
      'Ota-onasiga shikoyat qilish'
    ],
    correct: 1,
    explanation: 'O‘qituvchining bosiqligi ziddiyatning avj olishini to‘xtatadi.',
    xp: 12
  },
  {
    id: 'psi_10',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Sinfda guruhbozlik (klasterlarga bo‘linish) kuchayib ketdi.',
    question: 'Sinf jamoasini jipslashtirish uchun qaysi mashg‘ulot eng foydali?',
    options: [
      'Aralash tarkibli kichik jamoalarda umumiy ijodiy loyiha (kvest yoki timbilding) o‘tkazish',
      'Guruhlarni bir-biri bilan raqobatlantirish',
      'Sinfni ikkiga bo‘lib qo‘yish',
      'Faqat yakka tartibdagi test o‘tkazish'
    ],
    correct: 0,
    explanation: 'Umumiy maqsad va aralash jamoalar o‘quvchilar o‘rtasidagi sun’iy to‘siqlarni olib tashlaydi.',
    xp: 12
  },
  {
    id: 'psi_11',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi kichik muvaffaqiyatga erishdi, lekin o‘zini boshqalardan past sanaydi.',
    question: 'O‘ziga bo‘lgan ishonchni oshirish uchun qanday maqtov turi samarali?',
    options: [
      'Umumiy “yaxshi” deyish',
      'Aniq mehnatini va kuchli jihatini ta’kidlab e’tirof etish (“Matnni juda ta’sirli tahlil qilding”)',
      'Haddan tashqari osmonga ko‘tarish',
      'Maqtamaslik'
    ],
    correct: 1,
    explanation: 'Aniq va samimiy e’tirof o‘quvchiga o‘z kuchini anglashga yordam beradi.',
    xp: 10
  },
  {
    id: 'psi_12',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Tadbirda texnik xato tufayli musiqa uzilib qoldi va zalda kulgi ko‘tarildi.',
    question: 'Sahna madaniyati bo‘yicha o‘quvchilarga qanday yo‘l-yo‘riq berilgan bo‘lishi kerak?',
    options: [
      'Sahnadan yig‘lab chiqib ketish',
      'Tabassum bilan vaziyatni hazilga burib, pauzani to‘ldirish va davom etish',
      'Zalga qarab baqirish',
      'Texnik xodimni ayblash'
    ],
    correct: 1,
    explanation: 'Vaziyatdan chiroyli chiqib ketish sahna madaniyati va o‘zini tuta bilish belgisidir.',
    xp: 10
  },
  {
    id: 'psi_13',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi ijtimoiy tarmoqlarda ko‘p vaqt o‘tkazib, real muloqotdan qochmoqda.',
    question: 'Uni real hayotiy faollikka qanday qaytarish mumkin?',
    options: [
      'Telefonini tortib olish',
      'Uning raqamli qiziqishini maktab media klubi yoki foto/video loyihasiga yo‘naltirish',
      'Sinfda masxara qilish',
      'Hech narsa qilmaslik'
    ],
    correct: 1,
    explanation: 'Qiziqishini ijtimoiy foydali loyihaga bog‘lash orqali real muloqotga olib kirish mumkin.',
    xp: 12
  },
  {
    id: 'psi_14',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Tarbiyaviy soat mavzusi: “Halollik va mas’uliyat”.',
    question: 'O‘smirlar uchun eng ta’sirli usul qaysi?',
    options: [
      'Faqat nasihat o‘qib berish',
      'Hayotiy dilemmalar (vaziyatlar) muhokamasi va rolli o‘yinlar',
      'Qoidalarni ko‘chirib yozdirish',
      'Tekshiruv daftari tutish'
    ],
    correct: 1,
    explanation: 'Axloqiy dilemmalar muhokamasi o‘quvchini mustaqil fikrlash va tanlov qilishga o‘rgatadi.',
    xp: 12
  },
  {
    id: 'psi_15',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Yangi kelgan o‘quvchi sinfga moslasha olmayapti.',
    question: 'Adaptatsiya jarayonini tezlashtirish uchun nima qilish kerak?',
    options: [
      'Uni bir o‘zi oxirgi partaga o‘tqazish',
      'Sinfdan do‘stona “hamroh” (buddy) biriktirib, jamoaviy o‘yinga qo‘shish',
      'O‘zi ko‘nikib ketishini kutish',
      'Boshqa sinfga o‘tkazish'
    ],
    correct: 1,
    explanation: 'Tengdoshlar ko‘magi yangi muhitga moslashishdagi stressni kamaytiradi.',
    xp: 10
  },
  {
    id: 'psi_16',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Imtihonlar oldidan o‘quvchilarda xavotir darajasi oshgan.',
    question: 'Psixologik xonada qanday mashg‘ulot o‘tkazish foydali?',
    options: [
      'Qo‘rquvni yanada oshirish',
      'Stressni boshqarish, vaqtni to‘g‘ri taqsimlash va relaksatsiya mashqlari',
      'Hech narsa o‘tkazmaslik',
      'Qo‘shimcha imtihon olish'
    ],
    correct: 1,
    explanation: 'Stressni boshqarish ko‘nikmasi o‘quvchilarning ruhiy salomatligini asraydi.',
    xp: 10
  },
  {
    id: 'psi_17',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi o‘z xatosini tan olib, uzr so‘radi.',
    question: 'Pedagog qanday munosabat bildirishi kerak?',
    options: [
      '“Endi kech” deb yuziga solishda davom etish',
      'Jasorati uchun qadrlab, xatoni tuzatish yo‘lini birga belgilash',
      'Barcha oldida qayta-qayta eslatish',
      'Jazoni og‘irlashtirish'
    ],
    correct: 1,
    explanation: 'Xatoni tan olishni qadrlash halollik va mas’uliyatni tarbiyalaydi.',
    xp: 10
  },
  {
    id: 'psi_18',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Sinfda bir guruh o‘quvchilar “Bu tadbir zerikarli” deb qatnashishdan bosh tortmoqda.',
    question: 'Qanday qilib ularni jarayonga jalb qilish mumkin?',
    options: [
      'Majburlab olib kirish',
      '“Sizningcha qanday bo‘lsa qiziqarli bo‘ladi?” deb ularning g‘oyasini dasturga kiritish',
      'Hisobotda qatnashdi deb yozib qo‘yish',
      'Jazolash'
    ],
    correct: 1,
    explanation: 'Hammualliflik hissi o‘quvchining tadbirlarga munosabatini tubdan o‘zgartiradi.',
    xp: 12
  },
  {
    id: 'psi_19',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi do‘stining sirini boshqalarga aytib qo‘ydi va do‘stlik buzildi.',
    question: 'Tarbiyaviy suhbatda qaysi qadriyatga urg‘u berish kerak?',
    options: [
      'Ishonch, sadoqat va shaxsiy chegaralarni hurmat qilishga',
      'Bir-biri bilan gaplashmaslikka',
      'Boshqa do‘st topishga',
      'E’tibor bermaslikka'
    ],
    correct: 0,
    explanation: 'Ishonch va shaxsiy chegara tushunchalari sog‘lom munosabatlar asosidir.',
    xp: 10
  },
  {
    id: 'psi_20',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchilarda empatiya (hamdardlik) tuyg‘usini rivojlantirish kerak.',
    question: 'Qaysi faoliyat bunga eng yaxshi xizmat qiladi?',
    options: [
      'Faqat nazariy ma’ruza',
      'Keksalarga yordam, hayvonlarni asrash yoki xayriya loyihalarida bevosita qatnashish',
      'Individual reyting musobaqasi',
      'Test yechish'
    ],
    correct: 1,
    explanation: 'Amaliy ezgulik ishlari empatiyani so‘zdan ko‘ra kuchliroq tarbiyalaydi.',
    xp: 12
  },
  {
    id: 'psi_21',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi o‘z fikrini bildirishda boshqalarning gapini bo‘laveradi.',
    question: 'Muloqot madaniyatini qanday o‘rgatish mumkin?',
    options: [
      'Unga umuman so‘z bermaslik',
      'Munozara qoidalarini (“gapiruvchi tayoqchasi” yoki navbat bilan tinglash) joriy etish',
      'Har safar baqirib to‘xtatish',
      'Sinfdan chiqarish'
    ],
    correct: 1,
    explanation: 'Aniq muloqot qoidalari tinglash madaniyatini o‘yin tarzida shakllantiradi.',
    xp: 10
  },
  {
    id: 'psi_22',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Qiz va o‘g‘il bolalar o‘rtasida o‘zaro hurmat mavzusida davra suhbati o‘tkazilmoqda.',
    question: 'Suhbatning asosiy g‘oyasi nima bo‘lishi kerak?',
    options: [
      'Teng huquqlilik, o‘zaro hurmat, madaniy muomala va hamkorlik',
      'Bir-biridan uzoq yurish',
      'Stereotiplarni kuchaytirish',
      'Faqat tanqid qilish'
    ],
    correct: 0,
    explanation: 'Sog‘lom muloqot va o‘zaro hurmat maktab muhitini yaxshilaydi.',
    xp: 10
  },
  {
    id: 'psi_23',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchi o‘z maqsadiga erisha olmay, qo‘l siltab ketmoqchi.',
    question: 'Unga qaysi ko‘nikmani singdirish zarur?',
    options: [
      'Kichik qadamlar bilan harakat qilish va o‘sish tafakkuri (growth mindset)',
      'Darhol voz kechish',
      'Boshqalarni ayblash',
      'Maqsadni butunlay unutish'
    ],
    correct: 0,
    explanation: 'O‘sish tafakkuri qiyinchiliklarni rivojlanish imkoniyati sifatida ko‘rishga o‘rgatadi.',
    xp: 12
  },
  {
    id: 'psi_24',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Tadbir yakunida refleksiya (xulosa) o‘tkazilmoqda.',
    question: 'Refleksiya uchun qaysi savol eng foydali?',
    options: [
      '“Tadbir soat nechada tugadi?”',
      '“Bugun nimani o‘rgandingiz, nima sizga yoqdi va kelajakda nimani yaxshilashimiz mumkin?”',
      '“Kim yomon ishladi?”',
      'Savol bermaslik'
    ],
    correct: 1,
    explanation: 'Sifatli refleksiya o‘quvchining anglash va o‘z-o‘zini baholash ko‘nikmasini rivojlantiradi.',
    xp: 10
  },
  {
    id: 'psi_25',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'O‘quvchida uyqusizlik va charchoq alomatlari sezilmoqda.',
    question: 'Pedagog nima qilishi kerak?',
    options: [
      '“Dangasa bo‘lib ketibsan” deyish',
      'Holatini so‘rab, kun tartibi haqida maslahat berish va zarurat bo‘lsa ota-onasi/shifokor bilan bog‘lanish',
      'Qo‘shimcha yuklama berish',
      'E’tibor bermaslik'
    ],
    correct: 1,
    explanation: 'Bola salomatligi va ruhiy holatiga e’tibor — ustoz mas’uliyatining muhim qismi.',
    xp: 12
  },
  {
    id: 'psi_26',
    zoneId: 'psixologiya',
    zoneTitle: 'Tarbiya va psixologiya xonasi',
    context: 'Sinfda “Minnatdorchilik kuni” aksiyasi o‘tkazilmoqda.',
    question: 'Bu aksiya o‘quvchilarda nimani tarbiyalaydi?',
    options: [
      'Ijobiy psixologik muhit, qadrlash va samimiy munosabatlarni',
      'Raqobatni',
      'Sovg‘a kutishni',
      'Hech narsani'
    ],
    correct: 0,
    explanation: 'Minnatdorchilik amaliyoti jamoada iliqlik va ruhiy barqarorlikni oshiradi.',
    xp: 10
  },

  // ==================== 4. AKT ZALI VA SAHNALAR (26 ta topshiriq) ====================
  {
    id: 'akt_01',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Navro‘z bayramiga bag‘ishlangan katta konsert ssenariysi tuzilmoqda.',
    question: 'Tomoshabinlar zerikib qolmasligi uchun dastur qanday tuzilishi kerak?',
    options: [
      'Boshida 1 soatlik ma’ruza, keyin raqslar',
      'Turli janrlarni (qo‘shiq, sahna ko‘rinishi, interaktiv o‘yin, raqs) muvozanatli uyg‘unlashtirib, 45–60 daqiqa ichida',
      'Faqat she’r o‘qishdan iborat',
      '3 soat davom etadigan qilib'
    ],
    correct: 1,
    explanation: 'Dinamik va xilma-xil dastur tomoshabinlar diqqatini oxirigacha ushlab turadi.',
    xp: 12
  },
  {
    id: 'akt_02',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbir uchun ikki nafar boshlovchi tanlanmoqda.',
    question: 'Boshlovchilarda qaysi fazilatlar bo‘lishi eng muhim?',
    options: [
      'Faqat baland bo‘y',
      'Aniq diksiya, sahna madaniyati, tezkor fikrlash va bir-birini to‘ldira olish',
      'Faqat matnni tez o‘qish',
      'Qog‘ozdan bosh ko‘tarmaslik'
    ],
    correct: 1,
    explanation: 'Erkin va ravon nutqli juftlik tadbir ruhiyatini ko‘taradi.',
    xp: 10
  },
  {
    id: 'akt_03',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Akt zalida texnik repetitsiya (general repetitsiya) o‘tkazilmoqda.',
    question: 'Texnik repetitsiyada nimalar tekshirilishi shart?',
    options: [
      'Faqat parda rangi',
      'Mikrofonlar, ovoz balandligi, taqdimot slaydlari, chiqish-kirish yo‘laklari va vaqt',
      'Faqat chiptalar',
      'Repetitsiya shart emas'
    ],
    correct: 1,
    explanation: 'To‘liq texnik sinov tadbir paytidagi kutilmagan uzilishlarni kamaytiradi.',
    xp: 10
  },
  {
    id: 'akt_04',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tarixiy mavzuda sahna ko‘rinishi qo‘yilmoqda.',
    question: 'Sahna ko‘rinishi tarbiyaviy ta’sirini oshirish uchun nima muhim?',
    options: [
      'Tarixiy faktlarning to‘g‘riligi, obrazga kirish va aniq xulosa',
      'Kostyumlarning qimmatligi',
      'Baland shovqinli musiqa',
      'Matnni qisqartirib tashlash'
    ],
    correct: 0,
    explanation: 'Ishonchli ijro va tarixiy aniqlik tomoshabinda chuqur taassurot qoldiradi.',
    xp: 12
  },
  {
    id: 'akt_05',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Zalga 200 nafar o‘quvchi kirishi kutilmoqda.',
    question: 'Kirish-chiqish tartibi va xavfsizligi qanday ta’minlanadi?',
    options: [
      'Hamma bir eshikdan yugurib kiradi',
      'Navbatchi o‘qituvchilar va sardorlar yordamida sinflar ketma-ketlikda joylashtiriladi, favqulodda chiqish eshiklari ochiq bo‘ladi',
      'Eshiklar qulflab qo‘yiladi',
      'Tartibga e’tibor berilmaydi'
    ],
    correct: 1,
    explanation: 'Ommaviy tadbirlarda evakuatsiya yo‘llari va tartibli joylashuv xavfsizlik garovidir.',
    xp: 12
  },
  {
    id: 'akt_06',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbirda taqdirlash marosimi ham bor.',
    question: 'Taqdirlashni tadbirning qaysi qismida o‘tkazish ma’qul?',
    options: [
      'Hamma ketib bo‘lgandan keyin',
      'Asosiy qism yakunida, tantanali musiqa va qisqa e’tirof bilan',
      'Tadbir boshlanishidan oldin koridorda',
      'Vaqt yetmasa bekor qilish'
    ],
    correct: 1,
    explanation: 'Tantanali yakuniy taqdirlash tadbirga ko‘tarinki ruh bag‘ishlaydi.',
    xp: 10
  },
  {
    id: 'akt_07',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Sinf o‘quvchilari “Ustoz va murabbiylar kuni”ga sovg‘a sifatida videorolik tayyorlamoqda.',
    question: 'Rolik mazmuni qanday bo‘lishi ta’sirli?',
    options: [
      'Internetdan tayyor rasm ko‘chirish',
      'Maktab hayotidan samimiy kadrlar, o‘quvchilarning chin yurakdan tilaklari va ustozlar mehnati e’tirofi',
      '15 daqiqalik uzun matn',
      'Faqat musiqa qo‘yish'
    ],
    correct: 1,
    explanation: 'Samimiy va o‘z qo‘llari bilan yaratilgan ijodiy ish eng qadrli sovg‘adir.',
    xp: 10
  },
  {
    id: 'akt_08',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Sahna dekoratsiyasi tayyorlanmoqda.',
    question: 'Dekoratsiya tanlashda nimaga e’tibor berish kerak?',
    options: [
      'Tadbir mavzusiga mosligi, xavfsiz mahkamlanishi va sahnada harakatlanishga xalaqit bermasligiga',
      'Iloji boricha og‘ir va katta bo‘lishiga',
      'Tez yonuvchan materiallardan foydalanishga',
      'Hech narsa qo‘ymaslikka'
    ],
    correct: 0,
    explanation: 'Estetika va xavfsizlik sahna bezagida birdek muhim.',
    xp: 10
  },
  {
    id: 'akt_09',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tomoshabin o‘quvchilar tadbir paytida shovqin qilib telefonga qarashmoqda.',
    question: 'Ularni jarayonga jalb qilishning eng yaxshi yo‘li qaysi?',
    options: [
      'Zal chirog‘ini o‘chirib baqirish',
      'Ssenariyga zal bilan interaktiv savol-javob yoki o‘yin kiritish',
      'Telefonlarni yig‘ib olish',
      'Tadbirni to‘xtatish'
    ],
    correct: 1,
    explanation: 'Tomoshabinni ishtirokchiga aylantirish diqqatni bir zumda qaytaradi.',
    xp: 12
  },
  {
    id: 'akt_10',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Boshlang‘ich sinflar uchun ertak-spektakl qo‘yilmoqda.',
    question: 'Bolalar yoshini hisobga olganda spektakl qancha davom etishi optimal?',
    options: [
      '2 soat',
      '25–35 daqiqa, yorqin obrazlar va tushunarli til bilan',
      '5 daqiqa',
      '90 daqiqa tanaffussiz'
    ],
    correct: 1,
    explanation: 'Kichik yoshdagi bolalarning diqqat barqarorligi 25–35 daqiqaga mos.',
    xp: 10
  },
  {
    id: 'akt_11',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Debat (munozara) kechasi o‘tkazilmoqda.',
    question: 'Debatda hakamlar nimani baholashi kerak?',
    options: [
      'Kim balandroq gapirganini',
      'Dalillarning asosliligi, nutq madaniyati va raqib fikriga hurmatni',
      'Faqat chiroyli kiyimni',
      'Shaxsiy munosabatni'
    ],
    correct: 1,
    explanation: 'Debat tanqidiy fikrlash va madaniy bahs yuritishni o‘rgatadi.',
    xp: 12
  },
  {
    id: 'akt_12',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Musiqiy chiqish uchun fonogramma tayyorlangan.',
    question: 'Qaysi format va tekshiruv eng ishonchli?',
    options: [
      'Internetdan jonli qo‘yish',
      'Fayllarni oldindan yuklab olib, tartib raqami bilan nomlash va zaxira fleshkada saqlash',
      'Tadbir paytida qidirish',
      'Telefonni mikrofonga tutish'
    ],
    correct: 1,
    explanation: 'Oflayn zaxira fayllar internet uzilganda ham tadbirni qutqaradi.',
    xp: 10
  },
  {
    id: 'akt_13',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Bitiruv kechasi ssenariysi muhokama qilinmoqda.',
    question: 'Kechada qaysi qism alohida tarbiyaviy ahamiyatga ega?',
    options: [
      'Ustozlar va ota-onalarga minnatdorchilik hamda kelajak orzulari ramziy qismi',
      'Faqat raqs',
      'Qimmatbaho ziyofat',
      'Hech qanday rasmiy qism kerak emas'
    ],
    correct: 0,
    explanation: 'Minnatdorchilik va ezgu niyatlar bitiruv kechasining ma’naviy mazmunini boyitadi.',
    xp: 10
  },
  {
    id: 'akt_14',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Sahnada birinchi marta chiqayotgan o‘quvchi she’rini unutib to‘xtab qoldi.',
    question: 'Sahnaning chetida turgan rahbar nima qilishi kerak?',
    options: [
      'Zal oldida tanbeh berish',
      'Yengil ishora bilan keyingi satrni eslatish va zalni qarsak chalishga chorlash',
      'Mikrofonni o‘chirib qo‘yish',
      'Sahnadan tushirib yuborish'
    ],
    correct: 1,
    explanation: 'Zalning qo‘llab-quvvatlovchi qarsagi bolaga kuch beradi va vaziyatni yumshatadi.',
    xp: 12
  },
  {
    id: 'akt_15',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: '“Quvnoqlar va zukkolar” (QVZ) bellashuvi o‘tkazilmoqda.',
    question: 'Hazillarni tahrir qilishda qaysi mezon asosiy?',
    options: [
      'Shaxsiyatga tegmaslik, kamsitmaslik va maktab odobiga mos bo‘lish',
      'Kimni ko‘proq masxara qilish',
      'Tahrir qilmaslik',
      'Faqat kattalar mavzusi'
    ],
    correct: 0,
    explanation: 'Sog‘lom yumor odob va hurmat chegarasidan chiqmasligi shart.',
    xp: 10
  },
  {
    id: 'akt_16',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbirga tuman miqyosidagi mehmonlar kelmoqda.',
    question: 'Kutib olish guruhi qanday tayyorlanishi lozim?',
    options: [
      'Milliy odob-axloq me’yorlari asosida samimiy kutib olish, yo‘l ko‘rsatish va joylashtirish',
      'Hech kim kutib olmasligi',
      'Eshik oldida navbatda turish',
      'Faqat telefon raqam berish'
    ],
    correct: 0,
    explanation: 'Mehmondo‘stlik va madaniyatli kutib olish maktab yuzini ko‘rsatadi.',
    xp: 10
  },
  {
    id: 'akt_17',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Adabiy-badiiy kechada slaydlar namoyish etiladi.',
    question: 'Taqdimot slaydlari qanday bo‘lishi kerak?',
    options: [
      'Katta hajmli matnlar bilan to‘ldirilgan',
      'Qisqa sarlavha, sifatli rasm va yirik o‘qiladigan shriftda',
      'Har xil yaltiroq effektlar bilan to‘la',
      'Faqat qora ekran'
    ],
    correct: 1,
    explanation: 'Sifatli vizual slayd nutqni to‘ldiradi, tomoshabinni chalg‘itmaydi.',
    xp: 10
  },
  {
    id: 'akt_18',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'O‘quvchilar xor jamoasi chiqishga tayyorlanmoqda.',
    question: 'Xor chiqishi sifatli bo‘lishi uchun nima muhim?',
    options: [
      'Bir xil temp, uyg‘un ovoz va dirijyor/rahbar ishorasiga amal qilish',
      'Har kim o‘zicha baland aytishi',
      'Repetitsiyasiz chiqish',
      'Faqat bitta mikrofon'
    ],
    correct: 0,
    explanation: 'Jamoaviy uyg‘unlik xorda ham, hayotda ham hamjihatlikni tarbiyalaydi.',
    xp: 10
  },
  {
    id: 'akt_19',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbir tugagach akt zali holati tekshirilmoqda.',
    question: 'Tashkiliy guruhning yakuniy vazifasi nima?',
    options: [
      'Darhol uyga ketish',
      'Jihozlarni joyiga qo‘yish, elektr asboblarini o‘chirish va zalni tartibli topshirish',
      'Tozalashni faqat farroshga tashlab ketish',
      'Chiroqlarni yoqilgan holda qoldirish'
    ],
    correct: 1,
    explanation: 'Mas’uliyat tadbir tugagandan keyingi tartib-intizomda ham namoyon bo‘ladi.',
    xp: 10
  },
  {
    id: 'akt_20',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Vatanga sadoqat mavzusida ma’naviy tadbir o‘tkazilmoqda.',
    question: 'Tadbir quruq shiorbozlikka aylanmasligi uchun nima qilish kerak?',
    options: [
      'Real qahramonlar, ajdodlar merosi va o‘quvchilarning bugungi mas’uliyati haqida jonli misollar keltirish',
      'Faqat balandparvoz gaplar o‘qish',
      'Vaqt cho‘zish',
      'Test olish'
    ],
    correct: 0,
    explanation: 'Hayotiy misollar va samimiy muloqot vatanparvarlik tuyg‘usini chinakam uyg‘otadi.',
    xp: 12
  },
  {
    id: 'akt_21',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Sahna yoritgichlari va elektr kabellari o‘tkazilgan.',
    question: 'Sahnada yiqilish va tok urishi xavfini kamaytirish uchun nima qilinadi?',
    options: [
      'Kabellarni yo‘lak o‘rtasida qoldirish',
      'Kabellarni maxsus himoya lentasi bilan chetga mahkamlash',
      'Suv sepib qo‘yish',
      'E’tibor bermaslik'
    ],
    correct: 1,
    explanation: 'Xavfsizlik choralari har qanday texnik bezakdan ustun.',
    xp: 10
  },
  {
    id: 'akt_22',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'O‘quvchilar o‘zlari ssenariy yozib, kichik spektakl tayyorlashdi.',
    question: 'Ustoz tahrir jarayonida qanday yondashishi kerak?',
    options: [
      'Hammasini o‘chirib, o‘zi yozib berish',
      'O‘quvchilar uslubini saqlab qolgan holda faqat mantiqiy va imloviy jihatdan sayqallash',
      'O‘qimasdan ruxsat berish',
      'Tanqid qilib bekor qilish'
    ],
    correct: 1,
    explanation: 'Mualliflikni hurmat qilish o‘quvchilarning ijodiy jasoratini saqlab qoladi.',
    xp: 12
  },
  {
    id: 'akt_23',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbir boshlanishidan 10 daqiqa oldin zalda shovqin bor.',
    question: 'Zal e’tiborini madaniyatli tarzda jalb qilish usuli qaysi?',
    options: [
      'Mikrofonga urib baqirish',
      'Yengil kirish musiqasi yoki qo‘ng‘iroqcha chalib, boshlovchining samimiy salomlashishi',
      'Chiroqni o‘chirib-yoqish',
      'Kutib o‘tirish'
    ],
    correct: 1,
    explanation: 'Madaniyatli boshlanish zalda darhol hurmat muhitini yaratadi.',
    xp: 10
  },
  {
    id: 'akt_24',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Til bayrami munosabati bilan chet tillari va ona tili kechasi o‘tkazilmoqda.',
    question: 'Qanday chiqishlar kechani boyitadi?',
    options: [
      'Ona tilining go‘zalligini ko‘rsatuvchi badiiy o‘qishlar va jahon adabiyotidan tarjima sahnalari',
      'Faqat lug‘at yodlash',
      'Grammatika qoidalari',
      'Sukut saqlash'
    ],
    correct: 0,
    explanation: 'Ona tili va jahon tillari uyg‘unligi til madaniyatini oshiradi.',
    xp: 10
  },
  {
    id: 'akt_25',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbirning foto va video arxivini yaratish topshirilgan.',
    question: 'Tasvirga oluvchi o‘quvchiga qanday ko‘rsatma beriladi?',
    options: [
      'Sahnada aktyorlarning oldini to‘sib yurish',
      'Tomoshabinlarga xalaqit bermay, eng muhim lahzalarni turli rakurslardan olish',
      'Faqat o‘z do‘stlarini rasmga olish',
      'Chaqnoq (vspishka)ni ko‘zga tutib yurish'
    ],
    correct: 1,
    explanation: 'Professional odob tadbir muhitini buzmasdan sifatli arxiv yaratishni talab qiladi.',
    xp: 10
  },
  {
    id: 'akt_26',
    zoneId: 'aktzali',
    zoneTitle: 'Akt zali va Sahnalar',
    context: 'Tadbir ssenariysida kutilmaganda 5 daqiqalik bo‘shliq (pauza) paydo bo‘ldi.',
    question: 'Boshlovchi bu vaqtni qanday to‘ldirishi mumkin?',
    options: [
      'Jim turib kutish',
      'Mavzuga oid qiziqarli faktlar yoki zal bilan qisqa viktorina o‘tkazish',
      'Sahnadan chiqib ketish',
      'Keyingi ishtirokchini shoshirish'
    ],
    correct: 1,
    explanation: 'Boshlovchi zaxirasida doimo 2–3 ta qisqa interaktiv savol bo‘lishi kerak.',
    xp: 12
  }
];
