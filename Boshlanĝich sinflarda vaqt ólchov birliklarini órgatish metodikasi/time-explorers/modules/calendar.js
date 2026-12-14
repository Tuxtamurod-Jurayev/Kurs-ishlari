/**
 * Virtual interaktiv kalendar moduli (TZ §4, 6-hudud)
 */
import { getDaysInMonth } from '../js/time-engine.js';

const MONTH_NAMES = [
  'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
  'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
];

const WEEKDAYS_SHORT = ['Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh', 'Ya'];

export function createCalendarPicker(container, {
  year = 2026,
  month = 3,
  allowMonthSwitch = false,
  onSelect = null
} = {}) {
  let curYear = year;
  let curMonth = month;
  let selectedDay = null;

  const widget = document.createElement('div');
  widget.className = 'calendar-widget';
  container.appendChild(widget);

  function render() {
    const daysInMonth = getDaysInMonth(curYear, curMonth);
    // JS Date.getDay(): 0=Sun..6=Sat -> convert to Mon=0..Sun=6
    const jsFirstDay = new Date(curYear, curMonth - 1, 1).getDay();
    const startOffset = (jsFirstDay + 6) % 7;

    let daysHtml = '';
    for (let i = 0; i < startOffset; i++) {
      daysHtml += `<div class="calendar-day calendar-day--empty"></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const col = (startOffset + d - 1) % 7;
      const isWeekend = col >= 5;
      const isSel = selectedDay === d;
      daysHtml += `
        <button type="button" class="calendar-day ${isWeekend ? 'calendar-day--weekend' : ''} ${isSel ? 'calendar-day--selected' : ''}" data-day="${d}">
          ${d}
        </button>
      `;
    }

    widget.innerHTML = `
      <div class="calendar-header">
        ${allowMonthSwitch ? '<button type="button" class="btn-icon" id="cal-prev" aria-label="Oldingi oy"><i class="fa-solid fa-chevron-left"></i></button>' : '<span></span>'}
        <span>${MONTH_NAMES[curMonth - 1]} ${curYear}</span>
        ${allowMonthSwitch ? '<button type="button" class="btn-icon" id="cal-next" aria-label="Keyingi oy"><i class="fa-solid fa-chevron-right"></i></button>' : '<span></span>'}
      </div>
      <div class="calendar-weekdays">
        ${WEEKDAYS_SHORT.map((w) => `<span>${w}</span>`).join('')}
      </div>
      <div class="calendar-days">${daysHtml}</div>
    `;

    widget.querySelectorAll('.calendar-day[data-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDay = Number(btn.dataset.day);
        render();
        if (onSelect) onSelect(selectedDay, curMonth, curYear);
      });
    });

    if (allowMonthSwitch) {
      widget.querySelector('#cal-prev')?.addEventListener('click', () => {
        curMonth -= 1;
        if (curMonth < 1) { curMonth = 12; curYear -= 1; }
        selectedDay = null;
        render();
      });
      widget.querySelector('#cal-next')?.addEventListener('click', () => {
        curMonth += 1;
        if (curMonth > 12) { curMonth = 1; curYear += 1; }
        selectedDay = null;
        render();
      });
    }
  }

  render();

  return {
    getValue: () => selectedDay
  };
}
