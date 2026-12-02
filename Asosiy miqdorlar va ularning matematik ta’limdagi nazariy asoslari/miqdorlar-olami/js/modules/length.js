/**
 * length.js — 3. Uzunlik moduli («Sehrli chizg‘ich»)
 */
window.LengthModule = (function () {
  function renderRuler(container, options = {}) {
    const isTask = Boolean(options.targetCm);
    const maxCm = 16;
    let objCm = options.targetCm || 8;
    let rulerOffsetPx = 0;

    container.innerHTML = `
      <div class="length-lab">
        <div class="ruler-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <span class="badge badge-green"><i class="fa-solid fa-pencil"></i> ${options.objectName || 'Predmet'}</span>
            ${!isTask ? `
              <div style="display:flex;gap:8px;align-items:center;">
                <label for="lab-len-slider" style="font-weight:800;">Uzunlik: <span id="lab-len-val">${objCm} cm</span></label>
                <input id="lab-len-slider" type="range" min="2" max="15" value="${objCm}">
              </div>
            ` : `<span class="badge badge-blue">Chizg‘ichni sudrab o‘lchang va javobni yozing</span>`}
          </div>

          <div id="len-object-bar" class="measured-object-bar" style="width: ${(objCm / maxCm) * 100}%">
            <i class="fa-solid fa-pencil"></i>
            <span>${options.objectName || 'Predmet'}</span>
          </div>

          <div id="len-ruler" class="ruler-graphic" title="Chizg‘ichni sudrashingiz mumkin">
            ${Array.from({ length: maxCm }, (_, i) => `<div class="ruler-tick">${i}</div>`).join('')}
          </div>
        </div>

        ${isTask ? `
          <div class="numeric-answer-row">
            <input id="len-answer-input" class="numeric-input" type="number" placeholder="Necha cm?" min="1" max="30">
            <div class="unit-badge-box">cm</div>
            <button id="len-check-btn" class="btn btn-primary" type="button"><i class="fa-solid fa-check"></i> Tekshirish</button>
          </div>
        ` : ''}
      </div>
    `;

    const ruler = container.querySelector('#len-ruler');
    let dragging = false;
    let startX = 0;

    ruler.addEventListener('pointerdown', e => {
      dragging = true;
      startX = e.clientX - rulerOffsetPx;
      ruler.setPointerCapture(e.pointerId);
    });
    ruler.addEventListener('pointermove', e => {
      if (!dragging) return;
      rulerOffsetPx = Math.max(-80, Math.min(120, e.clientX - startX));
      ruler.style.transform = `translateX(${rulerOffsetPx}px)`;
    });
    ruler.addEventListener('pointerup', () => { dragging = false; });

    const slider = container.querySelector('#lab-len-slider');
    if (slider) {
      slider.addEventListener('input', () => {
        objCm = Number(slider.value);
        container.querySelector('#lab-len-val').textContent = `${objCm} cm (${objCm * 10} mm)`;
        container.querySelector('#len-object-bar').style.width = `${(objCm / maxCm) * 100}%`;
      });
    }

    const checkBtn = container.querySelector('#len-check-btn');
    if (checkBtn && options.onSubmit) {
      checkBtn.addEventListener('click', () => {
        const val = Number(container.querySelector('#len-answer-input').value);
        options.onSubmit({ isCorrect: val === options.targetCm, value: val });
      });
    }
  }

  return {
    renderLab: (container) => renderRuler(container, {}),
    renderTask: (container, question, onSubmit) => renderRuler(container, {
      objectName: question.objectName,
      targetCm: question.targetCm,
      onSubmit
    })
  };
})();
