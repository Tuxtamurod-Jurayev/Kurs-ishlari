window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.GameEngine = {
  session: null,

  startWorldSession(worldId, isPractice = false) {
    const State = window.AlgebraWorld.State;
    const profile = State.getActiveProfile();
    const world = State.worlds.find((w) => w.id === worldId) || State.worlds[0];
    const questions = window.AlgebraWorld.QuestionGenerator.generateSessionQuestions(
      world.id,
      profile.grade,
      6,
      State.settings.difficulty
    );

    this.session = {
      world,
      isPractice,
      questions,
      currentIndex: 0,
      attemptsOnCurrent: 0,
      usedHint: false,
      solvedCurrent: false,
      autoRevealed: false,
      selectedAnswer: null,
      totalScore: 0,
      correctCount: 0,
      feedback: null
    };

    window.AlgebraWorld.Router.navigate('gameplay');
  },

  render(container) {
    if (!this.session) {
      window.AlgebraWorld.Router.navigate('map');
      return;
    }

    const s = this.session;
    const H = window.AlgebraWorld.Helpers;
    const State = window.AlgebraWorld.State;
    const q = s.questions[s.currentIndex];
    const progressPct = Math.round(((s.currentIndex + (s.solvedCurrent ? 1 : 0)) / s.questions.length) * 100);

    const moduleHelper = this.getModuleHelper(s.world.id, q);

    container.innerHTML = `
      <div class="top-bar">
        <div class="top-bar-group">
          <button class="btn btn-soft btn-sm" id="gp-back-btn" aria-label="Xaritaga qaytish">
            <i class="fa-solid fa-arrow-left"></i> Xarita
          </button>
          <span class="badge-tag" style="background:${s.world.color}20;color:${s.world.color};">
            <i class="${s.world.icon}"></i> ${H.escapeHTML(s.world.name)}
          </span>
        </div>
        <div class="top-bar-group">
          <span class="stat-pill"><i class="fa-solid fa-list-ol"></i> ${s.currentIndex + 1} / ${s.questions.length}</span>
          <span class="stat-pill"><i class="fa-solid fa-star"></i> ${s.totalScore} ball</span>
          <button class="btn btn-ghost btn-icon" id="gp-sound-btn" aria-label="Ovozni yoqish yoki o‘chirish">
            <i class="fa-solid ${State.settings.soundEnabled ? 'fa-volume-high' : 'fa-volume-xmark'}"></i>
          </button>
        </div>
      </div>

      <div class="page-container">
        <div class="gameplay-wrap">
          <div class="progress-track" aria-label="Jarayon">
            <div class="progress-fill" style="width:${progressPct}%"></div>
          </div>

          <div class="gameplay-card anim-card-enter">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
              <span class="badge-tag ${q.difficulty}">${q.difficulty === 'easy' ? 'Oson' : q.difficulty === 'medium' ? 'O‘rta' : 'Murakkab'}</span>
              <span class="badge-tag">${s.world.minGrade ? `${State.getActiveProfile().grade}-sinf` : ''}</span>
            </div>

            ${moduleHelper}

            <h2 class="question-prompt">${H.escapeHTML(q.prompt)}</h2>
            <div class="math-expression-box">${H.escapeHTML(q.expression)}</div>

            <div id="gp-input-area">
              ${this.renderInputArea(q, s)}
            </div>

            ${
              s.feedback
                ? `<div class="feedback-banner ${s.feedback.type} ${s.feedback.type === 'warning' ? 'anim-shake' : 'anim-pop'}">
                    <i class="fa-solid ${s.feedback.type === 'success' ? 'fa-circle-check' : s.feedback.type === 'warning' ? 'fa-lightbulb' : 'fa-circle-info'}"></i>
                    <span>${H.escapeHTML(s.feedback.text)}</span>
                  </div>`
                : ''
            }

            <div class="gameplay-footer-actions">
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-warning btn-sm" id="gp-hint-btn" ${s.solvedCurrent ? 'disabled' : ''}>
                  <i class="fa-solid fa-lightbulb"></i> Yordam
                </button>
                <button class="btn btn-ghost btn-sm" id="gp-reveal-btn" ${s.solvedCurrent ? 'disabled' : ''}>
                  <i class="fa-solid fa-eye"></i> Yechimini ko‘rish (0 ball)
                </button>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                ${
                  !s.solvedCurrent
                    ? `<button class="btn btn-primary" id="gp-check-btn"><i class="fa-solid fa-check"></i> Tekshirish</button>`
                    : `<button class="btn btn-success anim-pulse" id="gp-next-btn">
                        ${s.currentIndex + 1 < s.questions.length ? 'Keyingi topshiriq' : 'Yakunlash'} <i class="fa-solid fa-arrow-right"></i>
                       </button>`
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindEvents(container, q);
  },

  getModuleHelper(worldId, q) {
    const M = window.AlgebraWorld.Modules;
    if (worldId === 'numbers-town') return M.Expressions.renderVisualHelper(q);
    if (worldId === 'letters-garden') return M.Variables.renderVisualHelper(q);
    if (worldId === 'equality-castle') return M.Equality.renderVisualHelper(q);
    if (worldId === 'unknown-maze') return M.UnknownNumber.renderVisualHelper(q);
    if (worldId === 'equations-tower') return M.Equations.renderVisualHelper(q);
    if (worldId === 'patterns-island') return M.Patterns.renderVisualHelper(q);
    return '';
  },

  renderInputArea(q, s) {
    const H = window.AlgebraWorld.Helpers;
    if (q.options && Array.isArray(q.options)) {
      return `
        <div class="options-grid">
          ${q.options
            .map((opt) => {
              const isSelected = String(s.selectedAnswer) === String(opt);
              let cls = 'option-btn';
              if (s.solvedCurrent && String(opt) === String(q.answer)) cls += ' correct';
              else if (isSelected) cls += ' selected';
              return `
                <button class="${cls}" data-opt="${H.escapeHTML(opt)}" ${s.solvedCurrent ? 'disabled' : ''}>
                  ${H.escapeHTML(opt)}
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    }

    return `
      <div class="numeric-input-row">
        <input type="text" inputmode="numeric" id="gp-num-input" class="input-field answer-input-large"
          value="${H.escapeHTML(s.selectedAnswer ?? '')}" placeholder="Javob..." ${s.solvedCurrent ? 'disabled' : ''} aria-label="Javobni kiriting">
        <div class="keypad-grid">
          ${['1', '2', '3', '⌫', '4', '5', '6', 'C', '7', '8', '9', '0']
            .map((k) => `<button type="button" class="keypad-btn" data-key="${k}" ${s.solvedCurrent ? 'disabled' : ''}>${k}</button>`)
            .join('')}
        </div>
      </div>
    `;
  },

  bindEvents(container, q) {
    const Audio = window.AlgebraWorld.Audio;
    const State = window.AlgebraWorld.State;
    const s = this.session;

    container.querySelector('#gp-back-btn').addEventListener('click', () => {
      window.AlgebraWorld.Router.navigate('map');
    });

    container.querySelector('#gp-sound-btn').addEventListener('click', () => {
      State.saveSettings({ soundEnabled: !State.settings.soundEnabled });
      Audio.syncMusic();
      this.render(container);
    });

    container.querySelectorAll('.option-btn[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.solvedCurrent) return;
        Audio.click();
        s.selectedAnswer = btn.dataset.opt;
        this.render(container);
      });
    });

    const numInput = container.querySelector('#gp-num-input');
    if (numInput) {
      numInput.addEventListener('input', (e) => {
        s.selectedAnswer = e.target.value;
      });
      numInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !s.solvedCurrent) {
          this.handleCheck(container, q);
        }
      });
      numInput.focus();
    }

    container.querySelectorAll('.keypad-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.solvedCurrent) return;
        Audio.click();
        const k = btn.dataset.key;
        let val = String(s.selectedAnswer ?? '');
        if (k === 'C') val = '';
        else if (k === '⌫') val = val.slice(0, -1);
        else val += k;
        s.selectedAnswer = val;
        if (numInput) numInput.value = val;
      });
    });

    container.querySelector('#gp-hint-btn').addEventListener('click', () => {
      s.usedHint = true;
      Audio.click();
      s.feedback = { type: 'info', text: `Yordam: ${q.hint || 'Amallar tartibiga e’tibor bering.'}` };
      this.render(container);
    });

    container.querySelector('#gp-reveal-btn').addEventListener('click', async () => {
      s.autoRevealed = true;
      s.solvedCurrent = true;
      s.feedback = {
        type: 'info',
        text: `To‘g‘ri javob: ${q.answer}. ${q.explanation || ''}`
      };
      await State.recordResult({
        worldId: s.world.id,
        questionId: q.id,
        isCorrect: false,
        score: 0
      });
      this.render(container);
    });

    const checkBtn = container.querySelector('#gp-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => this.handleCheck(container, q));
    }

    const nextBtn = container.querySelector('#gp-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.handleNext(container));
    }
  },

  async handleCheck(container, q) {
    const s = this.session;
    const Audio = window.AlgebraWorld.Audio;
    const State = window.AlgebraWorld.State;
    const Validator = window.AlgebraWorld.AnswerValidator;

    const result = Validator.check(q, s.selectedAnswer);
    if (!result.validInput) {
      s.feedback = { type: 'warning', text: result.message };
      this.render(container);
      return;
    }

    s.attemptsOnCurrent += 1;

    if (result.isCorrect) {
      Audio.correct();
      const earned = window.AlgebraWorld.Scoring.calculateQuestionScore(
        s.attemptsOnCurrent,
        s.usedHint,
        false
      );
      s.totalScore += earned;
      s.correctCount += 1;
      s.solvedCurrent = true;
      s.feedback = { type: 'success', text: `${result.message} (+${earned} ball)` };

      const profile = State.getActiveProfile();
      if (profile) {
        profile.streak = (profile.streak || 0) + 1;
        if (s.world.id === 'equations-tower') {
          profile.equationsSolved = (profile.equationsSolved || 0) + 1;
        }
        await State.saveActiveProfile();
      }

      await State.recordResult({
        worldId: s.world.id,
        questionId: q.id,
        isCorrect: true,
        score: earned
      });
      await window.AlgebraWorld.Achievements.checkAndUnlock();
    } else {
      Audio.wrong();
      const profile = State.getActiveProfile();
      if (profile) {
        profile.streak = 0;
        await State.saveActiveProfile();
      }
      s.feedback = {
        type: 'warning',
        text: s.attemptsOnCurrent >= 2 ? `${result.message} Maslahat: ${q.hint}` : result.message
      };
    }

    this.render(container);
  },

  async handleNext(container) {
    const s = this.session;
    if (s.currentIndex + 1 < s.questions.length) {
      s.currentIndex += 1;
      s.attemptsOnCurrent = 0;
      s.usedHint = false;
      s.solvedCurrent = false;
      s.autoRevealed = false;
      s.selectedAnswer = null;
      s.feedback = null;
      this.render(container);
    } else {
      const outcome = await window.AlgebraWorld.Progress.recordWorldCompletion(
        s.world.id,
        s.correctCount,
        s.questions.length,
        s.totalScore
      );
      await window.AlgebraWorld.Achievements.checkAndUnlock();
      window.AlgebraWorld.Audio.levelUp();
      this.renderSummary(container, outcome);
    }
  },

  renderSummary(container, outcome) {
    const s = this.session;
    const H = window.AlgebraWorld.Helpers;
    const starIcons = [1, 2, 3]
      .map(
        (n) =>
          `<i class="fa-solid fa-star ${n <= outcome.stars ? 'anim-star' : ''}" style="font-size:2.4rem;color:${
            n <= outcome.stars ? 'var(--color-orange)' : '#CBD5E1'
          };"></i>`
      )
      .join(' ');

    container.innerHTML = `
      <div class="page-container" style="display:flex;align-items:center;justify-content:center;min-height:85vh;">
        <div class="card anim-pop" style="max-width:540px;width:100%;text-align:center;">
          <div style="margin-bottom:14px;">${starIcons}</div>
          <h1 class="section-title">${H.escapeHTML(s.world.name)} yakunlandi!</h1>
          <p class="section-subtitle">${window.AlgebraWorld.Scoring.getStarLabel(outcome.stars)}</p>
          <div class="grid-3" style="margin:18px 0;">
            <div class="stat-pill" style="justify-content:center;"><i class="fa-solid fa-check"></i> ${s.correctCount}/${s.questions.length}</div>
            <div class="stat-pill" style="justify-content:center;"><i class="fa-solid fa-percent"></i> ${outcome.pct}%</div>
            <div class="stat-pill" style="justify-content:center;"><i class="fa-solid fa-star"></i> +${s.totalScore} ball</div>
          </div>
          ${
            outcome.unlockedNext
              ? `<div class="feedback-banner success" style="justify-content:center;margin-bottom:16px;">
                  <i class="fa-solid fa-unlock"></i>
                  <span>Yangi hudud ochildi: <strong>${H.escapeHTML(outcome.unlockedNext.name)}</strong>!</span>
                 </div>`
              : ''
          }
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-soft" id="sum-retry"><i class="fa-solid fa-rotate-right"></i> Qayta o‘ynash</button>
            <button class="btn btn-primary" id="sum-map"><i class="fa-solid fa-map"></i> Xaritaga qaytish</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#sum-retry').addEventListener('click', () => {
      this.startWorldSession(s.world.id, s.isPractice);
    });
    container.querySelector('#sum-map').addEventListener('click', () => {
      window.AlgebraWorld.Router.navigate('map');
    });
  }
};
