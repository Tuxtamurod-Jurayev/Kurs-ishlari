/**
 * Vaqt sayohatchilari — Standart vaqt hisoblash algoritmlari (TZ §7)
 */

export const TIME_CONSTANTS = {
  SECONDS_PER_MINUTE: 60,
  MINUTES_PER_HOUR: 60,
  HOURS_PER_DAY: 24,
  DAYS_PER_WEEK: 7,
  MONTHS_PER_YEAR: 12,
  DAYS_PER_COMMON_YEAR: 365,
  DAYS_PER_LEAP_YEAR: 366,
  SECONDS_PER_HOUR: 3600,
  SECONDS_PER_DAY: 86400
};

export function pad2(n) {
  return String(Math.max(0, Math.floor(n))).padStart(2, '0');
}

/**
 * Vaqtni sekundga aylantirish (TZ §7.2)
 */
export function timeToSeconds(hours = 0, minutes = 0, seconds = 0) {
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

/**
 * Sekundni soat, minut va sekund ko‘rinishiga aylantirish (TZ §7.3)
 */
export function secondsToTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(Number(totalSeconds)));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return { hours, minutes, seconds };
}

/**
 * Vaqt oralig‘ini hisoblash (sekundlarda, yarim tundan o‘tishni hisobga oladi) (TZ §7.4)
 */
export function calculateDuration(startSeconds, endSeconds) {
  let duration = Number(endSeconds) - Number(startSeconds);
  if (duration < 0) {
    duration += 24 * 60 * 60;
  }
  return duration;
}

/**
 * Analog soat ko‘rsatkichlari burchaklari (TZ §7.5)
 * θ_m = 6m
 * θ_h = 30h + 0.5m
 */
export function getClockAngles(hours, minutes, seconds = 0) {
  const h12 = ((Number(hours) % 12) + 12) % 12;
  const m = ((Number(minutes) % 60) + 60) % 60;
  const s = ((Number(seconds) % 60) + 60) % 60;
  return {
    hourAngle: 30 * h12 + 0.5 * m,
    minuteAngle: 6 * m,
    secondAngle: 6 * s
  };
}

/**
 * Gregorian kalendari bo‘yicha kabisa yilini aniqlash (TZ §4, 7-hudud)
 */
export function isLeapYear(year) {
  const y = Number(year);
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

/**
 * Haqiqiy kalendar bo‘yicha oydagi kunlar soni (1 = Yanvar ... 12 = Dekabr)
 */
export function getDaysInMonth(year, month1To12) {
  const m = Number(month1To12);
  if (m === 2) {
    return isLeapYear(year) ? 29 : 28;
  }
  if ([4, 6, 9, 11].includes(m)) {
    return 30;
  }
  if (m >= 1 && m <= 12) {
    return 31;
  }
  throw new Error(`Noto‘g‘ri oy raqami: ${month1To12}`);
}

export function getDaysInYear(year) {
  return isLeapYear(year) ? 366 : 365;
}

export function formatTime(hours, minutes) {
  return `${pad2(hours)}:${pad2(minutes)}`;
}

export function parseTimeString(str) {
  const match = String(str || '').trim().match(/^(\d{1,2})\s*:\s*(\d{1,2})$/);
  if (!match) return null;
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return { hours, minutes };
}

/**
 * Birliklarni sekundga/kunga/oyga keltirib solishtirish uchun yordamchi
 */
const UNIT_TO_SECONDS = {
  sekund: 1,
  minut: 60,
  soat: 3600,
  sutka: 86400,
  kun: 86400,
  hafta: 7 * 86400
};

export function toBaseSeconds(value, unit) {
  const u = String(unit || '').toLowerCase().trim();
  if (u in UNIT_TO_SECONDS) {
    return Number(value) * UNIT_TO_SECONDS[u];
  }
  return null;
}

export function convertUnit(value, fromUnit, toUnit) {
  const from = String(fromUnit || '').toLowerCase().trim();
  const to = String(toUnit || '').toLowerCase().trim();
  if (from === to) return Number(value);

  if ((from === 'yil' && to === 'oy')) return Number(value) * 12;
  if ((from === 'oy' && to === 'yil')) return Number(value) / 12;

  const sec = toBaseSeconds(value, from);
  if (sec === null || !(to in UNIT_TO_SECONDS)) return null;
  return sec / UNIT_TO_SECONDS[to];
}
