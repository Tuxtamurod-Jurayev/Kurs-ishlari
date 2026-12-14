/**
 * Vaqt birliklarini aylantirish kiritish moduli (TZ §6.2)
 */
const ALL_UNITS = ['sekund', 'minut', 'soat', 'sutka', 'hafta', 'kun', 'oy', 'yil'];

export function createConversionInput(container, { defaultUnit = 'minut', onChange = null } = {}) {
  const row = document.createElement('div');
  row.className = 'convert-input-row';
  row.innerHTML = `
    <input type="number" class="input" id="conv-val" placeholder="Javobni kiriting..." aria-label="Sonli qiymat">
    <select id="conv-unit" aria-label="O‘lchov birligi">
      ${ALL_UNITS.map((u) => `<option value="${u}" ${u === defaultUnit ? 'selected' : ''}>${u}</option>`).join('')}
    </select>
  `;
  container.appendChild(row);

  const valInput = row.querySelector('#conv-val');
  const unitSelect = row.querySelector('#conv-unit');

  const emit = () => {
    if (onChange) {
      onChange({ value: valInput.value, unit: unitSelect.value });
    }
  };

  valInput.addEventListener('input', emit);
  unitSelect.addEventListener('change', emit);

  return {
    getValue: () => ({ value: valInput.value, unit: unitSelect.value })
  };
}
