/**
 * 1-MODUL: "Vaqt Qo‘riqchisi"
 * 1) "Soatni to‘g‘rila" (Interaktiv analog soat)
 * 2) "Vaqt tarozisi" (Drag & Drop + Bosib joylashtirish)
 * 3) "Qaysi biri tezroq?" (Davomiylikni o‘sish tartibida saralash)
 */
window.Module1Time = (function () {
  let subgameIndex = 0; // 0: clock, 1: scale, 2: sort
  let taskIndex = 0;
  let completedSet = new Set();
  let ctx = null;

  const SUBGAMES = [
    { id: 'mod1_clock', label: '🕒 Soatni to‘g‘rila', tasks: () => window.GAME_DATA.mod1.clockTasks },
    { id: 'mod1_scale', label: '⚖️ Vaqt tarozisi', tasks: () => window.GAME_DATA.mod1.scaleTasks },
    { id: 'mod1_sort', label: '⏱️ Qaysi biri tezroq?', tasks: () => window.GAME_DATA.mod1.sortTasks }
  ];

  function start(appContext) {
    ctx = appContext;
    subgameIndex = 0;
    taskIndex = 0;
    completedSet = new Set();
    ctx.setHeader('1-MODUL', 'Vaqt Qo‘riqchisi');
    renderTabs();
    renderCurrent();
  }

  function renderTabs() {
    ctx.renderTabs(
      SUBGAMES.map((sg, i) => ({
        label: sg.label,
        active: i === subgameIndex,
        done: completedSet.has(sg.id) || !!window.GameState.get().completedSubgames[sg.id],
        onClick: () => {
          subgameIndex = i;
          taskIndex = 0;
          renderTabs();
          renderCurrent();
        }
      }))
    );
  }

  function renderCurrent() {
    ctx.hideFeedback();
    const tasks = SUBGAMES[subgameIndex].tasks();
    if (taskIndex >= tasks.length) {
      completedSet.add(SUBGAMES[subgameIndex].id);
      window.GameState.completeSubgame(SUBGAMES[subgameIndex].id);
      if (subgameIndex < SUBGAMES.length - 1) {
        subgameIndex += 1;
        taskIndex = 0;
        renderTabs();
        renderCurrent();
        return;
      } else {
        window.GameState.setModuleStars('mod1', 3);
        ctx.showModuleSummary('mod1', 'Vaqt Qo‘riqchisi', '⏰', 'Vaqt Bilimdoni');
        return;
      }
    }

    ctx.setProgress(taskIndex + 1, tasks.length);
    const task = tasks[taskIndex];
    window.SoundManager.speak(task.question_text);

    if (subgameIndex === 0) renderClockGame(task);
    else if (subgameIndex === 1) renderScaleGame(task);
    else renderSortGame(task);
  }

  /* -------------------- 1. SOATNI TO‘G‘RILA -------------------- */
  function renderClockGame(task) {
    let curHour = 12;
    let curMin = 0;
    let solved = false;
    let draggingHand = null;

    const stage = ctx.stageEl;
    stage.innerHTML = `
      <div class="question-header">
        <div>
          <div class="question-text">${task.question_text}</div>
          <div class="question-sub">Soat va minut strelkalarini barmoq/sichqoncha bilan burang yoki tugmalardan foydalaning.</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      <div class="clock-arena">
        <div class="clock-svg-wrap" id="clock-wrap">
          <svg class="clock-svg" id="analog-clock" viewBox="0 0 260 260">
            <circle cx="130" cy="130" r="120" fill="#ffffff" stroke="#38bdf8" stroke-width="10" />
            <circle cx="130" cy="130" r="108" fill="none" stroke="#e0f2fe" stroke-width="3" />
            <g id="clock-marks"></g>
            <!-- Hour Hand -->
            <line id="hour-hand" class="clock-hand" x1="130" y1="130" x2="130" y2="68" stroke="#1e293b" stroke-width="10" stroke-linecap="round" />
            <!-- Minute Hand -->
            <line id="min-hand" class="clock-hand" x1="130" y1="130" x2="130" y2="40" stroke="#0ea5e9" stroke-width="7" stroke-linecap="round" />
            <circle cx="130" cy="130" r="10" fill="#f97316" stroke="#ffffff" stroke-width="3" />
          </svg>
        </div>

        <div class="clock-controls-panel">
          <div class="event-card">
            <div class="event-emoji">${task.emoji}</div>
            <div class="event-title">${task.event}</div>
            <div class="event-target-time">${task.displayTime}</div>
          </div>

          <div class="digital-preview">
            Siz qo‘ygan vaqt: <span id="clock-digital">12:00</span>
          </div>

          <div class="hand-nudge-row">
            <div class="nudge-group">
              <small>Soat (qora)</small>
              <div class="nudge-btns">
                <button class="nudge-btn" id="hr-minus">−</button>
                <button class="nudge-btn" id="hr-plus">+</button>
              </div>
            </div>
            <div class="nudge-group">
              <small>Minut (ko‘k)</small>
              <div class="nudge-btns">
                <button class="nudge-btn" id="min-minus">−</button>
                <button class="nudge-btn" id="min-plus">+</button>
              </div>
            </div>
          </div>

          <button class="btn btn-success btn-lg btn-block" id="btn-check-clock">Tekshirish ✅</button>
        </div>
      </div>
    `;

    // Draw clock numbers & ticks
    const marksGroup = stage.querySelector('#clock-marks');
    for (let i = 0; i < 60; i++) {
      const angle = (i * 6 - 90) * (Math.PI / 180);
      const isHour = i % 5 === 0;
      const r1 = isHour ? 96 : 102;
      const r2 = 108;
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', 130 + r1 * Math.cos(angle));
      line.setAttribute('y1', 130 + r1 * Math.sin(angle));
      line.setAttribute('x2', 130 + r2 * Math.cos(angle));
      line.setAttribute('y2', 130 + r2 * Math.sin(angle));
      line.setAttribute('stroke', isHour ? '#0369a1' : '#94a3b8');
      line.setAttribute('stroke-width', isHour ? '3.5' : '1.5');
      marksGroup.appendChild(line);
    }
    for (let n = 1; n <= 12; n++) {
      const angle = (n * 30 - 90) * (Math.PI / 180);
      const r = 80;
      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('x', 130 + r * Math.cos(angle));
      txt.setAttribute('y', 130 + r * Math.sin(angle) + 6);
      txt.setAttribute('text-anchor', 'middle');
      txt.setAttribute('font-size', '18');
      txt.setAttribute('font-weight', '800');
      txt.setAttribute('fill', '#1e293b');
      txt.textContent = n;
      marksGroup.appendChild(txt);
    }

    const hourHand = stage.querySelector('#hour-hand');
    const minHand = stage.querySelector('#min-hand');
    const digitalEl = stage.querySelector('#clock-digital');
    const svgEl = stage.querySelector('#analog-clock');

    function updateClockVisual() {
      const minDeg = curMin * 6;
      const hourDeg = (curHour % 12) * 30 + curMin * 0.5;
      hourHand.setAttribute('transform', `rotate(${hourDeg} 130 130)`);
      minHand.setAttribute('transform', `rotate(${minDeg} 130 130)`);
      const hh = String(curHour).padStart(2, '0');
      const mm = String(curMin).padStart(2, '0');
      digitalEl.textContent = `${hh}:${mm}`;
    }

    function getPointerAngle(e) {
      const rect = svgEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      let deg = (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 90;
      if (deg < 0) deg += 360;
      return deg;
    }

    hourHand.addEventListener('pointerdown', (e) => {
      if (solved) return;
      draggingHand = 'hour';
      e.target.setPointerCapture(e.pointerId);
    });
    minHand.addEventListener('pointerdown', (e) => {
      if (solved) return;
      draggingHand = 'min';
      e.target.setPointerCapture(e.pointerId);
    });

    svgEl.addEventListener('pointermove', (e) => {
      if (!draggingHand || solved) return;
      const deg = getPointerAngle(e);
      if (draggingHand === 'min') {
        const snapped = Math.round(deg / 30) * 5 % 60;
        curMin = snapped;
      } else {
        let hr = Math.round(deg / 30) % 12;
        if (hr === 0) hr = 12;
        curHour = hr;
      }
      updateClockVisual();
    });

    window.addEventListener('pointerup', () => {
      draggingHand = null;
    });

    stage.querySelector('#hr-minus').addEventListener('click', () => {
      if (solved) return;
      window.SoundManager.playClick();
      curHour = curHour === 1 ? 12 : curHour - 1;
      updateClockVisual();
    });
    stage.querySelector('#hr-plus').addEventListener('click', () => {
      if (solved) return;
      window.SoundManager.playClick();
      curHour = curHour === 12 ? 1 : curHour + 1;
      updateClockVisual();
    });
    stage.querySelector('#min-minus').addEventListener('click', () => {
      if (solved) return;
      window.SoundManager.playClick();
      curMin = (curMin + 55) % 60;
      updateClockVisual();
    });
    stage.querySelector('#min-plus').addEventListener('click', () => {
      if (solved) return;
      window.SoundManager.playClick();
      curMin = (curMin + 5) % 60;
      updateClockVisual();
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });

    stage.querySelector('#btn-check-clock').addEventListener('click', () => {
      if (solved) return;
      const targetH12 = task.targetHour % 12 === 0 ? 12 : task.targetHour % 12;
      if (curHour === targetH12 && curMin === task.targetMinute) {
        solved = true;
        window.GameState.addReward(1, 10);
        ctx.updateHeaderStats();
        ctx.showFeedback(true, `Barakalla! Soat to‘g‘ri ${task.displayTime} ga qo‘yildi! (+1 ⭐, +10 🪙)`, () => {
          taskIndex += 1;
          renderCurrent();
        });
      } else {
        window.GameState.recordRetry();
        ctx.showFeedback(false, task.hint);
      }
    });

    updateClockVisual();
  }

  /* -------------------- 2. VAQT TAROZISI -------------------- */
  function renderScaleGame(task) {
    let solved = false;
    const stage = ctx.stageEl;
    stage.innerHTML = `
      <div class="question-header">
        <div>
          <div class="question-text">${task.question_text}</div>
          <div class="question-sub">To‘g‘ri kartochkani o‘ng pallaga sudrab qo‘y yoki ustiga bos!</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      <div class="scale-arena">
        <div class="scale-visual">
          <div class="scale-beam tilted-left" id="scale-beam">
            <div class="scale-pan pan-left">${task.leftLabel}</div>
            <div class="scale-pan pan-right" id="scale-drop-zone">? <small style="font-size:0.75rem;display:block">Bu yerga qo‘y</small></div>
          </div>
          <div class="scale-pillar"></div>
          <div class="scale-base"></div>
        </div>

        <div class="draggable-tiles" id="scale-tiles">
          ${task.options
            .map(
              (opt) => `
            <div class="drag-tile" draggable="true" data-val="${opt}">${opt}</div>
          `
            )
            .join('')}
        </div>
      </div>
    `;

    const beam = stage.querySelector('#scale-beam');
    const dropZone = stage.querySelector('#scale-drop-zone');

    function evaluateAnswer(val) {
      if (solved) return;
      if (val === task.correct) {
        solved = true;
        beam.classList.remove('tilted-left', 'tilted-right');
        beam.classList.add('balanced');
        dropZone.classList.add('filled');
        dropZone.textContent = val;
        window.GameState.addReward(1, 10);
        ctx.updateHeaderStats();
        ctx.showFeedback(true, `Zo‘r! ${task.leftLabel} = ${task.correct}. Tarozi tenglashdi! (+1 ⭐, +10 🪙)`, () => {
          taskIndex += 1;
          renderCurrent();
        });
      } else {
        beam.classList.remove('tilted-left');
        beam.classList.add('tilted-right');
        dropZone.textContent = val;
        setTimeout(() => {
          if (!solved) {
            beam.classList.remove('tilted-right');
            beam.classList.add('tilted-left');
          }
        }, 650);
        window.GameState.recordRetry();
        ctx.showFeedback(false, task.hint);
      }
    }

    stage.querySelectorAll('.drag-tile').forEach((tile) => {
      tile.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', tile.dataset.val);
      });
      tile.addEventListener('click', () => {
        window.SoundManager.playClick();
        evaluateAnswer(tile.dataset.val);
      });
    });

    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      const val = e.dataTransfer.getData('text/plain');
      if (val) evaluateAnswer(val);
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });
  }

  /* -------------------- 3. QAYSI BIRI TEZROQ? -------------------- */
  function renderSortGame(task) {
    // Shuffle initially so it's not already solved
    let items = [...task.items];
    items.sort((a, b) => b.minutes - a.minutes);
    // Swap middle two for variety
    if (items.length >= 4) {
      [items[0], items[2]] = [items[2], items[0]];
    }
    let solved = false;
    let dragFromIdx = null;

    const stage = ctx.stageEl;

    function drawList() {
      stage.innerHTML = `
        <div class="question-header">
          <div>
            <div class="question-text">${task.question_text}</div>
            <div class="question-sub">Yuqorida eng qisqa (tez) hodisa, pastda eng uzun hodisa tursin. Sudrab yoki ⬆ ⬇ tugmalari bilan joyini almashtir!</div>
          </div>
          <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
        </div>

        <div class="sort-list" id="sort-list">
          ${items
            .map(
              (item, idx) => `
            <div class="sort-item" draggable="true" data-idx="${idx}">
              <div class="sort-item-left">
                <span class="sort-rank">${idx + 1}</span>
                <span class="sort-emoji">${item.emoji}</span>
                <div>
                  <div class="sort-label">${item.label}</div>
                  <div class="sort-duration">${item.durationText}</div>
                </div>
              </div>
              <div class="sort-arrows">
                <button class="nudge-btn move-up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} title="Yuqoriga">⬆</button>
                <button class="nudge-btn move-down" data-idx="${idx}" ${idx === items.length - 1 ? 'disabled' : ''} title="Pastga">⬇</button>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="text-center">
          <button class="btn btn-success btn-lg" id="btn-check-sort">Tartibni tekshirish ✅</button>
        </div>
      `;

      stage.querySelectorAll('.sort-item').forEach((el) => {
        el.addEventListener('dragstart', () => {
          dragFromIdx = Number(el.dataset.idx);
          el.classList.add('dragging');
        });
        el.addEventListener('dragend', () => el.classList.remove('dragging'));
        el.addEventListener('dragover', (e) => e.preventDefault());
        el.addEventListener('drop', (e) => {
          e.preventDefault();
          const toIdx = Number(el.dataset.idx);
          if (dragFromIdx !== null && dragFromIdx !== toIdx) {
            const moved = items.splice(dragFromIdx, 1)[0];
            items.splice(toIdx, 0, moved);
            window.SoundManager.playClick();
            drawList();
          }
          dragFromIdx = null;
        });
      });

      stage.querySelectorAll('.move-up').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          if (idx > 0) {
            [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
            window.SoundManager.playClick();
            drawList();
          }
        });
      });
      stage.querySelectorAll('.move-down').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.idx);
          if (idx < items.length - 1) {
            [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
            window.SoundManager.playClick();
            drawList();
          }
        });
      });

      stage.querySelector('#btn-speak-q').addEventListener('click', () => {
        window.SoundManager.speak(task.question_text);
      });

      stage.querySelector('#btn-check-sort').addEventListener('click', () => {
        if (solved) return;
        const isAscending = items.every((item, i) => i === 0 || items[i - 1].minutes <= item.minutes);
        if (isAscending) {
          solved = true;
          window.GameState.addReward(1, 15);
          ctx.updateHeaderStats();
          ctx.showFeedback(true, 'Ajoyib! Barcha hodisalarni eng qisqasidan eng uzunigacha to‘g‘ri joylashtirding! (+1 ⭐, +15 🪙)', () => {
            taskIndex += 1;
            renderCurrent();
          });
        } else {
          window.GameState.recordRetry();
          ctx.showFeedback(false, task.hint);
        }
      });
    }

    drawList();
  }

  return { start };
})();
