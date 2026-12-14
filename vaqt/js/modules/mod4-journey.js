/**
 * 4-MODUL: "Katta Sayohat" (S = v · t, v = S : t, t = S : v)
 * + YAKUNIY BOSQICH: "Katta Musobaqa"
 */
window.Module4Journey = (function () {
  let taskIndex = 0;
  let ctx = null;
  let isFinalMode = false;
  let finalScore = 0;

  function start(appContext, finalMode = false) {
    ctx = appContext;
    isFinalMode = finalMode;
    taskIndex = 0;
    finalScore = 0;
    ctx.renderTabs([]); // Tablar kerak emas

    if (isFinalMode) {
      ctx.setHeader('YAKUNIY BOSQICH', '🏆 Katta Musobaqa');
      renderFinalQuestion();
    } else {
      ctx.setHeader('4-MODUL', '🗺️ Katta Sayohat');
      renderJourneyQuestion();
    }
  }

  /* -------------------- 4-MODUL: KATTA SAYOHAT -------------------- */
  function buildVisualDiagram(task) {
    const v = task.visual_data;
    const speedTxt = v.speed !== null ? `${v.speed} ${v.speed_unit}` : '? (Tezlik)';
    const timeTxt = v.time !== null ? `${v.time} ${v.time_unit}` : '? (Vaqt)';
    const distTxt = v.distance !== null ? `${v.distance} ${v.distance_unit}` : '? (Masofa)';

    let formulaHint = 'S = v × t';
    if (task.type === 'calculate_speed') formulaHint = 'v = S : t';
    if (task.type === 'calculate_time') formulaHint = 't = S : v';

    return `
      <div class="visual-helper-card">
        <div class="visual-helper-title">📐 Vizual yordamchi chizma va jadval (${formulaHint})</div>
        <svg viewBox="0 0 600 105" style="width:100%; max-height:110px; display:block;">
          <!-- Yo‘l chizig‘i -->
          <line x1="45" y1="68" x2="555" y2="68" stroke="#94a3b8" stroke-width="6" stroke-dasharray="10 8" stroke-linecap="round" />
          <!-- Boshlang‘ich va oxirgi nuqtalar -->
          <circle cx="45" cy="68" r="10" fill="#0ea5e9" />
          <text x="45" y="95" text-anchor="middle" font-size="13" font-weight="800" fill="#0369a1">A (Start)</text>
          <circle cx="555" cy="68" r="10" fill="#22c55e" />
          <text x="555" y="95" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">B (Manzil)</text>

          <!-- Harakat yo‘nalish strelkasi va transport -->
          <line x1="95" y1="42" x2="220" y2="42" stroke="#f97316" stroke-width="4" stroke-linecap="round" />
          <polygon points="220,35 236,42 220,49" fill="#f97316" />
          <text x="72" y="50" font-size="30">${v.emoji}</text>
          <text x="160" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#c2410c">v = ${speedTxt}</text>

          <!-- Masofa yoyi -->
          <text x="340" y="54" text-anchor="middle" font-size="16" font-weight="900" fill="#6d28d9">S = ${distTxt}</text>
          <text x="340" y="92" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">t = ${timeTxt}</text>
        </svg>

        <div class="formula-table">
          <div class="formula-cell ${v.speed === null ? 'unknown' : ''}">
            <small>Tezlik (v)</small>
            <strong>${speedTxt}</strong>
          </div>
          <div class="formula-cell ${v.time === null ? 'unknown' : ''}">
            <small>Vaqt (t)</small>
            <strong>${timeTxt}</strong>
          </div>
          <div class="formula-cell ${v.distance === null ? 'unknown' : ''}">
            <small>Masofa (S)</small>
            <strong>${distTxt}</strong>
          </div>
        </div>
      </div>
    `;
  }

  function renderJourneyQuestion() {
    ctx.hideFeedback();
    const tasks = window.GAME_DATA.mod4;
    if (taskIndex >= tasks.length) {
      window.GameState.setModuleStars('mod4', 3);
      ctx.showModuleSummary('mod4', 'Katta Sayohat', '🗺️', 'Buyuk Sayohatchi');
      return;
    }

    ctx.setProgress(taskIndex + 1, tasks.length);
    const task = tasks[taskIndex];
    const heroAvatar = window.GameState.get().profile.avatar || '🧑‍🚀';
    let solved = false;

    window.SoundManager.speak(task.question_text);

    const stopsHtml = tasks
      .map((t, idx) => {
        const stateCls = idx < taskIndex ? 'done' : idx === taskIndex ? 'active' : '';
        const dotIcon = idx < taskIndex ? '✓' : idx === taskIndex ? heroAvatar : idx + 1;
        return `
          <div class="journey-stop ${stateCls}">
            <div class="stop-dot">${dotIcon}</div>
            <span>${idx + 1}-bekat</span>
          </div>
        `;
      })
      .join('');

    const stage = ctx.stageEl;
    stage.innerHTML = `
      <div class="journey-stops-bar">${stopsHtml}</div>

      <div class="question-header">
        <div>
          <span style="display:inline-block; background:#ede9fe; color:#6d28d9; padding:3px 10px; border-radius:999px; font-size:0.8rem; font-weight:800; margin-bottom:6px;">
            ${task.stopName}
          </span>
          <div class="question-text">${task.question_text}</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
      </div>

      ${buildVisualDiagram(task)}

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
          window.GameState.addReward(1, 15);
          ctx.updateHeaderStats();
          ctx.showFeedback(true, `Barakalla! To‘g‘ri javob: ${task.correct_answer}. Keyingi bekatga yo‘l olamiz! (+1 ⭐, +15 🪙)`, () => {
            taskIndex += 1;
            renderJourneyQuestion();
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
      window.SoundManager.speak(task.question_text);
    });
  }

  /* -------------------- YAKUNIY: KATTA MUSOBAQA -------------------- */
  function renderFinalQuestion() {
    ctx.hideFeedback();
    const tasks = window.GAME_DATA.finalQuiz;
    if (taskIndex >= tasks.length) {
      const earnedStars = finalScore >= 7 ? 3 : finalScore >= 5 ? 2 : 1;
      window.GameState.setModuleStars('final', earnedStars);
      ctx.showModuleSummary('final', 'Katta Musobaqa', '🏆', 'Katta Musobaqa G‘olibi', `${finalScore} / ${tasks.length} ta 1-urinishda to‘g‘ri!`);
      return;
    }

    ctx.setProgress(taskIndex + 1, tasks.length);
    const task = tasks[taskIndex];
    let solved = false;
    let hadMistake = false;

    window.SoundManager.speak(task.question_text);

    const stage = ctx.stageEl;
    stage.innerHTML = `
      <div class="question-header">
        <div>
          <span style="display:inline-block; background:#fef9c3; color:#854d0e; border:2px solid #fde047; padding:3px 12px; border-radius:999px; font-size:0.82rem; font-weight:800; margin-bottom:6px;">
            ${task.tag} • ${taskIndex + 1}-sinov
          </span>
          <div class="question-text">${task.question_text}</div>
        </div>
        <button class="btn btn-tts btn-sm" id="btn-speak-q">🔊 Eshitish</button>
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
          if (!hadMistake) finalScore += 1;
          btn.classList.add('correct');
          window.GameState.addReward(1, 20);
          ctx.updateHeaderStats();
          ctx.showFeedback(true, `Ajoyib! To‘g‘ri javob: ${task.correct_answer}! (+1 ⭐, +20 🪙)`, () => {
            taskIndex += 1;
            renderFinalQuestion();
          });
        } else {
          hadMistake = true;
          btn.classList.add('wrong');
          setTimeout(() => btn.classList.remove('wrong'), 450);
          window.GameState.recordRetry();
          ctx.showFeedback(false, task.hint);
        }
      });
    });

    stage.querySelector('#btn-speak-q').addEventListener('click', () => {
      window.SoundManager.speak(task.question_text);
    });
  }

  return { start };
})();
