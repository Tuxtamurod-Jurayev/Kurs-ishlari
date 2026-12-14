/**
 * Avtomatik topshiriq generatori (TZ §6.1)
 * Vaqt qiymatlari mantiqan to‘g‘ri, soat 0–23, minut/sekund 0–59, takrorlanmas.
 */
import { pad2 } from './time-engine.js';

const recentSignatures = new Set();

function rememberSignature(sig) {
  if (recentSignatures.size > 40) {
    const first = recentSignatures.values().next().value;
    recentSignatures.delete(first);
  }
  recentSignatures.add(sig);
}

export function generateTimeIntervalTask(difficulty = 2) {
  for (let attempt = 0; attempt < 20; attempt++) {
    const startHour = Math.floor(Math.random() * 10) + 7; // 07..16
    const step = difficulty === 1 ? 15 : 5;
    const startMinute = Math.floor(Math.random() * (60 / step)) * step;
    const duration = difficulty === 1
      ? (Math.floor(Math.random() * 4) + 1) * 15
      : Math.floor(Math.random() * 85) + 15;

    const startTotal = startHour * 60 + startMinute;
    const endTotal = startTotal + duration;
    const endHour = Math.floor(endTotal / 60) % 24;
    const endMinute = endTotal % 60;

    const sig = `iv_${startTotal}_${endTotal}`;
    if (!recentSignatures.has(sig) || attempt === 19) {
      rememberSignature(sig);
      const startStr = `${pad2(startHour)}:${pad2(startMinute)}`;
      const endStr = `${pad2(endHour)}:${pad2(endMinute)}`;
      return {
        id: `gen_${sig}`,
        type: 'interval',
        difficulty,
        points: 20,
        prompt: `Soat ${startStr} da boshlangan mashg‘ulot ${endStr} da tugadi. U necha minut davom etdi?`,
        startTime: startStr,
        endTime: endStr,
        answerValue: duration,
        answerUnit: 'minut',
        hints: [
          `Boshlanish: ${startStr}, Tugash: ${endStr}.`,
          'Avval keyingi to‘liq soatgacha necha minut borligini toping.',
          'Keyin qolgan minutlarni qo‘shing.'
        ],
        explanation: `${startStr} dan ${endStr} gacha ${duration} minut o‘tadi.`
      };
    }
  }
}

export function generateClockTask(mode = 'set-clock', difficulty = 2) {
  const step = difficulty === 1 ? 30 : difficulty === 2 ? 15 : 5;
  for (let attempt = 0; attempt < 20; attempt++) {
    const hours = Math.floor(Math.random() * 12) + 1;
    const minutes = Math.floor(Math.random() * (60 / step)) * step;
    const sig = `${mode}_${hours}_${minutes}`;
    if (!recentSignatures.has(sig) || attempt === 19) {
      rememberSignature(sig);
      const timeStr = `${pad2(hours)}:${pad2(minutes)}`;
      if (mode === 'set-clock') {
        return {
          id: `gen_${sig}`,
          type: 'set-clock',
          difficulty,
          points: 15,
          prompt: `Soat ko‘rsatkichlarini aylantirib ${timeStr} vaqtini hosil qiling:`,
          target: { hours, minutes },
          answer: timeStr,
          hints: [
            `Kalta strelkani ${hours} ga yaqinlashtiring.`,
            `Uzun strelkani ${minutes} minutga qo‘ying.`,
            `To‘g‘ri vaqt: ${timeStr}.`
          ],
          explanation: `Soat ${hours}, minut ${pad2(minutes)} (${timeStr}).`
        };
      }
      return {
        id: `gen_${sig}`,
        type: 'read-clock',
        difficulty,
        points: 15,
        prompt: 'Soatda ko‘rsatilgan vaqtni raqamli shaklda yozing:',
        clock: { hours, minutes },
        answer: timeStr,
        hints: [
          'Kalta strelka soatni ko‘rsatadi.',
          'Uzun strelka raqamini 5 ga ko‘paytiring.',
          `Format: ${timeStr}.`
        ],
        explanation: `Soatda ${timeStr} ko‘rsatilgan.`
      };
    }
  }
}

export function generateConversionTask(difficulty = 2) {
  const pools = [
    { from: 'soat', to: 'minut', factor: 60, max: difficulty === 1 ? 3 : 6 },
    { from: 'minut', to: 'sekund', factor: 60, max: difficulty === 1 ? 3 : 6 },
    { from: 'sutka', to: 'soat', factor: 24, max: difficulty === 1 ? 2 : 4 },
    { from: 'hafta', to: 'kun', factor: 7, max: difficulty === 1 ? 4 : 8 },
    { from: 'yil', to: 'oy', factor: 12, max: difficulty === 1 ? 3 : 5 }
  ];
  const pick = pools[Math.floor(Math.random() * pools.length)];
  const val = Math.floor(Math.random() * pick.max) + 1;
  const ans = val * pick.factor;
  return {
    id: `gen_conv_${pick.from}_${val}`,
    type: 'convert',
    difficulty,
    points: 15,
    prompt: `${val} ${pick.from} necha ${pick.to}ga teng?`,
    expectedUnit: pick.to,
    answerValue: ans,
    answerUnit: pick.to,
    equivalents: [{ value: val, unit: pick.from }],
    hints: [
      `1 ${pick.from} = ${pick.factor} ${pick.to}.`,
      `${val} ni ${pick.factor} ga ko‘paytiring.`,
      `Javob birligi: ${pick.to}.`
    ],
    explanation: `${val} × ${pick.factor} = ${ans} ${pick.to}.`
  };
}
