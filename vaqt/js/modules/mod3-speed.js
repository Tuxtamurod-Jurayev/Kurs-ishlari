/**
 * 3-MODUL: "Tezlik Poygasi"
 * 1) "Kim tezroq yetib boradi?" (Jonli animatsion poyga va xulosa)
 * 2) "Spidometrni boshqar" (Interaktiv spidometr va transportni topish)
 */
window.Module3Speed = (function () {
  let subgameIndex = 0;
  let taskIndex = 0;
  let completedSet = new Set();
  let ctx = null;

  const SUBGAMES = [
    { id: 'mod3_race', label: '🏁 Kim tezroq yetib boradi?', tasks: () => window.GAME_DATA.mod3.raceTasks },
    { id: 'mod3_speedo', label: '🎛️ Spidometrni boshqar', tasks: () => window.GAME_DATA.mod3.speedoTasks }
  ];

  function start(appContext) {
    ctx = appContext;
    subgameIndex = 0;
    taskIndex = 0;
    completedSet = new Set();
    ctx.setHeader('3-MODUL', 'Tezlik Poygasi');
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
        window.GameState.setModuleStars('mod3', 3);
        ctx.showModuleSummary('mod3', 'Tezlik Poygasi', '🏎️', 'Tezlik Chempioni');
        return;
      }
    }

    ctx.setProgress(taskIndex + 1, tasks.length);
    const task = tasks[taskIndex];
    window.SoundManager.speak(task.question_text);

    if (subgameIndex === 0) renderRaceGame(task);
    else renderSpeedoGame(task);
  }

  /* -------------------- 1. KIM TEZROQ YETIB BORADI? -------------------- */
  function renderRaceGame(task) {
    let raced = false;
    let solved = false;
    const stage = ctx.stageEl;

    stage.innerHTML = `
      <div class="question-header">
        <div>
          <div class="question-text">${task.question_text}</div>
          <div class="question-sub">Avval "Poygani boshlash!" tugmasini bos, keyin pastdagi savolga javob ber.</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      <div class="race-track">
        ${task.racers
          .map(
            (r, idx) => `
          <div class="race-lane">
            <div class="lane-info">
              <span>${r.emoji} ${r.name}</span>
              <span>Tezlik: <strong>${r.speed} ${r.unit}</strong></span>
            </div>
            <div class="lane-road">
              <div class="racer-sprite" id="racer-${idx}">${r.emoji}</div>
              <div class="finish-line"></div>
            </div>
          </div>
        `
          )
          .join('')}
      </div>

      <div class="text-center" style="margin-bottom:18px;">
        <button class="btn btn-gold btn-lg" id="btn-start-race">🏁 Poygani boshlash!</button>
      </div>

      <div id="race-question-area" class="hidden">
        <div class="question-text" style="font-size:1.15rem; text-align:center; margin-bottom:10px;">
          ❓ ${task.followUpQuestion}
        </div>
        <div class="options-grid">
          ${task.options
            .map((opt) => `<button class="option-btn" data-opt="${opt}">${opt}</button>`)
            .join('')}
        </div>
      </div>
    `;

    const startBtn = stage.querySelector('#btn-start-race');
    const qArea = stage.querySelector('#race-question-area');

    startBtn.addEventListener('click', () => {
      if (raced) return;
      raced = true;
      window.SoundManager.playClick();
      startBtn.disabled = true;
      startBtn.textContent = '🏎️ Poyga ketmoqda...';

      task.racers.forEach((r, idx) => {
        const sprite = stage.querySelector(`#racer-${idx}`);
        requestAnimationFrame(() => {
          sprite.style.left = `${r.maxPercent}%`;
        });
      });

      setTimeout(() => {
        startBtn.textContent = '✅ Poyga tugadi! Endi javob ber';
        qArea.classList.remove('hidden');
        window.SoundManager.speak(task.followUpQuestion);
      }, 2850);
    });

    stage.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const val = btn.dataset.opt;
        if (val === task.correct_answer) {
          solved = true;
          btn.classList.add('correct');
          window.GameState.addReward(1, 15);
          ctx.updateHeaderStats();
          ctx.showFeedback(true, `Ajoyib xulosa! To‘g‘ri javob: ${task.correct_answer}! (+1 ⭐, +15 🪙)`, () => {
            taskIndex += 1;
            renderCurrent();
          });
        } else {
          btn.classList.add('wrong');
          setTimeout(() => btn.classList.remove('wrong'), 450);
          window.GameState.recordRetry();
          ctx.showFeedback(false, task.hint);
        }
      });
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(raced ? task.followUpQuestion : task.question_text);
    });
  }

  /* -------------------- 2. SPIDOMETRNI BOSHQAR -------------------- */
  function buildSpeedoSvg(currentSpeed, maxSpeed) {
    // Needle angle from -90deg (0) to +90deg (maxSpeed)
    const ratio = Math.min(1, Math.max(0, currentSpeed / maxSpeed));
    const angle = -90 + ratio * 180;
    return `
      <svg class="speedo-svg" viewBox="0 0 260 160">
        <!-- Outer gauge arc -->
        <path d="M 30 140 A 100 100 0 0 1 230 140" fill="none" stroke="#e2e8f0" stroke-width="22" stroke-linecap="round" />
        <path d="M 30 140 A 100 100 0 0 1 130 40" fill="none" stroke="#4ade80" stroke-width="22" stroke-linecap="round" />
        <path d="M 130 40 A 100 100 0 0 1 200 70" fill="none" stroke="#facc15" stroke-width="22" />
        <path d="M 200 70 A 100 100 0 0 1 230 140" fill="none" stroke="#f97316" stroke-width="22" stroke-linecap="round" />
        <!-- Labels -->
        <text x="24" y="156" font-size="13" font-weight="800" fill="#475569">0</text>
        <text x="120" y="25" font-size="13" font-weight="800" fill="#475569">${Math.round(maxSpeed / 2)}</text>
        <text x="220" y="156" font-size="13" font-weight="800" fill="#475569">${maxSpeed}</text>
        <!-- Needle -->
        <g id="speedo-needle" transform="rotate(${angle} 130 140)" style="transition: transform 0.15s ease-out;">
          <line x1="130" y1="140" x2="130" y2="52" stroke="#1e293b" stroke-width="7" stroke-linecap="round" />
        </g>
        <circle cx="130" cy="140" r="13" fill="#0ea5e9" stroke="#ffffff" stroke-width="4" />
      </svg>
    `;
  }

  function renderSpeedoGame(task) {
    let solved = false;
    const stage = ctx.stageEl;

    if (task.mode === 'dial') {
      let curSpeed = 0;
      stage.innerHTML = `
        <div class="question-header">
          <div>
            <div class="question-text">${task.question_text}</div>
            <div class="question-sub">Transport: ${task.emoji} <strong>${task.vehicleName}</strong> — Maqsad: <strong>${task.targetSpeed} km/soat</strong></div>
          </div>
          <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
        </div>

        <div class="speedo-arena">
          <div id="speedo-svg-holder">${buildSpeedoSvg(0, task.maxSpeed)}</div>
          <div class="speedo-value-badge" id="speedo-readout">0 km/soat</div>
          <input type="range" id="speedo-slider" class="big-slider" min="0" max="${task.maxSpeed}" step="${task.step}" value="0" />
          <button class="btn btn-success btn-lg" id="btn-check-speedo">Tezlikni tasdiqlash ✅</button>
        </div>
      `;

      const slider = stage.querySelector('#speedo-slider');
      const readout = stage.querySelector('#speedo-readout');
      const holder = stage.querySelector('#speedo-svg-holder');

      slider.addEventListener('input', () => {
        curSpeed = Number(slider.value);
        readout.textContent = `${curSpeed} km/soat`;
        const ratio = curSpeed / task.maxSpeed;
        const angle = -90 + ratio * 180;
        const needle = holder.querySelector('#speedo-needle');
        if (needle) needle.setAttribute('transform', `rotate(${angle} 130 140)`);
      });

      stage.querySelector('#btn-check-speedo').addEventListener('click', () => {
        if (solved) return;
        if (curSpeed === task.targetSpeed) {
          solved = true;
          window.GameState.addReward(1, 10);
          ctx.updateHeaderStats();
          ctx.showFeedback(true, `A’lo! Spidometr aniq ${task.targetSpeed} km/soat ga sozlandi! (+1 ⭐, +10 🪙)`, () => {
            taskIndex += 1;
            renderCurrent();
          });
        } else {
          window.GameState.recordRetry();
          ctx.showFeedback(false, task.hint);
        }
      });
    } else {
      // mode === 'match'
      stage.innerHTML = `
        <div class="question-header">
          <div>
            <div class="question-text">${task.question_text}</div>
            <div class="question-sub">Spidometr ko‘rsatkichiga qarab to‘g‘ri transport yoki harakatlanuvchini tanla!</div>
          </div>
          <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
        </div>

        <div class="speedo-arena">
          <div>${buildSpeedoSvg(task.targetSpeed, task.maxSpeed)}</div>
          <div class="speedo-value-badge">${task.targetSpeed} km/soat</div>
        </div>

        <div class="options-grid">
          ${task.options.map((opt) => `<button class="option-btn" data-opt="${opt}">${opt}</button>`).join('')}
        </div>
      `;

      stage.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (solved) return;
          if (btn.dataset.opt === task.correct_answer) {
            solved = true;
            btn.classList.add('correct');
            window.GameState.addReward(1, 10);
            ctx.updateHeaderStats();
            ctx.showFeedback(true, `To‘g‘ri topding! ${task.correct_answer} odatda ${task.targetSpeed} km/soat tezlikda yuradi! (+1 ⭐, +10 🪙)`, () => {
              taskIndex += 1;
              renderCurrent();
            });
          } else {
            btn.classList.add('wrong');
            setTimeout(() => btn.classList.remove('wrong'), 450);
            window.GameState.recordRetry();
            ctx.showFeedback(false, task.hint);
          }
        });
      });
    }

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });
  }

  return { start };
})();
