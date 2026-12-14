/**
 * Raqamli soat kiritish va ko‘rsatish moduli
 */
import { pad2 } from '../js/time-engine.js';

export function createDigitalTimeInput(container, { initialHours = 0, initialMinutes = 0, onChange = null } = {}) {
  const box = document.createElement('div');
  box.className = 'digital-time-inputs';
  box.innerHTML = `
    <input type="number" class="input" id="dig-h" min="0" max="23" value="${pad2(initialHours)}" aria-label="Soat">
    <span style="font-size:1.8rem;font-weight:900;">:</span>
    <input type="number" class="input" id="dig-m" min="0" max="59" value="${pad2(initialMinutes)}" aria-label="Minut">
  `;
  container.appendChild(box);

  const hInput = box.querySelector('#dig-h');
  const mInput = box.querySelector('#dig-m');

  const emit = () => {
    if (onChange) {
      onChange(`${pad2(hInput.value || 0)}:${pad2(mInput.value || 0)}`);
    }
  };

  hInput.addEventListener('input', emit);
  mInput.addEventListener('input', emit);

  return {
    getValue: () => `${pad2(hInput.value || 0)}:${pad2(mInput.value || 0)}`,
    reset: () => {
      hInput.value = '00';
      mInput.value = '00';
      emit();
    }
  };
}
