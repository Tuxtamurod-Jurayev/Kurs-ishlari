/**
 * game.js — O‘yin jarayonini boshqarish (Bosqichlar, Mashqlar, Sinov rejimi)
 */
window.GameEngine = (function () {
  let session = null;
  let timerInterval = null;

  const WIDGET_MAP = {
    mass: () => window.MassModule,
    capacity: () => window.CapacityModule,
    length: () => window.LengthModule,
    distance: () => window.DistanceModule,
    time: () => window.TimeModule,
    area: () => window.AreaModule
  };

  function spawnStarBurst() {
    const appState = window.App.getState();
    if (appState.settings.reduceMotion) return;
    const layer = document.getElementById('star-burst-layer');
    if (!layer) return;
    for (let i = 0; i < 12; i++) {
      const star = document.createElement('i');
      star.className = 'fa-solid fa-star burst-star';
      star.style.left = '50%';
      star.style.top = '45%';
      const angle = (Math.PI * 2 * i) / 12;
      const dist = 80 + Math.random() * 120;
      star.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      star.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
      layer.appendChild(star);
      setTimeout(() => star.remove(), 950);
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startSession({ mode, stageId = null, moduleId = null, resumeData = null }) {
    stopTimer();
    const state = window.App.getState();

    if (resumeData) {
      session = resumeData;
    } else {
      let title = '';
      let questions = [];
      const limit = state.settings.taskLimit || 20;

      if (mode === 'stage') {
        const stage = window.GameLevels.getStage(stageId);
        title = stage.title;
        questions = window.QuestionGenerator.getQuestionsForStage(stageId, stage.id >= 7 ? stage.totalTasks : limit);
      } else if (mode === 'practice') {
        const mod = window.GameLevels.getModule(moduleId);
        title = `Amaliy mashq: ${mod.name}`;
        questions = window.QuestionGenerator.getQuestionsForModule(moduleId, limit);
      } else if (mode === 'timed') {
        title = 'Vaqtli sinov rejimi';
        questions = window.QuestionGenerator.getQuestionsForStage(8, 20);
      }

      session = {
        mode,
        stageId,
        moduleId,
        title,
        questions,
        index: 0,
        attempts: 0,
        correctInSession: 0,
        wrongInSession: 0,
        streak: 0,
        hadErrorOnCurrent: false,
        secondsLeft: mode === 'timed' ? 120 : null
      };
    }

    saveResumeState();
    window.Navigation.showScreen('game');
    renderCurrentQuestion();

    if (session.mode === 'timed') {
      const badge = document.getElementById('game-timer-badge');
      badge.classList.remove('hidden');
      updateTimerDisplay();
      timerInterval = setInterval(() => {
        session.secondsLeft--;
        updateTimerDisplay();
        if (session.secondsLeft <= 0) {
          stopTimer();
          finishSession();
        }
      }, 1000);
    } else {
      document.getElementById('game-timer-badge').classList.add('hidden');
    }
  }

  function updateTimerDisplay() {
    const el = document.getElementById('game-timer-val');
    if (!el || session.secondsLeft === null) return;
    const m = Math.floor(Math.max(0, session.secondsLeft) / 60);
    const s = Math.max(0, session.secondsLeft) % 60;
    el.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function saveResumeState() {
    const state = window.App.getState();
    state.lastGameState = session;
    window.StorageService.save(state);
  }

  function clearResumeState() {
    const state = window.App.getState();
    state.lastGameState = null;
    window.StorageService.save(state);
  }

  function renderCurrentQuestion() {
    const q = session.questions[session.index];
    if (!q) {
      finishSession();
      return;
    }

    session.attempts = 0;
    session.hadErrorOnCurrent = false;

    document.getElementById('game-stage-title').textContent = session.title;
    const modeLabels = { stage: 'Bosqich', practice: 'Mashq', timed: 'Vaqtli sinov' };
    document.getElementById('game-mode-badge').textContent = modeLabels[session.mode] || 'O‘yin';

    const diffBadge = document.getElementById('game-diff-badge');
    diffBadge.textContent = q.difficulty || 'Oson';
    diffBadge.className = `badge ${q.difficulty === 'Murakkab' ? 'badge-red' : q.difficulty === 'O‘rta' ? 'badge-amber' : 'badge-green'}`;

    document.getElementById('game-streak-badge').innerHTML = `<i class="fa-solid fa-fire"></i> ${session.streak}`;
    document.getElementById('game-q-counter').textContent = `${session.index + 1} / ${session.questions.length}`;
    const pct = Math.round(((session.index) / session.questions.length) * 100);
    document.getElementById('game-progress-bar').style.width = `${Math.max(4, pct)}%`;

    document.getElementById('question-type-label').textContent = q.topic || 'Topshiriq';
    document.getElementById('question-text').textContent = q.prompt;

    // Reset hint & feedback
    const hintBox = document.getElementById('hint-box');
    hintBox.classList.add('hidden');
    document.getElementById('hint-text').textContent = q.hint || 'Birliklar munosabatini eslang.';

    const feedback = document.getElementById('feedback-banner');
    feedback.classList.add('hidden');
    feedback.classList.remove('success', 'error');

    const interactiveStage = document.getElementById('game-interactive-stage');
    const answerControls = document.getElementById('answer-controls');
    interactiveStage.innerHTML = '';
    answerControls.innerHTML = '';

    if (q.inputType === 'interactive' && WIDGET_MAP[q.widget]) {
      interactiveStage.classList.remove('hidden');
      WIDGET_MAP[q.widget]().renderTask(interactiveStage, q, (result) => {
        handleSubmission(result);
      });
    } else {
      interactiveStage.classList.add('hidden');
      if (q.inputType === 'choice') {
        const grid = document.createElement('div');
        grid.className = 'choices-grid';
        q.choices.forEach(ch => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'choice-btn';
          btn.textContent = ch;
          btn.addEventListener('click', () => handleSubmission(ch, btn));
          grid.appendChild(btn);
        });
        answerControls.appendChild(grid);
      } else {
        const row = document.createElement('div');
        row.className = 'numeric-answer-row';
        row.innerHTML = `
          <input id="game-num-input" class="numeric-input" type="number" step="any" placeholder="Javobni kiriting...">
          ${q.unit ? `<div class="unit-badge-box">${q.unit}</div>` : ''}
          <button id="game-num-submit" class="btn btn-primary" type="button">
            <i class="fa-solid fa-check"></i> Tekshirish
          </button>
        `;
        answerControls.appendChild(row);
        const inp = row.querySelector('#game-num-input');
        const sub = row.querySelector('#game-num-submit');
        sub.addEventListener('click', () => handleSubmission(inp.value));
        inp.addEventListener('keydown', e => {
          if (e.key === 'Enter') handleSubmission(inp.value);
        });
        setTimeout(() => inp.focus(), 50);
      }
    }
  }

  function handleSubmission(userInput, clickedBtn = null) {
    const q = session.questions[session.index];
    if (!q) return;
    const feedback = document.getElementById('feedback-banner');
    if (!feedback.classList.contains('hidden') && feedback.classList.contains('success')) return;

    session.attempts++;
    const isCorrect = window.MathValidator.validateAnswer(q, userInput);
    const state = window.App.getState();

    if (isCorrect) {
      window.AudioManager.correct();
      spawnStarBurst();
      const pts = session.attempts === 1 ? window.ScoringSystem.POINTS.FIRST_TRY : window.ScoringSystem.POINTS.SECOND_TRY;
      state.score += pts;
      state.correctCount++;
      session.correctInSession++;
      session.streak++;

      if (session.streak > 0 && session.streak % 5 === 0) {
        state.score += window.ScoringSystem.POINTS.STREAK_FIVE;
      }

      if (q.moduleId && state.moduleStats[q.moduleId]) {
        state.moduleStats[q.moduleId].correct++;
      }

      if (clickedBtn) clickedBtn.classList.add('correct');

      feedback.className = 'feedback-banner success';
      document.getElementById('feedback-icon-i').className = 'fa-solid fa-circle-check';
      document.getElementById('feedback-title').textContent = `Barakalla! To‘g‘ri javob! (+${pts} ball)`;
      document.getElementById('feedback-detail').textContent = q.explanation || '';
      document.getElementById('btn-retry-question').classList.add('hidden');
      document.getElementById('btn-next-question').classList.remove('hidden');

      window.StorageService.save(state);
      window.App.refreshHUD();
      saveResumeState();
    } else {
      window.AudioManager.wrong();
      session.streak = 0;
      if (!session.hadErrorOnCurrent) {
        session.hadErrorOnCurrent = true;
        session.wrongInSession++;
        state.wrongCount++;
        if (q.moduleId && state.moduleStats[q.moduleId]) {
          state.moduleStats[q.moduleId].wrong++;
        }
        const topicKey = q.topic || 'Umumiy';
        state.mistakeTopics[topicKey] = (state.mistakeTopics[topicKey] || 0) + 1;
        window.StorageService.save(state);
        window.App.refreshHUD();
      }

      if (clickedBtn) clickedBtn.classList.add('wrong');
      const card = document.querySelector('.question-card');
      card.classList.add('shake-error');
      setTimeout(() => card.classList.remove('shake-error'), 350);

      feedback.className = 'feedback-banner error';
      document.getElementById('feedback-icon-i').className = 'fa-solid fa-circle-xmark';
      document.getElementById('feedback-title').textContent = 'Qayta urinib ko‘ring!';
      document.getElementById('feedback-detail').textContent = `${q.hint || ''} ${session.attempts >= 2 ? `To‘g‘ri yechim: ${q.explanation}` : ''}`;
      document.getElementById('btn-retry-question').classList.remove('hidden');
    }
  }

  function nextQuestion() {
    window.AudioManager.click();
    session.index++;
    if (session.index >= session.questions.length) {
      finishSession();
    } else {
      saveResumeState();
      renderCurrentQuestion();
    }
  }

  function retryQuestion() {
    window.AudioManager.click();
    document.getElementById('feedback-banner').classList.add('hidden');
    document.querySelectorAll('.choice-btn.wrong').forEach(b => b.classList.remove('wrong'));
    const inp = document.getElementById('game-num-input');
    if (inp) {
      inp.value = '';
      inp.focus();
    }
  }

  function finishSession() {
    stopTimer();
    clearResumeState();

    const total = session.questions.length || 1;
    const pct = Math.round((session.correctInSession / total) * 100);
    const stars = window.ScoringSystem.calculateStars(pct);
    const state = window.App.getState();

    let bonus = 0;
    let earnedAchievement = null;

    if (session.mode === 'stage' && pct >= 70) {
      bonus += window.ScoringSystem.POINTS.STAGE_COMPLETE;
      if (session.wrongInSession === 0) {
        bonus += window.ScoringSystem.POINTS.PERFECT_STAGE;
      }
      state.score += bonus;

      const prev = state.completedStages[session.stageId];
      state.completedStages[session.stageId] = {
        bestPct: prev ? Math.max(prev.bestPct, pct) : pct,
        stars: prev ? Math.max(prev.stars, stars) : stars,
        attempts: prev ? prev.attempts + 1 : 1
      };

      if (session.stageId >= state.unlockedStage && session.stageId < 8) {
        state.unlockedStage = session.stageId + 1;
      }

      const ach = window.ScoringSystem.getAchievementForStage(session.stageId);
      if (ach && !state.achievements.includes(ach.id)) {
        state.achievements.push(ach.id);
        earnedAchievement = ach;
        window.AudioManager.achievement();
      } else {
        window.AudioManager.stageComplete();
      }
    } else {
      window.AudioManager.stageComplete();
    }

    window.StorageService.save(state);
    window.App.refreshHUD();

    // Populate Stage Complete Modal
    document.getElementById('complete-title').textContent = pct >= 70 ? 'Ajoyib natija!' : 'Mashq yakunlandi!';
    document.getElementById('complete-subtitle').textContent = pct >= 70
      ? 'Siz bosqichni muvaffaqiyatli yakunladingiz!'
      : 'Keyingi bosqichni ochish uchun kamida 70% natija to‘plang.';

    document.getElementById('complete-stars').innerHTML = [1, 2, 3]
      .map(n => `<i class="fa-solid fa-star ${n <= stars ? 'earned' : ''}"></i>`).join(' ');

    document.getElementById('complete-stats').innerHTML = `
      <span class="badge badge-green">Natija: ${pct}%</span>
      <span class="badge badge-blue">To‘g‘ri: ${session.correctInSession}/${total}</span>
      ${bonus > 0 ? `<span class="badge badge-amber">Bonus: +${bonus} ball</span>` : ''}
    `;

    const badgeEl = document.getElementById('complete-badge-earned');
    if (earnedAchievement) {
      badgeEl.classList.remove('hidden');
      badgeEl.innerHTML = `<i class="fa-solid ${earnedAchievement.icon}"></i> Yangi mukofot: «${earnedAchievement.title}»!`;
    } else {
      badgeEl.classList.add('hidden');
    }

    const nextBtn = document.getElementById('btn-complete-next');
    if (session.mode === 'stage' && session.stageId < 8 && pct >= 70) {
      nextBtn.classList.remove('hidden');
      nextBtn.onclick = () => {
        window.Navigation.closeModal('modal-stage-complete');
        startSession({ mode: 'stage', stageId: session.stageId + 1 });
      };
    } else {
      nextBtn.classList.add('hidden');
    }

    window.Navigation.openModal('modal-stage-complete');
  }

  function exitGame() {
    stopTimer();
    window.Navigation.showScreen('map');
    window.App.renderMap();
  }

  return {
    startSession,
    nextQuestion,
    retryQuestion,
    exitGame
  };
})();
