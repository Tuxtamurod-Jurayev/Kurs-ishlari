window.GW = window.GW || {};
GW.games = GW.games || {};

GW.games['find-error'] = {
  title: 'Xatoni aniqlang',
  description: 'Noto‘g‘ri hisoblangan perimetr, yuza yoki o‘lchov birligini topib tuzating.',
  icon: 'fa-solid fa-circle-check',
  color: '#EF476F',
  createTasks() {
    return [
      {
        grade: 3,
        topic: 'rectangle',
        difficulty: 'medium',
        type: 'choice',
        text: 'O‘quvchi tomoni 5 sm bo‘lgan kvadratning yuzasini «S = 5 × 5 = 25 sm» deb yozdi. Xato nimada?',
        shape: 'square',
        sides: [5, 5, 5, 5],
        unit: 'sm',
        options: ['Yuza birligi sm² bo‘lishi kerak', 'Son 20 bo‘lishi kerak', 'Hammasi to‘g‘ri'],
        correctAnswer: 'Yuza birligi sm² bo‘lishi kerak',
        explanation: 'Yuza kvadrat birliklarda (sm²) o‘lchanadi, sm esa uzunlik (perimetr) birligi.',
        hints: ['25 soni to‘g‘rimi?', 'O‘lchov birligiga qarang: sm yoki sm²?', 'Yuza birligi — sm².']
      },
      {
        grade: 3,
        topic: 'perimeter',
        difficulty: 'medium',
        type: 'choice',
        text: 'Uzunligi 6 sm, eni 3 sm to‘rtburchak perimetrini «P = 6 + 3 = 9 sm» deb hisoblashdi. Qanday xatoga yo‘l qo‘yildi?',
        shape: 'rectangle',
        sides: [6, 3, 6, 3],
        unit: 'sm',
        options: ['Faqat 2 ta tomon qo‘shilgan, 4 tomon qo‘shilishi kerak (18 sm)', 'Ko‘paytirish kerak edi', 'Xato yo‘q'],
        correctAnswer: 'Faqat 2 ta tomon qo‘shilgan, 4 tomon qo‘shilishi kerak (18 sm)',
        explanation: 'To‘g‘ri to‘rtburchakning 4 ta tomoni bor: P = 6 + 3 + 6 + 3 = 18 sm.',
        hints: ['To‘rtburchakning nechta tomoni bor?', 'Qarama-qarshi tomonlar unutilgan!', 'P = 2 × (6 + 3) = 18 sm.']
      }
    ];
  }
};
