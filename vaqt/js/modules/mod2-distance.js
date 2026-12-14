/**
 * 2-MODUL: "O‘lchov Ustasi"
 * 1) "Virtual chizg‘ich va ruletka"
 * 2) "Ko‘z bilan chamala" (mm, sm, dm, m, km)
 * 3) "Yo‘lni ulash" (Uzilgan ko‘prikni birliklarni aylantirib ulash)
 */
window.Module2Distance = (function () {
  let subgameIndex = 0;
  let taskIndex = 0;
  let completedSet = new Set();
  let ctx = null;

  const SUBGAMES = [
    { id: 'mod2_ruler', label: '📐 Virtual chizg‘ich', tasks: () => window.GAME_DATA.mod2.rulerTasks },
    { id: 'mod2_estimate', label: '👀 Ko‘z bilan chamala', tasks: () => window.GAME_DATA.mod2.estimateTasks },
    { id: 'mod2_bridge', label: '🌉 Yo‘lni ulash', tasks: () => window.GAME_DATA.mod2.bridgeTasks }
  ];

  function start(appContext) {
    ctx = appContext;
    subgameIndex = 0;
    taskIndex = 0;
    completedSet = new Set();
    ctx.setHeader('2-MODUL', 'O‘lchov Ustasi');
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
        window.GameState.setModuleStars('mod2', 3);
        ctx.showModuleSummary('mod2', 'O‘lchov Ustasi', '📏', 'O‘lchov Ustasi');
        return;
      }
    }

    ctx.setProgress(taskIndex + 1, tasks.length);
    const task = tasks[taskIndex];
    window.SoundManager.speak(task.question_text);

    if (subgameIndex === 0) renderRulerGame(task);
    else if (subgameIndex === 1) renderEstimateGame(task);
    else renderBridgeGame(task);
  }

  /* -------------------- 1. VIRTUAL CHIZG‘ICH VA RULETKA -------------------- */
  function renderRulerGame(task) {
    let selectedTool = null;
    let sliderVal = 1;
    let solved = false;
    const widthPercent = (task.targetValue / task.maxScale) * 100;

    const stage = ctx.stageEl;
    const ticksHtml = Array.from({ length: task.maxScale }, (_, i) => {
      return `<div class="ruler-tick"><span>${i}</span></div>`;
    }).join('');

    stage.innerHTML = `
      <div class="question-header">
        <div>
          <div class="question-text">${task.question_text}</div>
          <div class="question-sub">1-qadam: Mos o‘lchov asbobini tanla. 2-qadam: Slayder bilan obyekt uzunligini aniq belgilab tekshir!</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      <div class="tool-picker" id="tool-picker">
        <button class="tool-card" data-tool="ruler">📏 Chizg‘ich (sm)</button>
        <button class="tool-card" data-tool="tape">🎗️ Metr lenta / Ruletka (dm, m)</button>
        <button class="tool-card" data-tool="map">🗺️ Xarita (km)</button>
      </div>

      <div class="ruler-workspace">
        <div class="measure-object-row">
          <div class="measured-visual" style="width: ${widthPercent}%; background: ${task.color};">
            <span style="font-size:1.6rem">${task.emoji}</span>
            <span>${task.objectName}</span>
          </div>
        </div>

        <div class="virtual-ruler" title="Virtual shkalali chizg‘ich">
          ${ticksHtml}
          <span style="position:absolute; right:4px; top:26px; font-size:0.72rem; font-weight:800; color:#713f12">${task.maxScale} ${task.unit}</span>
        </div>

        <div class="slider-measure-wrap">
          <label for="measure-slider" style="font-weight:800">Obyekt uzunligini tanlang:</label>
          <input type="range" id="measure-slider" class="big-slider" min="1" max="${task.maxScale}" value="1" />
          <div class="slider-readout" id="slider-readout">1 ${task.unit}</div>
        </div>
      </div>

      <div class="text-center">
        <button class="btn btn-success btn-lg" id="btn-check-measure">O‘lchovni tekshirish ✅</button>
      </div>
    `;

    stage.querySelectorAll('.tool-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        window.SoundManager.playClick();
        selectedTool = btn.dataset.tool;
        stage.querySelectorAll('.tool-card').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });

    const slider = stage.querySelector('#measure-slider');
    const readout = stage.querySelector('#slider-readout');
    slider.addEventListener('input', () => {
      sliderVal = Number(slider.value);
      readout.textContent = `${sliderVal} ${task.unit}`;
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });

    stage.querySelector('#btn-check-measure').addEventListener('click', () => {
      if (solved) return;
      if (!selectedTool) {
        ctx.showFeedback(false, 'Avval yuqoridan mos o‘lchov asbobini (chizg‘ich, metr lenta yoki xarita) tanla!');
        return;
      }
      if (selectedTool === task.correctTool && sliderVal === task.targetValue) {
        solved = true;
        window.GameState.addReward(1, 10);
        ctx.updateHeaderStats();
        ctx.showFeedback(true, `Ajoyib o‘lchov! ${task.objectName} uzunligi ${task.targetValue} ${task.unit}! (+1 ⭐, +10 🪙)`, () => {
          taskIndex += 1;
          renderCurrent();
        });
      } else {
        window.GameState.recordRetry();
        if (selectedTool !== task.correctTool) {
          ctx.showFeedback(false, `Asbobni qayta o‘ylab ko‘r! ${task.hint}`);
        } else {
          ctx.showFeedback(false, `Asbob to‘g‘ri, ammo uzunlikni chizg‘ichning o‘ng uchiga qarab aniqroq hisobla! ${task.hint}`);
        }
      }
    });
  }

  /* -------------------- 2. KO‘Z BILAN CHAMALA -------------------- */
  function renderEstimateGame(task) {
    let solved = false;
    const units = ['mm', 'sm', 'dm', 'm', 'km'];
    const stage = ctx.stageEl;

    stage.innerHTML = `
      <div class="question-header">
        <div>
          <div class="question-text">${task.question_text}</div>
          <div class="question-sub">Obyekt o‘lchamiga eng mos uzunlik birligini bos!</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      <div class="estimate-showcase">
        <div class="estimate-emoji">${task.emoji}</div>
        <div class="estimate-name">${task.name}</div>
      </div>

      <div class="units-row">
        ${units.map((u) => `<button class="unit-btn" data-unit="${u}">${u}</button>`).join('')}
      </div>
    `;

    stage.querySelectorAll('.unit-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (solved) return;
        const chosen = btn.dataset.unit;
        if (chosen === task.correct) {
          solved = true;
          btn.style.background = '#dcfce7';
          btn.style.borderColor = '#16a34a';
          window.GameState.addReward(1, 10);
          ctx.updateHeaderStats();
          ctx.showFeedback(true, `Barakalla! "${task.name}" uchun eng mos birlik — ${task.correct}! (+1 ⭐, +10 🪙)`, () => {
            taskIndex += 1;
            renderCurrent();
          });
        } else {
          btn.classList.add('wrong');
          setTimeout(() => btn.classList.remove('wrong'), 400);
          window.GameState.recordRetry();
          ctx.showFeedback(false, task.hint);
        }
      });
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });
  }

  /* -------------------- 3. YO‘LNI ULASH (KO‘PRIK) -------------------- */
  function renderBridgeGame(task) {
    let solved = false;
    const heroAvatar = window.GameState.get().profile.avatar || '🧑‍🚀';
    const stage = ctx.stageEl;

    stage.innerHTML = `
      <div class="question-header">
        <div>
          <div class="question-text">${task.question_text}</div>
          <div class="question-sub">To‘g‘ri uzunlik taxtachasini ko‘prik bo‘shlig‘iga sudrab qo‘y yoki ustiga bos!</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      <div class="bridge-scene">
        <div class="bridge-hero" id="bridge-hero">${heroAvatar}</div>
        <div class="bridge-bank bank-left"></div>
        <div class="bridge-gap-slot" id="bridge-slot">Kerak: ${task.gapLabel}</div>
        <div class="bridge-bank bank-right"></div>
      </div>

      <div class="draggable-tiles">
        ${task.options
          .map((opt) => `<div class="drag-tile" draggable="true" data-val="${opt}">🪵 ${opt}</div>`)
          .join('')}
      </div>
    `;

    const slot = stage.querySelector('#bridge-slot');
    const hero = stage.querySelector('#bridge-hero');

    function tryPlank(val) {
      if (solved) return;
      if (val === task.correct) {
        solved = true;
        slot.classList.add('repaired');
        slot.textContent = `${task.gapLabel} = ${val}`;
        hero.classList.add('crossed');
        window.GameState.addReward(1, 15);
        ctx.updateHeaderStats();
        ctx.showFeedback(true, `Ko‘prik ulandi! ${task.gapLabel} = ${val}. Qahramonimiz o‘tib oldi! (+1 ⭐, +15 🪙)`, () => {
          taskIndex += 1;
          renderCurrent();
        });
      } else {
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
        tryPlank(tile.dataset.val);
      });
    });

    slot.addEventListener('dragover', (e) => {
      e.preventDefault();
      slot.classList.add('drag-over');
    });
    slot.addEventListener('dragleave', () => slot.classList.remove('drag-over'));
    slot.addEventListener('drop', (e) => {
      e.preventDefault();
      slot.classList.remove('drag-over');
      const val = e.dataTransfer.getData('text/plain');
      if (val) tryPlank(val);
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });
  }

  return { start };
})();
