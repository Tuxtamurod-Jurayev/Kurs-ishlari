/**
 * 3-bosqichli avtomatik yordam tizimi (TZ §6.4)
 * 1-yordam: yo‘naltiruvchi savol
 * 2-yordam: ko‘rgazmali model (vaqt chizig‘i yoki soat)
 * 3-yordam: bosqichma-bosqich yechim namunasi (javobni kiritib bermaydi)
 */

export function getHintForTask(task, hintStep) {
  const hints = Array.isArray(task.hints) ? task.hints : [];
  const step = Math.min(Math.max(1, hintStep), 3);

  const titles = {
    1: '1-yordam: Yo‘naltiruvchi savol',
    2: '2-yordam: Ko‘rgazmali maslahat',
    3: '3-yordam: Yechish yo‘li'
  };

  const defaultHints = {
    1: 'Topshiriq shartini diqqat bilan qayta o‘qing va asosiy birlikni aniqlang.',
    2: '1 soat = 60 minut, 1 minut = 60 sekund, 1 sutka = 24 soat, 1 hafta = 7 kun.',
    3: 'Avval berilgan qiymatlarni bir xil o‘lchov birligiga keltiring va hisoblang.'
  };

  return {
    step,
    title: titles[step],
    text: hints[step - 1] || defaultHints[step]
  };
}
