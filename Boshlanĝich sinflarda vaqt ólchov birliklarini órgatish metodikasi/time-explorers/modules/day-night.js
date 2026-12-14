/**
 * Sutka va kun tartibi joylashtirish moduli (TZ §4, 5-hudud)
 */
export function createScheduleMatcher(container, { slots, items, onChange = null } = {}) {
  const assignments = {};
  const grid = document.createElement('div');
  grid.className = 'schedule-grid';

  items.forEach((item, idx) => {
    assignments[item.label] = '';
    const card = document.createElement('div');
    card.className = 'schedule-slot-card';
    card.innerHTML = `
      <div class="schedule-slot-card__title">${item.label}</div>
      <select class="input" id="sched-${idx}" aria-label="${item.label}">
        <option value="">— Tanlang —</option>
        ${slots.map((s) => `<option value="${s}">${s}</option>`).join('')}
      </select>
    `;
    const sel = card.querySelector('select');
    sel.addEventListener('change', () => {
      assignments[item.label] = sel.value;
      if (onChange) onChange({ ...assignments });
    });
    grid.appendChild(card);
  });

  container.appendChild(grid);

  return {
    getValue: () => ({ ...assignments })
  };
}
