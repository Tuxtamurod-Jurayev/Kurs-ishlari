window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.Config = {
  APP_NAME: 'Faol maktab',
  STORAGE_KEY: 'faol_maktab_state_v1',
  DB_NAME: 'FaolMaktabDB',
  DB_VERSION: 1,
  DB_STORE_HISTORY: 'activity_history',

  ZONES: [
    {
      id: 'boshqaruv',
      title: 'Boshqaruv markazi',
      shortTitle: 'Boshqaruv',
      icon: 'fa-solid fa-sitemap',
      color: '#1e40af',
      bg: '#dbeafe',
      description: 'Yillik va oylik tadbirlarni rejalashtirish, ustuvorlikni belgilash va hisobdorlik.'
    },
    {
      id: 'togaraklar',
      title: 'To‘garaklar saroyi',
      shortTitle: 'To‘garaklar',
      icon: 'fa-solid fa-compass-drafting',
      color: '#7c3aed',
      bg: '#ede9fe',
      description: 'O‘quvchilarning qiziqishi va qobiliyatiga mos to‘garaklarni tashkil etish.'
    },
    {
      id: 'psixologiya',
      title: 'Tarbiya va psixologiya xonasi',
      shortTitle: 'Tarbiya',
      icon: 'fa-solid fa-heart-pulse',
      color: '#dc2626',
      bg: '#fee2e2',
      description: 'Pedagogik vaziyatlar, nizolarni yumshatish va o‘quvchilarni ruhlantirish.'
    },
    {
      id: 'aktzali',
      title: 'Akt zali va Sahnalar',
      shortTitle: 'Akt zali',
      icon: 'fa-solid fa-masks-theater',
      color: '#d97706',
      bg: '#fef3c7',
      description: 'Ma’naviy-ma’rifiy kechalar, tadbir ssenariysi va rollar taqsimoti.'
    },
    {
      id: 'sport',
      title: 'Sport majmuasi',
      shortTitle: 'Sport',
      icon: 'fa-solid fa-medal',
      color: '#059669',
      bg: '#d1fae5',
      description: 'Sog‘lomlashtirish musobaqalari, jamoaviy o‘yinlar va xavfsizlik qoidalari.'
    },
    {
      id: 'kutubxona',
      title: 'Kutubxona va Zakovat',
      shortTitle: 'Kutubxona',
      icon: 'fa-solid fa-book-open-reader',
      color: '#0284c7',
      bg: '#e0f2fe',
      description: 'Kitobxonlik haftaliklari, intellektual o‘yinlar va ijodiy loyihalar.'
    },
    {
      id: 'ekologiya',
      title: 'Ekologiya va Mehnat bog‘i',
      shortTitle: 'Ekologiya',
      icon: 'fa-solid fa-seedling',
      color: '#16a34a',
      bg: '#dcfce7',
      description: 'Ekologik aksiyalar, ko‘chat ekish, hashar va ijtimoiy foydali mehnat.'
    },
    {
      id: 'mahalla',
      title: 'Ota-onalar va Mahalla kengashi',
      shortTitle: 'Hamkorlik',
      icon: 'fa-solid fa-handshake-angle',
      color: '#0d9488',
      bg: '#ccfbf1',
      description: 'Oila-mahalla-maktab hamkorligi, ochiq eshiklar kuni va jamoatchilik.'
    }
  ],

  MINIGAMES: [
    {
      id: 'event_constructor',
      title: '1. Tadbir konstruktori',
      icon: 'fa-solid fa-layer-group',
      description: 'Tadbirni tayyorlash va o‘tkazish bosqichlarini to‘g‘ri ketma-ketlikda joylashtiring.',
      rewardXP: 30,
      engine: 'sequence'
    },
    {
      id: 'club_master',
      title: '2. To‘garak ustasi',
      icon: 'fa-solid fa-puzzle-piece',
      description: 'O‘quvchilarning qiziqishi va xususiyatiga qarab eng mos to‘garakni tanlang.',
      rewardXP: 30,
      engine: 'match'
    },
    {
      id: 'role_allocator',
      title: '3. Vazifa taqsimotchisi',
      icon: 'fa-solid fa-users-gear',
      description: 'Tadbir ishtirokchilariga mas’uliyat va rollarni qobiliyatiga mos taqsimlang.',
      rewardXP: 35,
      engine: 'roles'
    },
    {
      id: 'pedagogical_choice',
      title: '4. Pedagogik yechim',
      icon: 'fa-solid fa-scale-balanced',
      description: 'Murakkab tarbiyaviy vaziyatlarda eng to‘g‘ri pedagogik qarorni qabul qiling.',
      rewardXP: 25,
      engine: 'scenario'
    },
    {
      id: 'conflict_mediator',
      title: '5. Nizo mediatori',
      icon: 'fa-solid fa-comments',
      description: 'O‘quvchilar va ota-onalar o‘rtasidagi ziddiyatni bosqichma-bosqich hal qiling.',
      rewardXP: 35,
      engine: 'mediation'
    },
    {
      id: 'resource_balancer',
      title: '6. Resurs balansi',
      icon: 'fa-solid fa-sliders',
      description: 'Cheklangan byudjet va vaqtni tadbir yo‘nalishlari bo‘yicha optimal taqsimlang.',
      rewardXP: 35,
      engine: 'budget'
    },
    {
      id: 'weekly_schedule',
      title: '7. Haftalik jadval',
      icon: 'fa-solid fa-calendar-week',
      description: 'To‘garak va tadbirlarni o‘quvchilar yuklamasini oshirmasdan jadvalga joylang.',
      rewardXP: 30,
      engine: 'schedule'
    },
    {
      id: 'safety_inspector',
      title: '8. Xavfsizlik inspektori',
      icon: 'fa-solid fa-shield-halved',
      description: 'Ekskursiya va ommaviy tadbir oldidan xavfli omillarni aniqlab bartaraf eting.',
      rewardXP: 30,
      engine: 'safety'
    },
    {
      id: 'team_builder',
      title: '9. Jamoa yig‘uvchi',
      icon: 'fa-solid fa-people-arrows',
      description: 'Loyiha maqsadiga mos bir-birini to‘ldiruvchi o‘quvchilar jamoasini shakllantiring.',
      rewardXP: 35,
      engine: 'team'
    },
    {
      id: 'pedagogy_blitz',
      title: '10. Tezkor pedagogik blits',
      icon: 'fa-solid fa-bolt-lightning',
      description: '5 ta ketma-ket tezkor savol orqali metodik bilimingizni sinovdan o‘tkazing.',
      rewardXP: 40,
      engine: 'blitz'
    }
  ],

  LEVELS: [
    { level: 1, title: 'Yosh tashkilotchi', minXP: 0 },
    { level: 2, title: 'Faol yetakchi', minXP: 250 },
    { level: 3, title: 'Tadbir ustasi', minXP: 700 },
    { level: 4, title: 'Tajribali pedagog', minXP: 1400 },
    { level: 5, title: 'Metodist-mentor', minXP: 2400 },
    { level: 6, title: 'Maktab faxri', minXP: 3600 }
  ],

  BADGES: [
    { id: 'first_step', title: 'Ilk qadam', desc: 'Kamida 1 ta topshiriqni bajaring', icon: 'fa-solid fa-shoe-prints' },
    { id: 'planner_pro', title: 'Mohir rejalashtiruvchi', desc: 'Tadbirlar rejasiga kamida 2 ta tadbir qo‘shing', icon: 'fa-solid fa-calendar-check' },
    { id: 'club_guru', title: 'To‘garak rahbari', desc: 'Kamida 6 nafar o‘quvchini to‘garakka joylashtiring', icon: 'fa-solid fa-people-group' },
    { id: 'minigame_fan', title: 'Amaliyotchi', desc: 'Kamida 5 ta mini-o‘yinni muvaffaqiyatli yakunlang', icon: 'fa-solid fa-gamepad' },
    { id: 'all_zones', title: 'Maktab bilimdoni', desc: 'Barcha 8 ta hududda kamida 1 tadan topshiriq bajaring', icon: 'fa-solid fa-map' },
    { id: 'fifty_tasks', title: '50 ta marra', desc: '50 ta topshiriqni muvaffaqiyatli yakunlang', icon: 'fa-solid fa-star' },
    { id: 'hundred_tasks', title: 'Yuzlik dovon', desc: '100 ta topshiriqni muvaffaqiyatli yakunlang', icon: 'fa-solid fa-award' },
    { id: 'master_200', title: 'Oliy toifali tashkilotchi', desc: '200 ta topshiriqni to‘liq yakunlang', icon: 'fa-solid fa-crown' }
  ]
};
