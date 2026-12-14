/**
 * Avtomatik javob tekshirish tizimi (TZ §6.2)
 * Matematik qiymat bilan birga o‘lchov birligini ham tekshiradi.
 */
import { parseTimeString, toBaseSeconds } from './time-engine.js';

export function validateAnswer(task, userResponse) {
  switch (task.type) {
    case 'choice': {
      const ok = String(userResponse || '').trim() === String(task.answer).trim();
      return {
        correct: ok,
        message: ok ? 'Barakalla! To‘g‘ri javob!' : 'Yana bir bor o‘ylab ko‘ring.'
      };
    }

    case 'sequence': {
      if (!Array.isArray(userResponse) || userResponse.length !== task.answer.length) {
        return { correct: false, message: 'Barcha elementlarni tartiblang.' };
      }
      const ok = userResponse.every((item, idx) => item === task.answer[idx]);
      return {
        correct: ok,
        message: ok
          ? 'Ajoyib! Ketma-ketlik to‘g‘ri tuzildi!'
          : 'Ayrim hodisalar o‘rni almashib qolgan. Qayta tekshiring.'
      };
    }

    case 'set-clock': {
      if (!userResponse || typeof userResponse.hours !== 'number' || typeof userResponse.minutes !== 'number') {
        return { correct: false, message: 'Soat ko‘rsatkichlarini sozlang.' };
      }
      const uh = ((userResponse.hours % 12) + 12) % 12 || 12;
      const th = ((task.target.hours % 12) + 12) % 12 || 12;
      const ok = uh === th && userResponse.minutes === task.target.minutes;
      return {
        correct: ok,
        message: ok
          ? 'Zo‘r! Soat ko‘rsatkichlari aniq qo‘yildi!'
          : `Hozir soatda ${String(uh).padStart(2, '0')}:${String(userResponse.minutes).padStart(2, '0')} ko‘rsatilmoqda.`
      };
    }

    case 'read-clock': {
      const parsed = parseTimeString(userResponse);
      const expected = parseTimeString(task.answer);
      if (!parsed || !expected) {
        return { correct: false, message: 'Vaqtni SS:MM ko‘rinishida kiriting (masalan: 03:30).' };
      }
      const uh = parsed.hours % 12 || 12;
      const eh = expected.hours % 12 || 12;
      const ok = uh === eh && parsed.minutes === expected.minutes;
      return {
        correct: ok,
        message: ok ? 'To‘g‘ri! Soatni aniq o‘qidingiz!' : 'Soat va minut strelkalariga diqqat bilan qarang.'
      };
    }

    case 'minute-wheel': {
      const val = Number(userResponse);
      const ok = val === Number(task.answer);
      return {
        correct: ok,
        message: ok
          ? `To‘g‘ri! ${val} minut belgilandi.`
          : `Siz ${val} minut belgiladingiz. Kerakli qiymatni tekshiring.`
      };
    }

    case 'stopwatch': {
      const measured = Number(userResponse);
      const tol = Number(task.tolerance ?? 1.0);
      const ok = !Number.isNaN(measured) && Math.abs(measured - task.targetSeconds) <= tol;
      return {
        correct: ok,
        message: ok
          ? `A’lo! Siz ${measured.toFixed(1)} sekundda to‘xtatdingiz!`
          : `Siz ${measured.toFixed(1)} sekundda to‘xtatdingiz. Maqsad: ${task.targetSeconds} s.`
      };
    }

    case 'convert':
    case 'interval': {
      if (!userResponse || userResponse.value === '' || userResponse.value === null || Number.isNaN(Number(userResponse.value))) {
        return { correct: false, message: 'Sonli qiymatni kiriting.' };
      }
      const userVal = Number(userResponse.value);
      const userUnit = String(userResponse.unit || task.answerUnit).toLowerCase().trim();
      const expectedUnit = String(task.answerUnit).toLowerCase().trim();

      // Direct match
      if (userVal === Number(task.answerValue) && userUnit === expectedUnit) {
        return { correct: true, message: 'Barakalla! Qiymat ham, birlik ham to‘g‘ri!' };
      }

      // Equivalent unit check (e.g. 120 minut == 2 soat, while rejecting 120 sekund)
      if (Array.isArray(task.equivalents)) {
        const eqMatch = task.equivalents.some(
          (eq) => Number(eq.value) === userVal && String(eq.unit).toLowerCase() === userUnit
        );
        if (eqMatch) {
          return {
            correct: true,
            message: `To‘g‘ri! ${userVal} ${userUnit} — teng qiymatli to‘g‘ri javob!`
          };
        }
      }

      // General base-seconds equivalence check for time units
      const userSec = toBaseSeconds(userVal, userUnit);
      const expSec = toBaseSeconds(task.answerValue, expectedUnit);
      if (userSec !== null && expSec !== null && userSec === expSec) {
        return {
          correct: true,
          message: `To‘g‘ri! ${userVal} ${userUnit} teng qiymatli javob!`
        };
      }

      if (userVal === Number(task.answerValue) && userUnit !== expectedUnit) {
        return {
          correct: false,
          message: `Son to‘g‘ri, lekin o‘lchov birligi noto‘g‘ri! «${userUnit}» emas, «${expectedUnit}» bo‘lishi kerak.`
        };
      }

      return { correct: false, message: 'Hisoblashni qayta tekshirib ko‘ring.' };
    }

    case 'calendar-pick': {
      const ok = Number(userResponse) === Number(task.answer);
      return {
        correct: ok,
        message: ok ? 'To‘g‘ri sana topildi!' : 'Kalendardagi boshqa sanani tekshirib ko‘ring.'
      };
    }

    case 'schedule': {
      if (!userResponse || typeof userResponse !== 'object') {
        return { correct: false, message: 'Barcha faoliyatlarni joylashtiring.' };
      }
      const ok = task.items.every((item) => userResponse[item.label] === item.slot);
      return {
        correct: ok,
        message: ok ? 'Kun tartibi a’lo darajada tuzildi!' : 'Ba’zi faoliyatlar noto‘g‘ri kun qismiga qo‘yilgan.'
      };
    }

    default:
      return { correct: false, message: 'Noma’lum topshiriq turi.' };
  }
}
