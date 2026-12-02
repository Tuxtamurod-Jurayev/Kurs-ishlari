/**
 * mass.js — 1. Massa moduli («Sehrli tarozi» — ikki pallali tarozi)
 */
window.MassModule = (function () {
  const ITEMS = [
    { id: 'apple', name: 'Olma', grams: 250, icon: 'fa-apple-whole', color: '#EF4444' },
    { id: 'bread', name: 'Non', grams: 500, icon: 'fa-bread-slice', color: '#D97706' },
    { id: 'melon', name: 'Qovun', grams: 1000, icon: 'fa-lemon', color: '#22C55E' },
    { id: 'watermelon', name: 'Tarvuz', grams: 2000, icon: 'fa-circle', color: '#15803D' },
    { id: 'sugar', name: 'Shakar (100 g)', grams: 100, icon: 'fa-cube', color: '#4361EE' }
  ];

  function renderScale(container, options = {}) {
    const isTask = Boolean(options.targetMass);
    let leftMass = options.targetMass || 0;
    let rightItems = [];
    let activePan = isTask ? 'right' : 'left';

    container.innerHTML = `
      <div class="scale-lab">
        <div class="scale-stage">
          <div class="scale-readout">
            <span class="badge badge-blue">Chap palla: <strong id="mass-left-val">${leftMass} g</strong></span>
            <span id="mass-balance-status" class="badge badge-amber">Muvozanat kutilmoqda</span>
            <span class="badge badge-green">O‘ng palla: <strong id="mass-right-val">0 g</strong></span>
          </div>
          <div class="scale-beam-wrap">
            <div class="scale-pillar"></div>
            <div class="scale-base"></div>
            <div id="mass-beam" class="scale-beam">
              <div id="pan-left" class="scale-pan left" data-pan="left">
                ${isTask ? `<span class="badge badge-blue">${leftMass} g</span>` : ''}
              </div>
              <div id="pan-right" class="scale-pan right" data-pan="right"></div>
            </div>
          </div>
        </div>

        ${!isTask ? `
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline mass-pan-select active" data-pan="left">Chap pallaga qo‘yish</button>
            <button type="button" class="btn btn-outline mass-pan-select" data-pan="right">O‘ng pallaga qo‘yish</button>
            <button type="button" id="mass-clear-btn" class="btn btn-red"><i class="fa-solid fa-rotate-left"></i> Tozalash</button>
          </div>
        ` : `
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
            <button type="button" id="mass-clear-btn" class="btn btn-outline"><i class="fa-solid fa-rotate-left"></i> Pallani bo‘shatish</button>
            <button type="button" id="mass-check-btn" class="btn btn-primary"><i class="fa-solid fa-check"></i> Tekshirish</button>
          </div>
        `}

        <div class="weight-items-tray">
          ${ITEMS.map(it => `
            <button type="button" class="weight-chip" draggable="true" data-item-id="${it.id}">
              <i class="fa-solid ${it.icon}" style="color:${it.color}"></i>
              <span>${it.name} (${it.grams >= 1000 ? (it.grams / 1000) + ' kg' : it.grams + ' g'})</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    let leftList = [];
    const panLeft = container.querySelector('#pan-left');
    const panRight = container.querySelector('#pan-right');
    const beam = container.querySelector('#mass-beam');
    const leftValEl = container.querySelector('#mass-left-val');
    const rightValEl = container.querySelector('#mass-right-val');
    const statusEl = container.querySelector('#mass-balance-status');

    function updatePhysics() {
      const lTotal = isTask ? leftMass : leftList.reduce((s, x) => s + x.grams, 0);
      const rTotal = rightItems.reduce((s, x) => s + x.grams, 0);
      leftValEl.textContent = `${lTotal} g`;
      rightValEl.textContent = `${rTotal} g`;

      if (!isTask) {
        panLeft.innerHTML = leftList.map(x => `<i class="fa-solid ${x.icon}" title="${x.name}" style="color:${x.color}"></i>`).join('');
      }
      panRight.innerHTML = rightItems.map(x => `<i class="fa-solid ${x.icon}" title="${x.name}" style="color:${x.color}"></i>`).join('');

      const diff = rTotal - lTotal;
      const angle = Math.max(-14, Math.min(14, diff / 150));
      beam.style.transform = `rotate(${angle}deg)`;

      if (lTotal === rTotal && lTotal > 0) {
        statusEl.textContent = 'Muvozanatda! (Teng)';
        statusEl.className = 'badge badge-green';
      } else if (lTotal > rTotal) {
        statusEl.textContent = 'Chap palla og‘irroq';
        statusEl.className = 'badge badge-blue';
      } else if (rTotal > lTotal) {
        statusEl.textContent = 'O‘ng palla og‘irroq';
        statusEl.className = 'badge badge-amber';
      } else {
        statusEl.textContent = 'Buyumlarni qo‘ying';
        statusEl.className = 'badge badge-amber';
      }
    }

    function addItem(itemId, pan) {
      const item = ITEMS.find(i => i.id === itemId);
      if (!item) return;
      window.AudioManager.click();
      if (pan === 'left' && !isTask) leftList.push(item);
      else rightItems.push(item);
      updatePhysics();
    }

    container.querySelectorAll('.weight-chip').forEach(btn => {
      btn.addEventListener('click', () => addItem(btn.dataset.itemId, activePan));
      btn.addEventListener('dragstart', e => {
        e.dataTransfer.setData('text/plain', btn.dataset.itemId);
      });
    });

    [panLeft, panRight].forEach(pan => {
      pan.addEventListener('dragover', e => e.preventDefault());
      pan.addEventListener('drop', e => {
        e.preventDefault();
        const id = e.dataTransfer.getData('text/plain');
        addItem(id, pan.dataset.pan);
      });
    });

    container.querySelectorAll('.mass-pan-select').forEach(btn => {
      btn.addEventListener('click', () => {
        container.querySelectorAll('.mass-pan-select').forEach(b => b.classList.remove('active', 'btn-primary'));
        btn.classList.add('active', 'btn-primary');
        activePan = btn.dataset.pan;
      });
    });

    const clearBtn = container.querySelector('#mass-clear-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        leftList = [];
        rightItems = [];
        updatePhysics();
      });
    }

    const checkBtn = container.querySelector('#mass-check-btn');
    if (checkBtn && options.onSubmit) {
      checkBtn.addEventListener('click', () => {
        const rTotal = rightItems.reduce((s, x) => s + x.grams, 0);
        options.onSubmit({ isCorrect: rTotal === options.targetMass, value: rTotal });
      });
    }

    updatePhysics();
  }

  return {
    renderLab: (container) => renderScale(container, {}),
    renderTask: (container, question, onSubmit) => renderScale(container, {
      targetMass: question.targetMass,
      onSubmit
    })
  };
})();
