/**
 * time.js — 5. Vaqt moduli («Vaqt minorasi» — interaktiv soat)
 */
window.TimeModule = (function () {
  function renderClock(container, options = {}) {
    const isTask = typeof options.targetHour === 'number';
    let hour = isTask ? 12 : 9;
    let minute = isTask ? 0 : 15;

    const numsHtml = Array.from({ length: 12 }, (_, idx) => {
      const n = idx + 1;
      const angle = (n * 30 - 90) * (Math.PI / 180);
      const x = 105 + Math.cos(angle) * 78;
      const y = 105 + Math.sin(angle) * 78;
      return `<span class="clock-num" style="left:${x}px;top:${y}px">${n}</span>`;
    }).join('');

    container.innerHTML = `
      <div class="clock-lab">
        <div class="analog-clock">
          ${numsHtml}
          <div id="clock-hour-hand" class="clock-hand hour-hand"></div>
          <div id="clock-min-hand" class="clock-hand minute-hand"></div>
          <div class="clock-center-dot"></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;align-items:center;">
          <div id="clock-digital" class="digital-clock-box">09:15</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" id="clock-h-minus" class="btn btn-outline">-1 soat</button>
            <button type="button" id="clock-h-plus" class="btn btn-outline">+1 soat</button>
            <button type="button" id="clock-m-minus" class="btn btn-outline">-15 min</button>
            <button type="button" id="clock-m-plus" class="btn btn-outline">+15 min</button>
          </div>
          ${isTask ? `<button type="button" id="clock-check-btn" class="btn btn-primary"><i class="fa-solid fa-check"></i> Vaqtni tekshirish</button>` : ''}
        </div>
      </div>
    `;

    const hourHand = container.querySelector('#clock-hour-hand');
    const minHand = container.querySelector('#clock-min-hand');
    const digital = container.querySelector('#clock-digital');

    function updateClock() {
      const hDeg = ((hour % 12) * 30) + (minute * 0.5);
      const mDeg = minute * 6;
      hourHand.style.transform = `rotate(${hDeg}deg)`;
      minHand.style.transform = `rotate(${mDeg}deg)`;
      const hStr = String(hour).padStart(2, '0');
      const mStr = String(minute).padStart(2, '0');
      digital.textContent = `${hStr}:${mStr}`;
    }

    container.querySelector('#clock-h-plus').addEventListener('click', () => {
      hour = hour === 12 ? 1 : hour + 1;
      window.AudioManager.click();
      updateClock();
    });
    container.querySelector('#clock-h-minus').addEventListener('click', () => {
      hour = hour === 1 ? 12 : hour - 1;
      window.AudioManager.click();
      updateClock();
    });
    container.querySelector('#clock-m-plus').addEventListener('click', () => {
      minute = (minute + 15) % 60;
      window.AudioManager.click();
      updateClock();
    });
    container.querySelector('#clock-m-minus').addEventListener('click', () => {
      minute = (minute - 15 + 60) % 60;
      window.AudioManager.click();
      updateClock();
    });

    const checkBtn = container.querySelector('#clock-check-btn');
    if (checkBtn && options.onSubmit) {
      checkBtn.addEventListener('click', () => {
        const ok = (hour % 12) === (options.targetHour % 12) && minute === options.targetMinute;
        options.onSubmit({
          isCorrect: ok,
          value: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
        });
      });
    }

    updateClock();
  }

  return {
    renderLab: (container) => renderClock(container, {}),
    renderTask: (container, question, onSubmit) => renderClock(container, {
      targetHour: question.targetHour,
      targetMinute: question.targetMinute,
      onSubmit
    })
  };
})();
