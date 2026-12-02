(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function createDefaultSeed() {
    return {
      isDemoSeeded: true,
      teachers: [
        {
          id: 'teacher_001',
          name: 'Dilnoza Karimova',
          login: 'teacher',
          password: '123',
          role: 'teacher',
          school: '14-umumta’lim maktabi',
          createdAt: '2026-11-30'
        }
      ],
      classes: [
        { id: 'class_001', name: '3-A sinf', grade: 3, code: 'MATH3A', description: 'Boshlang‘ich matematika chuqurlashtirilgan guruh', isDemo: true },
        { id: 'class_002', name: '2-B sinf', grade: 2, code: 'MATH2B', description: 'Geometriya va arifmetika asoslari', isDemo: true }
      ],
      students: [
        { id: 'student_001', firstName: 'Ali', lastName: 'Valiyev', classId: 'class_001', studentCode: '101', totalScore: 185, stars: 19, streak: 4, completedLessons: 4, isDemo: true },
        { id: 'student_002', firstName: 'Madina', lastName: 'Toshmatova', classId: 'class_001', studentCode: '102', totalScore: 210, stars: 22, streak: 6, completedLessons: 5, isDemo: true },
        { id: 'student_003', firstName: 'Jasur', lastName: 'Qodirov', classId: 'class_001', studentCode: '103', totalScore: 145, stars: 14, streak: 2, completedLessons: 3, isDemo: true },
        { id: 'student_004', firstName: 'Zuhra', lastName: 'Alimova', classId: 'class_001', studentCode: '104', totalScore: 170, stars: 17, streak: 3, completedLessons: 4, isDemo: true },
        { id: 'student_005', firstName: 'Sardor', lastName: 'Raximov', classId: 'class_002', studentCode: '201', totalScore: 160, stars: 16, streak: 3, completedLessons: 3, isDemo: true },
        { id: 'student_006', firstName: 'Sevinch', lastName: 'Nazarova', classId: 'class_002', studentCode: '202', totalScore: 195, stars: 20, streak: 5, completedLessons: 4, isDemo: true }
      ],
      lessons: [
        {
          id: 'lesson_001',
          title: 'Ko‘p xonali sonlar',
          grade: 3,
          classId: 'class_001',
          topic: 'Ko‘p xonali sonlarni qo‘shish va ayirish',
          goal: 'Xona birliklarini to‘g‘ri joylashtirish va tezkor hisoblash',
          duration: 40,
          format: 'group',
          methods: ['brainstorming', 'cluster', 'group-work'],
          status: 'completed',
          avgScore: 92,
          createdAt: '2026-11-28',
          isDemo: true
        },
        {
          id: 'lesson_002',
          title: 'Geometrik shakllar',
          grade: 2,
          classId: 'class_002',
          topic: 'Kvadrat, uchburchak, doira va to‘g‘ri to‘rtburchak',
          goal: 'Shakllarning tomonlari va burchaklarini farqlash',
          duration: 35,
          format: 'pair',
          methods: ['cluster', 'games'],
          status: 'completed',
          avgScore: 85,
          createdAt: '2026-11-29',
          isDemo: true
        },
        {
          id: 'lesson_003',
          title: 'Arifmetik amallar va mantiq',
          grade: 3,
          classId: 'class_001',
          topic: 'Ko‘paytirish va bo‘lish jadvallari',
          goal: 'Muammoli masalalarni mustaqil yechish',
          duration: 40,
          format: 'individual',
          methods: ['bbb', 'problem-solving', 'games'],
          status: 'draft',
          avgScore: 78,
          createdAt: '2026-11-30',
          isDemo: true
        }
      ],
      assignments: [
        {
          id: 'task_001',
          lessonId: 'lesson_001',
          type: 'multiple-choice',
          question: '125 + 275 nechaga teng?',
          options: ['300', '350', '400', '450'],
          correctAnswer: '400',
          explanation: '100+200=300, 25+75=100. Jami: 300+100=400.',
          points: 10,
          difficulty: 'easy',
          grade: 3,
          topic: 'Qo‘shish',
          methodId: 'brainstorming',
          timeLimit: 45,
          isDemo: true
        },
        {
          id: 'task_002',
          lessonId: 'lesson_001',
          type: 'numeric',
          question: '800 − 345 = ?',
          options: [],
          correctAnswer: '455',
          explanation: '800 dan 300 ayirsak 500, 500 dan 45 ayirsak 455 bo‘ladi.',
          points: 15,
          difficulty: 'medium',
          grade: 3,
          topic: 'Ayirish',
          methodId: 'pair-work',
          timeLimit: 60,
          isDemo: true
        },
        {
          id: 'task_003',
          lessonId: 'lesson_002',
          type: 'multiple-choice',
          question: 'Kvadratning nechta tomoni va nechta to‘g‘ri burchagi bor?',
          options: ['3 tomon, 3 burchak', '4 teng tomon, 4 to‘g‘ri burchak', '4 har xil tomon, 2 burchak', '5 tomon, 5 burchak'],
          correctAnswer: '4 teng tomon, 4 to‘g‘ri burchak',
          explanation: 'Kvadratning barcha 4 tomoni teng va barcha 4 burchagi 90° (to‘g‘ri burchak) bo‘ladi.',
          points: 10,
          difficulty: 'easy',
          grade: 2,
          topic: 'Geometriya',
          methodId: 'cluster',
          timeLimit: 45,
          isDemo: true
        },
        {
          id: 'task_004',
          lessonId: 'lesson_003',
          type: 'problem',
          question: 'Do‘konda 3 ta daftar 15 000 so‘m turadi. 5 ta daftar qancha turadi?',
          options: ['20000', '25000', '30000', '18000'],
          correctAnswer: '25000',
          explanation: '1 ta daftar: 15 000 ÷ 3 = 5 000 so‘m. 5 ta daftar: 5 000 × 5 = 25 000 so‘m.',
          points: 20,
          difficulty: 'medium',
          grade: 3,
          topic: 'Muammoli masala',
          methodId: 'problem-solving',
          timeLimit: 90,
          isDemo: true
        }
      ],
      results: [
        { id: 'res_001', studentId: 'student_001', classId: 'class_001', lessonId: 'lesson_001', methodId: 'brainstorming', methodName: 'Aqliy hujum', topic: 'Qo‘shish', score: 90, maxScore: 100, timeSpentSec: 180, createdAt: '2026-11-28', isDemo: true },
        { id: 'res_002', studentId: 'student_002', classId: 'class_001', lessonId: 'lesson_001', methodId: 'cluster', methodName: 'Klaster', topic: 'Geometriya', score: 95, maxScore: 100, timeSpentSec: 150, createdAt: '2026-11-28', isDemo: true },
        { id: 'res_003', studentId: 'student_003', classId: 'class_001', lessonId: 'lesson_001', methodId: 'group-work', methodName: 'Guruhli ish', topic: 'Ayirish', score: 55, maxScore: 100, timeSpentSec: 240, createdAt: '2026-11-29', isDemo: true },
        { id: 'res_004', studentId: 'student_004', classId: 'class_001', lessonId: 'lesson_003', methodId: 'problem-solving', methodName: 'Muammoli vaziyat', topic: 'Muammoli masala', score: 80, maxScore: 100, timeSpentSec: 210, createdAt: '2026-11-29', isDemo: true },
        { id: 'res_005', studentId: 'student_005', classId: 'class_002', lessonId: 'lesson_002', methodId: 'games', methodName: 'Didaktik o‘yin', topic: 'Geometriya', score: 85, maxScore: 100, timeSpentSec: 165, createdAt: '2026-11-30', isDemo: true }
      ],
      groups: [],
      methodBoards: {
        brainstorming: {
          topic: '1000 sonini qanday usullar bilan hosil qilish mumkin?',
          ideas: [
            { id: 'idea_1', author: 'Ali V.', text: '500 + 500 = 1000', group: 'Qo‘shish', approved: true },
            { id: 'idea_2', author: 'Madina T.', text: '800 + 200 = 1000', group: 'Qo‘shish', approved: true },
            { id: 'idea_3', author: 'Jasur Q.', text: '10 × 100 = 1000', group: 'Ko‘paytirish', approved: true },
            { id: 'idea_4', author: 'Zuhra A.', text: '2000 − 1000 = 1000', group: 'Ayirish', approved: false }
          ],
          conclusion: '1000 sonini qo‘shish, ayirish va ko‘paytirish amallari yordamida turli usullarda hosil qilish mumkin.'
        },
        cluster: {
          nodes: [
            { id: 'c_center', label: 'Geometrik shakllar', x: 280, y: 200, color: '#4361EE', isCenter: true },
            { id: 'c_1', label: 'Kvadrat', x: 90, y: 70, color: '#16A34A', isCenter: false },
            { id: 'c_2', label: 'Uchburchak', x: 470, y: 70, color: '#7C3AED', isCenter: false },
            { id: 'c_3', label: 'Doira', x: 90, y: 340, color: '#F59E0B', isCenter: false },
            { id: 'c_4', label: 'To‘g‘ri to‘rtburchak', x: 460, y: 340, color: '#EF4444', isCenter: false }
          ],
          links: [
            { from: 'c_center', to: 'c_1' },
            { from: 'c_center', to: 'c_2' },
            { from: 'c_center', to: 'c_3' },
            { from: 'c_center', to: 'c_4' }
          ]
        },
        bbb: {
          topic: 'Uzunlik o‘lchov birliklari',
          know: ['1 m = 100 sm', '1 sm = 10 mm'],
          want: ['1 km necha metr bo‘ladi?', 'Millimetr va kilometr qanday bog‘langan?'],
          learned: ['1 km = 1000 m']
        },
        insert: {
          title: 'Ko‘p xonali sonlarni qo‘shish qoidalari',
          segments: [
            { id: 'ins_1', text: 'Sonlarni ustun shaklida yozganda birlar xonasi birlar ostiga yoziladi.', mark: 'V' },
            { id: 'ins_2', text: 'Agar birlar xonasi yig‘indisi 10 dan katta bo‘lsa, 1 o‘nlik keyingi xonaga o‘tkaziladi.', mark: '+' },
            { id: 'ins_3', text: 'Qo‘shishni eng katta xonadan boshlash doim ham qulay emas, o‘ngdan chapga qo‘shiladi.', mark: '-' },
            { id: 'ins_4', text: 'Nol raqami turgan xonada o‘tkazilgan birlikni qo‘shishni unutmaslik kerak.', mark: '?' }
          ]
        },
        fishbone: {
          problem: 'Ko‘p xonali sonlarni qo‘shishda xato qilish',
          causes: ['Xona birliklarini farqlamaslik', 'Ustun shaklida noto‘g‘ri yozish', 'Dildan o‘tkazilgan 1 ni unutish'],
          solutions: ['Xona birliklari jadvalidan foydalanish', 'Katak daftarda tartibli yozish', 'Har kuni 5 ta amaliy mashq bajarish']
        }
      },
      scoringConfig: {
        correctAnswer: 10,
        groupTask: 20,
        pairTask: 10,
        independentTask: 20,
        problemTask: 20,
        finalQuiz: 20
      }
    };
  }

  IM.database = {
    createDefaultSeed,
    async init() {
      const existing = await IM.storage.loadDatabase();
      if (existing && existing.classes && existing.students) {
        return existing;
      }
      const seeded = createDefaultSeed();
      await IM.storage.saveDatabase(seeded);
      return seeded;
    },
    async persist(db) {
      return IM.storage.saveDatabase(db);
    }
  };
})(window);
