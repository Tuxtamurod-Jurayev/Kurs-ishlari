(function (global) {
  'use strict';

  function renderNumberLineSVG(start, step, op) {
    const isAdd = op === '+';
    const end = isAdd ? start + step : start - step;
    const minVal = Math.max(0, Math.min(start, end) - 2);
    const maxVal = Math.max(start, end) + 2;
    const span = Math.max(6, maxVal - minVal);
    const width = 420;
    const height = 120;
    const padX = 28;
    const yLine = 82;

    const toX = (val) => padX + ((val - minVal) / span) * (width - padX * 2);

    let ticks = '';
    for (let v = minVal; v <= maxVal; v++) {
      const x = toX(v);
      const isHighlight = v === start || v === end;
      ticks += `
        <line x1="${x}" y1="${yLine - 6}" x2="${x}" y2="${yLine + 6}" stroke="${isHighlight ? '#4361EE' : '#94A3B8'}" stroke-width="${isHighlight ? 3 : 2}" />
        <text x="${x}" y="${yLine + 24}" text-anchor="middle" font-size="13" font-weight="${isHighlight ? '800' : '600'}" fill="${v === end ? '#22C55E' : '#1F2937'}">${v}</text>
      `;
    }

    let arcs = '';
    const stepsCount = Math.min(step, 10);
    for (let i = 0; i < stepsCount; i++) {
      const s = isAdd ? start + i : start - i;
      const e = isAdd ? s + 1 : s - 1;
      const x1 = toX(s);
      const x2 = toX(e);
      const mx = (x1 + x2) / 2;
      const arcColor = isAdd ? '#22C55E' : '#EF476F';
      arcs += `<path d="M ${x1} ${yLine - 8} Q ${mx} ${yLine - 42} ${x2} ${yLine - 8}" fill="none" stroke="${arcColor}" stroke-width="2.5" stroke-dasharray="4 2" />`;
    }

    const startX = toX(start);
    const endX = toX(end);

    return `
      <svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:440px;">
        <line x1="${padX - 10}" y1="${yLine}" x2="${width - padX + 10}" y2="${yLine}" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
        ${ticks}
        ${arcs}
        <circle cx="${startX}" cy="${yLine}" r="6" fill="#4361EE"/>
        <circle cx="${endX}" cy="${yLine}" r="7" fill="#22C55E" stroke="#fff" stroke-width="2"/>
        <text x="${(startX + endX) / 2}" y="22" text-anchor="middle" font-size="13" font-weight="800" fill="${isAdd ? '#16A34A' : '#EF476F'}">
          ${isAdd ? `+${step} o‘ngga` : `−${step} chapga`}
        </text>
      </svg>
    `;
  }

  function renderVisualModel(task, container, revealed = false) {
    if (!container || !task) return;
    container.innerHTML = '';

    if (task.visualType === 'numberline' && task.a <= 30 && task.b <= 20) {
      container.innerHTML = renderNumberLineSVG(task.a, task.b, task.op);
      return;
    }

    if (task.visualType === 'objects' && task.op === '+' && task.a <= 20 && task.b <= 20) {
      const g1 = Array(task.a).fill('<span class="obj-item">🍎</span>').join('');
      const g2 = Array(task.b).fill('<span class="obj-item">🍏</span>').join('');
      if (revealed) {
        container.innerHTML = `
          <div class="obj-group anim-merge" style="max-width:340px;">
            ${g1}${g2}
          </div>
          <p class="muted"><strong>Jami birlashdi: ${task.a + task.b} ta olma</strong></p>
        `;
      } else {
        container.innerHTML = `
          <div class="manipulative-groups">
            <div class="obj-group" title="1-qo‘shiluvchi">${g1}</div>
            <span style="font-size:1.6rem;font-weight:800;color:var(--primary)">+</span>
            <div class="obj-group" title="2-qo‘shiluvchi">${g2}</div>
          </div>
          <p class="muted">Ikkala guruhni birlashtirib sanang</p>
        `;
      }
      return;
    }

    if (task.visualType === 'objects' && task.op === '-' && task.a <= 24) {
      let items = '';
      for (let i = 0; i < task.a; i++) {
        const isRemoved = i >= task.a - task.b;
        items += `<span class="obj-item ${isRemoved ? 'removed' : ''}" title="Bosib ko‘ring">🎈</span>`;
      }
      container.innerHTML = `
        <div class="obj-group" style="max-width:340px;">${items}</div>
        <p class="muted">${task.a} ta shardan ${task.b} tasi olib tashlandi</p>
      `;
      container.querySelectorAll('.obj-item').forEach((el) => {
        el.addEventListener('click', () => el.classList.toggle('removed'));
      });
      return;
    }

    if (task.visualType === 'baskets' && task.a <= 8 && task.b <= 10) {
      let baskets = '';
      for (let i = 0; i < task.a; i++) {
        const apples = Array(task.b).fill('🍎').join(' ');
        baskets += `
          <div class="basket-card">
            <div class="basket-label">${i + 1}-savat</div>
            <div style="font-size:1.2rem;">${apples}</div>
          </div>
        `;
      }
      container.innerHTML = `
        <div class="manipulative-groups">${baskets}</div>
        <p class="muted">${Array(task.a).fill(task.b).join(' + ')} = ${task.a} × ${task.b}</p>
      `;
      return;
    }

    if (task.visualType === 'array' && task.a <= 10 && task.b <= 10) {
      let cells = '';
      for (let r = 0; r < task.a; r++) {
        for (let c = 0; c < task.b; c++) {
          cells += `<div class="array-cell">●</div>`;
        }
      }
      container.innerHTML = `
        <div class="array-grid" style="grid-template-columns: repeat(${task.b}, 28px);">
          ${cells}
        </div>
        <p class="muted">${task.a} qator × ${task.b} ustun</p>
      `;
      return;
    }

    if (task.visualType === 'sharing' && task.b <= 8 && task.a <= 60) {
      const q = Math.trunc(task.a / task.b);
      const rem = task.a % task.b;
      if (revealed) {
        let kids = '';
        for (let i = 0; i < task.b; i++) {
          kids += `
            <div class="basket-card">
              <div class="basket-label">👦 ${i + 1}-bola</div>
              <div>${Array(q).fill('🍬').join('')}</div>
              <small><b>${q} ta</b></small>
            </div>
          `;
        }
        const remHtml = rem > 0
          ? `<div class="basket-card" style="border-color:var(--pink);"><div class="basket-label">Ortib qoldi (Qoldiq)</div><div>${Array(rem).fill('🍬').join('')}</div><small><b>${rem} ta</b></small></div>`
          : '';
        container.innerHTML = `<div class="manipulative-groups">${kids}${remHtml}</div>`;
      } else {
        const candies = Array(Math.min(task.a, 36)).fill('🍬').join('');
        container.innerHTML = `
          <div class="obj-group" style="max-width:340px;">${candies}${task.a > 36 ? ` (+${task.a - 36})` : ''}</div>
          <p class="muted">${task.a} ta konfetni ${task.b} ta bolaga teng taqsimlang</p>
        `;
      }
      return;
    }

    if (task.visualType === 'column' && task.a !== undefined && task.b !== undefined) {
      const sym = global.ArithmeticEngine.opSymbol(task.op);
      container.innerHTML = `
        <div class="column-math">
          <div>${task.a}</div>
          <div>${sym} ${task.b}</div>
          <div class="col-line">${revealed ? task.answer : '?'}</div>
        </div>
        <p class="muted">Birliklar ostiga birliklarni, o‘nliklar ostiga o‘nliklarni yozib hisoblang</p>
      `;
      return;
    }

    if (task.visualType === 'property_dist' && task.propData) {
      const { a, b, c } = task.propData;
      container.innerHTML = `
        <div class="manipulative-groups">
          <div class="basket-card" style="border-color:#4361EE;">
            <div class="basket-label">${a} × ${b}</div>
            <strong>${a * b}</strong>
          </div>
          <span style="font-weight:800;font-size:1.4rem;">+</span>
          <div class="basket-card" style="border-color:#22C55E;">
            <div class="basket-label">${a} × ${c}</div>
            <strong>${a * c}</strong>
          </div>
        </div>
        <p class="muted">Umumiy guruhni ikkita qismga ajratib hisoblash oson!</p>
      `;
      return;
    }

    if (task.visualType === 'inverse' && task.invData) {
      const { a, b, res, op1, op2 } = task.invData;
      container.innerHTML = `
        <div style="text-align:center;">
          <div style="font-size:1.3rem;font-weight:800;color:var(--primary);margin-bottom:8px;">
            ${a} ${op1} ${b} = ${res}
          </div>
          <div style="font-size:1.5rem;">⇅</div>
          <div style="font-size:1.3rem;font-weight:800;color:var(--purple);margin-top:8px;">
            ${res} ${op2} ${b} = ${revealed ? a : '?'}
          </div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div style="font-size:3rem;">🧠</div>
      <p class="muted" style="text-align:center;">Misolni diqqat bilan o‘qing va hisoblang!</p>
    `;
  }

  function renderLearningTopic(topic, container) {
    if (!container) return;
    if (topic === 'add') {
      container.innerHTML = `
        <h3>➕ Qo‘shish amali</h3>
        <p><strong>Mazmuni:</strong> Qo‘shish — bu ikki yoki undan ortiq miqdorni birlashtirib, jami sonni (yig‘indini) topishdir.</p>
        <p><strong>Asosiy qismlar:</strong> Qo‘shiluvchi + Qo‘shiluvchi = Yig‘indi.</p>
        <div class="learn-controls">
          <label>1-son: <input type="number" id="learn-a" value="4" min="0" max="15"></label>
          <label>2-son: <input type="number" id="learn-b" value="3" min="0" max="15"></label>
          <button type="button" class="btn btn-primary btn-sm" id="btn-learn-run">Ko‘rsatish</button>
        </div>
        <div id="learn-visual" class="visual-model-area"></div>
      `;
      const update = () => {
        const a = Math.max(0, Math.min(15, Number(document.getElementById('learn-a').value) || 0));
        const b = Math.max(0, Math.min(15, Number(document.getElementById('learn-b').value) || 0));
        document.getElementById('learn-visual').innerHTML = renderNumberLineSVG(a, b, '+') +
          `<p><strong>${a} + ${b} = ${a + b}</strong></p>`;
      };
      document.getElementById('btn-learn-run').addEventListener('click', update);
      update();
    } else if (topic === 'sub') {
      container.innerHTML = `
        <h3>➖ Ayirish amali</h3>
        <p><strong>Mazmuni:</strong> Ayirish — bu miqdordan bir qismini olib tashlash yoki ikki son orasidagi farqni topishdir.</p>
        <p><strong>Asosiy qismlar:</strong> Kamayuvchi − Ayiriluvchi = Ayirma.</p>
        <div class="learn-controls">
          <label>Kamayuvchi: <input type="number" id="learn-a" value="9" min="1" max="20"></label>
          <label>Ayiriluvchi: <input type="number" id="learn-b" value="4" min="0" max="20"></label>
          <button type="button" class="btn btn-primary btn-sm" id="btn-learn-run">Ko‘rsatish</button>
        </div>
        <div id="learn-visual" class="visual-model-area"></div>
      `;
      const update = () => {
        let a = Math.max(1, Math.min(20, Number(document.getElementById('learn-a').value) || 1));
        let b = Math.max(0, Math.min(a, Number(document.getElementById('learn-b').value) || 0));
        document.getElementById('learn-b').value = b;
        document.getElementById('learn-visual').innerHTML = renderNumberLineSVG(a, b, '-') +
          `<p><strong>${a} − ${b} = ${a - b}</strong></p>`;
      };
      document.getElementById('btn-learn-run').addEventListener('click', update);
      update();
    } else if (topic === 'mul') {
      container.innerHTML = `
        <h3>✖️ Ko‘paytirish amali</h3>
        <p><strong>Mazmuni:</strong> Ko‘paytirish — bir xil qo‘shiluvchilarning yig‘indisini tez topish usuli.</p>
        <p><strong>Masalan:</strong> 4 × 3 = 3 + 3 + 3 + 3 = 12.</p>
        <div class="learn-controls">
          <label>Guruhlar (qator): <input type="number" id="learn-a" value="3" min="1" max="8"></label>
          <label>Har birida: <input type="number" id="learn-b" value="4" min="1" max="8"></label>
          <button type="button" class="btn btn-primary btn-sm" id="btn-learn-run">Ko‘rsatish</button>
        </div>
        <div id="learn-visual" class="visual-model-area"></div>
      `;
      const update = () => {
        const a = Math.max(1, Math.min(8, Number(document.getElementById('learn-a').value) || 1));
        const b = Math.max(1, Math.min(8, Number(document.getElementById('learn-b').value) || 1));
        renderVisualModel({ visualType: 'baskets', a, b, op: '*' }, document.getElementById('learn-visual'), true);
      };
      document.getElementById('btn-learn-run').addEventListener('click', update);
      update();
    } else if (topic === 'div') {
      container.innerHTML = `
        <h3>➗ Bo‘lish amali</h3>
        <p><strong>Mazmuni:</strong> Bo‘lish — narsalarni teng qismlarga taqsimlash yoki teng guruhlarga ajratishdir.</p>
        <p><strong>Eslab qoling:</strong> Sonni <strong>0 ga bo‘lish mumkin emas!</strong> Qoldiq har doim bo‘luvchidan kichik bo‘ladi.</p>
        <div class="learn-controls">
          <label>Bo‘linuvchi: <input type="number" id="learn-a" value="14" min="1" max="30"></label>
          <label>Bo‘luvchi: <input type="number" id="learn-b" value="4" min="1" max="6"></label>
          <button type="button" class="btn btn-primary btn-sm" id="btn-learn-run">Taqsimlash</button>
        </div>
        <div id="learn-visual" class="visual-model-area"></div>
      `;
      const update = () => {
        const a = Math.max(1, Math.min(30, Number(document.getElementById('learn-a').value) || 1));
        const b = Math.max(1, Math.min(6, Number(document.getElementById('learn-b').value) || 1));
        renderVisualModel({ visualType: 'sharing', a, b, op: '/' }, document.getElementById('learn-visual'), true);
      };
      document.getElementById('btn-learn-run').addEventListener('click', update);
      update();
    } else if (topic === 'props') {
      container.innerHTML = `
        <h3>🧪 Arifmetik amallar xossalari</h3>
        <ul class="mode-info-list">
          <li><strong>O‘rin almashtirish xossasi:</strong> <code>4 + 7 = 7 + 4 = 11</code> va <code>3 × 5 = 5 × 3 = 15</code>. Sonlar o‘rni almashsa ham natija o‘zgarmaydi!</li>
          <li><strong>Guruhlash xossasi:</strong> <code>(2 + 3) + 4 = 2 + (3 + 4) = 9</code>. Qavslarni istagancha ko‘chirish mumkin.</li>
          <li><strong>Taqsimot xossasi:</strong> <code>4 × (5 + 3) = 4 × 5 + 4 × 3 = 20 + 12 = 32</code>.</li>
          <li><strong>Nol va bir bilan amallar:</strong> <code>a + 0 = a</code>, <code>a − 0 = a</code>, <code>a × 1 = a</code>, <code>a × 0 = 0</code>, <code>a ÷ 1 = a</code>.</li>
        </ul>
      `;
    } else if (topic === 'inv') {
      container.innerHTML = `
        <h3>🔄 Teskari amallar</h3>
        <p>Har bir amalning o‘ziga teskari amali bor. Biz undan javobimizni tekshirish uchun foydalanamiz!</p>
        <ul class="mode-info-list">
          <li><strong>Qo‘shish va Ayirish:</strong> <code>7 + 5 = 12</code> bo‘lsa, demak <code>12 − 5 = 7</code> va <code>12 − 7 = 5</code>.</li>
          <li><strong>Ko‘paytirish va Bo‘lish:</strong> <code>4 × 6 = 24</code> bo‘lsa, demak <code>24 ÷ 6 = 4</code> va <code>24 ÷ 4 = 6</code>.</li>
        </ul>
      `;
    }
  }

  global.LearningModule = {
    renderVisualModel,
    renderLearningTopic
  };
})(window);
