/**
 * capacity.js — 2. Sig‘im moduli («Suv laboratoriyasi»)
 */
window.CapacityModule = (function () {
  function renderLabOrTask(container, options = {}) {
    const isTask = Boolean(options.targetMl);
    const maxCapacity = 2000;
    let currentMl = 0;

    container.innerHTML = `
      <div class="capacity-lab">
        <div class="beakers-row">
          <div class="beaker-card">
            <div class="beaker-vessel" style="height: 165px; width: 120px;">
              <div id="cap-water-fill" class="beaker-water" style="height: 0%"></div>
            </div>
            <div class="beaker-label">
              Asosiy idish: <strong id="cap-current-ml">0 ml</strong> / 2000 ml
            </div>
            ${isTask ? `<span class="badge badge-blue">Maqsad: ${options.targetMl} ml</span>` : ''}
          </div>
        </div>

        <div class="weight-items-tray">
          <button type="button" class="btn btn-outline cap-pour-btn" data-ml="250">
            <i class="fa-solid fa-glass-water" style="color:#06B6D4"></i> +250 ml stakan
          </button>
          <button type="button" class="btn btn-outline cap-pour-btn" data-ml="500">
            <i class="fa-solid fa-bottle-water" style="color:#0284C7"></i> +500 ml idish
          </button>
          <button type="button" class="btn btn-outline cap-pour-btn" data-ml="1000">
            <i class="fa-solid fa-jug-detergent" style="color:#4361EE"></i> +1 litr (1000 ml)
          </button>
          <button type="button" id="cap-empty-btn" class="btn btn-red">
            <i class="fa-solid fa-rotate-left"></i> Bo‘shatish
          </button>
          ${isTask ? `<button type="button" id="cap-check-btn" class="btn btn-primary"><i class="fa-solid fa-check"></i> Tekshirish</button>` : ''}
        </div>
      </div>
    `;

    const waterFill = container.querySelector('#cap-water-fill');
    const labelEl = container.querySelector('#cap-current-ml');

    function updateBeaker() {
      const pct = Math.min(100, (currentMl / maxCapacity) * 100);
      waterFill.style.height = `${pct}%`;
      const liters = Math.floor(currentMl / 1000);
      const rem = currentMl % 1000;
      labelEl.textContent = liters > 0 ? `${currentMl} ml (${liters} l ${rem} ml)` : `${currentMl} ml`;
    }

    container.querySelectorAll('.cap-pour-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const add = Number(btn.dataset.ml);
        if (currentMl + add <= maxCapacity) {
          currentMl += add;
          window.AudioManager.water();
          updateBeaker();
        }
      });
    });

    container.querySelector('#cap-empty-btn').addEventListener('click', () => {
      currentMl = 0;
      window.AudioManager.click();
      updateBeaker();
    });

    const checkBtn = container.querySelector('#cap-check-btn');
    if (checkBtn && options.onSubmit) {
      checkBtn.addEventListener('click', () => {
        options.onSubmit({ isCorrect: currentMl === options.targetMl, value: currentMl });
      });
    }
  }

  return {
    renderLab: (container) => renderLabOrTask(container, {}),
    renderTask: (container, question, onSubmit) => renderLabOrTask(container, {
      targetMl: question.targetMl,
      onSubmit
    })
  };
})();
