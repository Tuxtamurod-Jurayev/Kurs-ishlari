/**
 * Oylar va kabisa yili tekshiruv moduli (TZ §4, 7-hudud)
 */
import { isLeapYear, getDaysInYear, getDaysInMonth } from '../js/time-engine.js';

export function getYearSummary(year) {
  const leap = isLeapYear(year);
  return {
    year,
    isLeap: leap,
    days: getDaysInYear(year),
    februaryDays: getDaysInMonth(year, 2),
    explanation: leap
      ? `${year}-yil kabisa yili (366 kun, Fevral 29 kun).`
      : `${year}-yil oddiy yil (365 kun, Fevral 28 kun).`
  };
}
