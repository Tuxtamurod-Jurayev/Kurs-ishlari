(function (global) {
  'use strict';

  let appState = null;
  let session = null;
  let timerInterval = null;

  function init(state) {
    appState = state;
  }

  function clearTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function startAdventureStage(regionId, stageIndex) {
    const region = global.ProgressManager.REGIONS.find((r) => r.id === regionId);
    if (!region) return;

    let diff = Math.min(6, 1 + Math.floor(stageIndex / 1.2));
    if (global.ProgressManager.hasRepeatedMistakes(appState, regionId)) {
      diff = Math.max(1, diff - 1);
    }

    const tasks = global.QuestionGenerator.generateSessionTasks(regionId, 6, diff, stageIndex);
    startSession({
      mode: 'adventure',
      modeLabel: 'Sarguzasht (O‘rganish)',
      regionId,
      regionName: region.name,
      stageIndex,
      diff,
      tasks,
      timed: false
    });
  }

  function startPracticeMode(config) {
    const { mode, op, diff, count, timed, speedDuration } = config;
    const modeLabels = {
      practice: 'Mashq rejimi',
      test: 'Sinov rejimi',
      speed: 'Tezkor hisoblash',
      compare: 'Amallarni taqqoslash'
    };

    const targetOp = mode === 'compare' ? 'compare' : op;
    const taskCount = mode === 'speed' ? 40 : mode === 'compare' ? 5 : Number(count || 10);
    const tasks = global.QuestionGenerator.generateSessionTasks(targetOp, taskCount, Number(diff || 2), 0);

    startSession({
      mode,
      modeLabel: modeLabels[mode] || 'Mashq',
      regionId: op,
      regionName: modeLabels[mode] || 'Mashq',
      stageIndex: 0,
      diff: Number(diff || 2),
      tasks,
      timed: mode === 'speed' || mode === 'test' || Boolean(timed),
      durationSec: mode === 'speed' ? Number(speedDuration || 60) : (mode === 'test' || timed ? taskCount * 20 : 0)
    });
  }

  function startSession(cfg) {
    clearTimer();
    session = {
      ...cfg,
      currentIndex: 0,
      sessionScore: 0,
      correctCount: 0,
      wrongCount: 0,
      streak: 0,
      attemptsOnCurrent: 0,
      taskStartTime: Date.now(),
      remainingSec: cfg.durationSec || 0,
      reviewLog: [],
      selectedWordOp: null,
      selectedChoice: null
    };

    global.UIController.showView('game');
    updateHud();
    renderCurrentTask();

    const timerEl = document.getElementById('hud-timer');
    if (session.timed && session.remainingSec > 0) {
      timerEl.classList.remove('hidden');
      timerEl.textContent = `⏱️ ${formatTime(session.remainingSec)}`;
      timerInterval = setInterval(() => {
        session.remainingSec -= 1;
        timerEl.textContent = `⏱️ ${formatTime(Math.max(0, session.remainingSec))}`;
        if (session.remainingSec <= 0) {
          clearTimer();
          finishSession();
        }
      }, 1000);
    } else {
      timerEl.classList.add('hidden');
    }
  }

  function updateHud() {
    if (!session) return;
    document.getElementById('hud-region').textContent = session.regionName;
    document.getElementById('hud-stage').textContent = session.mode === 'adventure'
      ? `${session.stageIndex + 1}-bosqich`
      : session.modeLabel;

    const total = session.tasks.length;
    const shownIdx = Math.min(session.currentIndex + 1, total);
    document.getElementById('hud-task').textContent = session.mode === 'speed'
      ? `${shownIdx}`
      : `${shownIdx} / ${total}`;

    const pct = Math.round((session.currentIndex / total) * 100);
    document.getElementById('hud-progress-fill').style.width = `${pct}%`;

    document.getElementById('hud-score').textContent = appState.score;
    document.getElementById('hud-stars').textContent = appState.stars;
    document.getElementById('hud-attempts').textContent = session.attemptsOnCurrent;

    const streakEl = document.getElementById('task-streak-badge');
    if (session.streak >= 2) {
      streakEl.classList.remove('hidden');
      streakEl.textContent = `🔥 Ketma-ket: ${session.streak}`;
    } else {
      streakEl.classList.add('hidden');
    }
  }

  function renderCurrentTask() {
    if (!session) return;
    if (session.currentIndex >= session.tasks.length) {
      finishSession();
      return;
    }

    const task = session.tasks[session.currentIndex];
    session.attemptsOnCurrent = 0;
    session.taskStartTime = Date.now();
    session.selectedWordOp = null;
    session.selectedChoice = null;
    task.scored = false;

    document.getElementById('task-mode-badge').textContent = session.modeLabel;
    document.getElementById('task-concept-badge').textContent = task.concept || 'Matematika';
    document.getElementById('task-prompt').textContent = task.prompt;
    document.getElementById('task-expression').textContent = task.expression;

    // Reset feedback and inverse check
    const fb = document.getElementById('feedback-banner');
    fb.classList.add('hidden');
    fb.classList.remove('success', 'error');
    document.getElementById('btn-next-task').classList.add('hidden');
    document.getElementById('inverse-check-box').classList.add('hidden');
    document.getElementById('inverse-check-msg').textContent = '';
    document.getElementById('inverse-check-input').value = '';
    document.getElementById('step-explanation-area').innerHTML = '';

    // Hide all input modes first
    const numGroup = document.getElementById('numeric-input-group');
    const remWrap = document.getElementById('remainder-wrapper');
    const choicesGroup = document.getElementById('choices-group');
    const compareGroup = document.getElementById('compare-group');
    const wordOpSel = document.getElementById('word-op-selector');
    const numpad = document.getElementById('numpad');

    numGroup.classList.add('hidden');
    remWrap.classList.add('hidden');
    choicesGroup.classList.add('hidden');
    compareGroup.classList.add('hidden');
    wordOpSel.classList.add('hidden');
    numpad.classList.add('hidden');

    const ansInput = document.getElementById('answer-input');
    const remInput = document.getElementById('remainder-input');
    ansInput.value = '';
    remInput.value = '';
    ansInput.className = 'answer-input';
    remInput.className = 'answer-input answer-input-sm';

    if (task.type === 'choice') {
      choicesGroup.classList.remove('hidden');
      choicesGroup.innerHTML = '';
      task.choices.forEach((ch) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.textContent = ch;
        btn.addEventListener('click', () => {
          global.SoundManager.playClick();
          choicesGroup.querySelectorAll('.choice-btn').forEach((b) => b.classList.remove('selected'));
          btn.classList.add('selected');
          session.selectedChoice = ch;
        });
        choicesGroup.appendChild(btn);
      });
    } else if (task.type === 'compare') {
      compareGroup.classList.remove('hidden');
      compareGroup.innerHTML = '';
      task.items.forEach((item, idx) => {
        compareGroup.innerHTML += `
          <div class="compare-item">
            <span class="compare-expr">${item.expr} =</span>
            <input type="text" inputmode="numeric" class="compare-input" data-cmp-idx="${idx}" placeholder="?">
          </div>
        `;
      });
    } else {
      numGroup.classList.remove('hidden');
      numpad.classList.remove('hidden');
      if (task.type === 'division_remainder') {
        remWrap.classList.remove('hidden');
      }
      if (task.type === 'word_problem') {
        wordOpSel.classList.remove('hidden');
        wordOpSel.querySelectorAll('.op-btn').forEach((btn) => {
          btn.classList.remove('selected');
          btn.onclick = () => {
            global.SoundManager.playClick();
            wordOpSel.querySelectorAll('.op-btn').forEach((b) => b.classList.remove('selected'));
            btn.classList.add('selected');
            session.selectedWordOp = btn.dataset.op;
            const sym = global.ArithmeticEngine.opSymbol(session.selectedWordOp);
            document.getElementById('task-expression').textContent = `${task.a} ${sym} ${task.b} = ?`;
          };
        });
      }
      setTimeout(() => ansInput.focus(), 50);
    }

    document.getElementById('btn-submit-answer').disabled = false;
    global.LearningModule.renderVisualModel(task, document.getElementById('visual-model-area'), false);
    updateHud();
  }

  function showFeedback(isSuccess, title, text, allowNext) {
    const fb = document.getElementById('feedback-banner');
    fb.classList.remove('hidden', 'success', 'error');
    fb.classList.add(isSuccess ? 'success' : 'error');
    document.getElementById('feedback-icon').textContent = isSuccess ? '🎉' : '💡';
    document.getElementById('feedback-title').textContent = title;
    document.getElementById('feedback-text').textContent = text;
    const nextBtn = document.getElementById('btn-next-task');
    if (allowNext) {
      nextBtn.classList.remove('hidden');
    } else {
      nextBtn.classList.add('hidden');
    }
  }

  function submitAnswer() {
    if (!session) return;
    const task = session.tasks[session.currentIndex];
    if (!task || task.scored) return;

    const { ArithmeticEngine, ProgressManager, LearningModule, SoundManager, StorageManager } = global;
    let isCorrect = false;
    let userDisplay = '';
    let expectedDisplay = String(task.answer);

    if (task.type === 'choice') {
      if (!session.selectedChoice) {
        showFeedback(false, 'Variant tanlang!', 'Iltimos, javob variantlaridan birini tanlang.', false);
        return;
      }
      userDisplay = session.selectedChoice;
      isCorrect = session.selectedChoice === String(task.answer);
    } else if (task.type === 'compare') {
      const inputs = Array.from(document.querySelectorAll('.compare-input'));
      for (const inp of inputs) {
        const parsed = ArithmeticEngine.parseIntegerInput(inp.value);
        if (!parsed.valid) {
          showFeedback(false, 'Tekshiring!', parsed.error, false);
          inp.focus();
          return;
        }
      }
      isCorrect = inputs.every((inp, idx) => Number(inp.value.trim()) === task.items[idx].answer);
      userDisplay = inputs.map((inp, idx) => `${task.items[idx].expr}=${inp.value.trim()}`).join(', ');
      expectedDisplay = task.items.map((it) => `${it.expr}=${it.answer}`).join(', ');
    } else {
      if (task.type === 'word_problem' && !session.selectedWordOp) {
        showFeedback(false, 'Amalni tanlang!', 'Avval 1-qadamda qaysi amalni (+, −, ×, ÷) bajarishni tanlang.', false);
        return;
      }
      const rawAns = document.getElementById('answer-input').value;
      const parsedAns = ArithmeticEngine.parseIntegerInput(rawAns);
      if (!parsedAns.valid) {
        showFeedback(false, 'Xato kiritish!', parsedAns.error, false);
        return;
      }

      if (task.type === 'division_remainder') {
        const rawRem = document.getElementById('remainder-input').value;
        const parsedRem = ArithmeticEngine.parseIntegerInput(rawRem === '' ? '0' : rawRem);
        if (!parsedRem.valid) {
          showFeedback(false, 'Qoldiq xatosi!', parsedRem.error, false);
          return;
        }
        const remCheck = ArithmeticEngine.validateRemainder(Number(parsedRem.value), task.b);
        if (!remCheck.valid) {
          showFeedback(false, 'Qoldiq qoidasi!', remCheck.error, false);
          return;
        }
        isCorrect = Number(parsedAns.value) === task.answer && Number(parsedRem.value) === task.remainder;
        userDisplay = `${parsedAns.value} (qoldiq ${parsedRem.value})`;
        expectedDisplay = `${task.answer} (qoldiq ${task.remainder})`;
      } else {
        const opMatches = task.type !== 'word_problem' || session.selectedWordOp === task.op;
        isCorrect = opMatches && String(parsedAns.value) === String(task.answer);
        userDisplay = String(parsedAns.value);
      }
    }

    session.attemptsOnCurrent += 1;
    updateHud();

    // Sinov rejimi: javobni darhol ko'rsatmay, keyingi savolga o'tadi
    if (session.mode === 'test') {
      task.scored = true;
      const elapsed = Date.now() - session.taskStartTime;
      ProgressManager.recordTaskResult(appState, task.opCategory, isCorrect, elapsed);
      if (isCorrect) {
        session.correctCount += 1;
        session.sessionScore += 10;
        appState.score += 10;
      } else {
        session.wrongCount += 1;
      }
      session.reviewLog.push({
        expr: task.expression,
        user: userDisplay,
        expected: expectedDisplay,
        isCorrect
      });
      StorageManager.save(appState);
      nextTask();
      return;
    }

    if (isCorrect) {
      task.scored = true;
      SoundManager.playCorrect();
      const elapsed = Date.now() - session.taskStartTime;
      ProgressManager.recordTaskResult(appState, task.opCategory, true, elapsed);

      let pts = 10;
      if (session.attemptsOnCurrent === 1) pts += 5;
      session.streak += 1;
      if (session.streak > 0 && session.streak % 5 === 0) pts += 15;

      session.correctCount += 1;
      session.sessionScore += pts;
      appState.score += pts;
      if (appState.score > appState.highScore) appState.highScore = appState.score;

      LearningModule.renderVisualModel(task, document.getElementById('visual-model-area'), true);
      showStepExplanation(task);

      const ansInput = document.getElementById('answer-input');
      ansInput.classList.add('correct');
      document.getElementById('btn-submit-answer').disabled = true;

      showFeedback(
        true,
        'Barakalla! To‘g‘ri javob!',
        `+${pts} ball qo‘shildi. ${session.streak % 5 === 0 ? '🔥 5 ta ketma-ket to‘g‘ri javob uchun +15 bonus!' : ''}`,
        true
      );

      // Show inverse check if applicable
      if (task.allowInverseCheck && session.mode !== 'speed') {
        const inv = ArithmeticEngine.getInverseCheck(task.a, task.b, task.op, task.answer);
        if (inv) {
          const invBox = document.getElementById('inverse-check-box');
          invBox.classList.remove('hidden');
          document.getElementById('inverse-check-prompt').textContent = inv.prompt;
          document.getElementById('inverse-check-expr').textContent = inv.expr;
          document.getElementById('btn-verify-inverse').onclick = () => {
            const val = document.getElementById('inverse-check-input').value.trim();
            const msgEl = document.getElementById('inverse-check-msg');
            if (Number(val) === inv.expected) {
              SoundManager.playCorrect();
              msgEl.style.color = '#16A34A';
              msgEl.textContent = '✅ Ajoyib! Teskari amal bilan to‘g‘riligini isbotladingiz!';
            } else {
              SoundManager.playWrong();
              msgEl.style.color = '#EF476F';
              msgEl.textContent = `Qayta urinib ko‘ring. Javob ${inv.expected} bo‘lishi kerak.`;
            }
          };
        }
      }

      StorageManager.save(appState);
      updateHud();

      if (session.mode === 'speed') {
        setTimeout(() => nextTask(), 450);
      }
    } else {
      SoundManager.playWrong();
      session.streak = 0;
      session.wrongCount += 1;
      ProgressManager.recordTaskResult(appState, task.opCategory, false, Date.now() - session.taskStartTime);
      StorageManager.save(appState);

      const ansInput = document.getElementById('answer-input');
      ansInput.classList.add('wrong', 'anim-shake');
      setTimeout(() => ansInput.classList.remove('anim-shake'), 450);

      let hintMsg = 'Qayta urinib ko‘ring! Ko‘rgazmali modelga e’tibor bering.';
      if (task.type === 'word_problem' && session.selectedWordOp !== task.op) {
        hintMsg = `Tanlangan amal (${ArithmeticEngine.opName(session.selectedWordOp)}) masala shartiga mos emas. Matnni qayta o‘qing!`;
      }
      showStepExplanation(task);
      showFeedback(false, 'Xato javob', hintMsg, false);
      updateHud();
    }
  }

  function showStepExplanation(task) {
    const el = document.getElementById('step-explanation-area');
    if (task.a !== undefined && task.b !== undefined && task.op) {
      const steps = global.ArithmeticEngine.explainStepByStep(task.a, task.b, task.op);
      if (steps.length > 0) {
        el.innerHTML = `<strong>Qadam-baqadam izoh:</strong><ol>${steps.map((s) => `<li>${s}</li>`).join('')}</ol>`;
        return;
      }
    }
    el.innerHTML = `<strong>Izoh:</strong> ${task.prompt}`;
  }

  function nextTask() {
    if (!session) return;
    session.currentIndex += 1;
    renderCurrentTask();
  }

  function finishSession() {
    clearTimer();
    if (!session) return;
    global.SoundManager.playStageComplete();

    const answered = session.correctCount + (session.mode === 'test' ? session.wrongCount : 0);
    const total = session.mode === 'speed' ? Math.max(1, session.currentIndex) : session.tasks.length;
    const accuracy = Math.min(100, Math.round((session.correctCount / Math.max(1, total)) * 100));

    let starsEarned = 1;
    if (session.mode === 'adventure') {
      starsEarned = global.ProgressManager.completeStage(
        appState,
        session.regionId,
        session.stageIndex,
        accuracy
      );
      global.StorageManager.save(appState);
    } else {
      if (accuracy >= 100) starsEarned = 3;
      else if (accuracy >= 90) starsEarned = 2;
      else if (accuracy < 50) starsEarned = 0;
    }

    document.getElementById('summary-stars').textContent = starsEarned > 0
      ? '⭐'.repeat(starsEarned) + '☆'.repeat(3 - starsEarned)
      : '💪';
    document.getElementById('summary-title').textContent = session.mode === 'test'
      ? 'Sinov yakunlandi!'
      : 'Bosqich yakunlandi!';
    document.getElementById('summary-subtitle').textContent = `${session.regionName} · Aniqlik: ${accuracy}%`;

    document.getElementById('summary-stats').innerHTML = `
      <div class="stat-box"><div class="stat-box-val">${session.correctCount}</div><div class="stat-box-lbl">To‘g‘ri</div></div>
      <div class="stat-box"><div class="stat-box-val" style="color:var(--orange)">+${session.sessionScore}</div><div class="stat-box-lbl">Ball</div></div>
      <div class="stat-box"><div class="stat-box-val" style="color:var(--green)">${accuracy}%</div><div class="stat-box-lbl">Natija</div></div>
    `;

    const reviewEl = document.getElementById('summary-review');
    if (session.mode === 'test' && session.reviewLog.length > 0) {
      reviewEl.classList.remove('hidden');
      reviewEl.innerHTML = '<strong>Javoblar tahlili:</strong>' + session.reviewLog.map((r, i) => `
        <div style="margin-top:6px;color:${r.isCorrect ? '#16A34A' : '#EF476F'}">
          ${i + 1}. ${r.expr} → Siz: <b>${r.user}</b> ${r.isCorrect ? '✅' : `❌ (To‘g‘ri: ${r.expected})`}
        </div>
      `).join('');
    } else {
      reviewEl.classList.add('hidden');
    }

    const nextBtn = document.getElementById('btn-summary-next');
    if (session.mode === 'adventure' && session.stageIndex + 1 < 6) {
      nextBtn.classList.remove('hidden');
      nextBtn.onclick = () => {
        global.UIController.closeModal('modal-summary');
        startAdventureStage(session.regionId, session.stageIndex + 1);
      };
    } else {
      nextBtn.classList.add('hidden');
    }

    document.getElementById('btn-summary-retry').onclick = () => {
      global.UIController.closeModal('modal-summary');
      if (session.mode === 'adventure') {
        startAdventureStage(session.regionId, session.stageIndex);
      } else {
        global.UIController.showView('practice');
      }
    };

    document.getElementById('btn-summary-home').onclick = () => {
      global.UIController.closeModal('modal-summary');
      global.UIController.renderHome(appState);
      global.UIController.showView('home');
    };

    global.UIController.openModal('modal-summary');
  }

  function exitToHome() {
    clearTimer();
    session = null;
    global.UIController.renderHome(appState);
    global.UIController.showView('home');
  }

  function showHint() {
    if (!session) return;
    const task = session.tasks[session.currentIndex];
    showStepExplanation(task);
  }

  function replayVisual() {
    if (!session) return;
    const task = session.tasks[session.currentIndex];
    global.LearningModule.renderVisualModel(task, document.getElementById('visual-model-area'), Boolean(task.scored));
  }

  global.GameEngine = {
    init,
    startAdventureStage,
    startPracticeMode,
    submitAnswer,
    nextTask,
    exitToHome,
    showHint,
    replayVisual
  };
})(window);
