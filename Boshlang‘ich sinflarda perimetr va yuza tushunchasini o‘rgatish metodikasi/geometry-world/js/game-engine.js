window.GW = window.GW || {};

GW.gameEngine = {
  currentValidator: null,
  currentReset: null,
  isAnswered: false,

  startWorld(worldId) {
    const world = GW.state.data.worlds.find((w) => w.id === worldId);
    if (!world) return;

    GW.state.settings.lastWorld = worldId;
    GW.storage.saveSettings();

    const tasks = this._buildWorldTasks(worldId, world.totalStages || 6);
    GW.state.activeSession = {
      mode: 'world',
      id: worldId,
      title: world.name,
      tasks,
      index: 0,
      correctCount: 0
    };

    GW.router.go('gameplay');
    this.renderCurrentTask();
  },

  startCustomPractice(grade, topic, difficulty) {
    const pool = GW.state.data.questions.filter((q) => {
      if (grade && Number(q.grade) !== Number(grade)) return false;
      if (topic !== 'all' && q.topic !== topic) return false;
      if (difficulty !== 'all' && q.difficulty !== difficulty) return false;
      return true;
    });

    const tasks = [];
    const shuffled = GW.random.shuffle(pool);
    for (let i = 0; i < 8; i++) {
      if (shuffled[i]) tasks.push(shuffled[i]);
      else tasks.push(GW.questionGenerator.generate({ grade, topic, difficulty }));
    }

    GW.state.activeSession = {
      mode: 'practice',
      id: 'custom',
      title: `Erkin mashq (${grade}-sinf)`,
      tasks,
      index: 0,
      correctCount: 0
    };

    GW.router.go('gameplay');
    this.renderCurrentTask();
  },

  startDiffLab() {
    const tasks = GW.modules.comparison.getLabTasks();
    GW.state.activeSession = {
      mode: 'lab',
      id: 'diff-lab',
      title: 'Perimetr va yuza laboratoriyasi',
      tasks,
      index: 0,
      correctCount: 0
    };
    GW.router.go('gameplay');
    this.renderCurrentTask();
  },

  startMiniGame(gameId) {
    const game = GW.games[gameId];
    if (!game) return;
    const tasks = game.createTasks();
    GW.state.activeSession = {
      mode: 'minigame',
      id: gameId,
      title: game.title,
      tasks,
      index: 0,
      correctCount: 0
    };
    GW.router.go('gameplay');
    this.renderCurrentTask();
  },

  _buildWorldTasks(worldId, count) {
    if (worldId === 'championship') {
      return GW.random.shuffle(GW.state.data.questions).slice(0, 15);
    }
    const mod = GW.modules[worldId];
    const interactiveTasks = mod && mod.getTasks ? mod.getTasks() : [];
    const dbTasks = GW.random.shuffle(
      GW.state.data.questions.filter((q) => q.world === worldId || q.topic === worldId)
    );
    const combined = [...interactiveTasks];
    for (const q of dbTasks) {
      if (combined.length >= count) break;
      combined.push(q);
    }
    while (combined.length < count) {
      combined.push(GW.questionGenerator.generate({ grade: 2, topic: worldId === 'constructor' ? 'area' : worldId }));
    }
    return combined.slice(0, count);
  },

  renderCurrentTask() {
    const session = GW.state.activeSession;
    if (!session) return;

    const task = session.tasks[session.index];
    this.isAnswered = false;
    this.currentValidator = null;
    this.currentReset = null;

    // Header UI
    document.getElementById('gameplay-world-name').textContent = session.title;
    document.getElementById('gameplay-stage-label').textContent = `${session.index + 1}-topshiriq`;
    const pct = Math.round(((session.index) / session.tasks.length) * 100);
    document.getElementById('gameplay-progress-fill').style.width = `${pct}%`;
    document.getElementById('gameplay-progress-text').textContent = `${session.index + 1} / ${session.tasks.length}`;
    document.getElementById('gameplay-stars').textContent = GW.state.progress.stars;
    document.getElementById('gameplay-score').textContent = GW.state.progress.score;

    // Badges
    const diffNames = { easy: 'Oson', medium: 'O‘rta', hard: 'Murakkab' };
    document.getElementById('gameplay-topic-badge').textContent = task.topic || 'Geometriya';
    document.getElementById('gameplay-diff-badge').textContent = diffNames[task.difficulty] || 'Oson';
    document.getElementById('gameplay-grade-badge').textContent = `${task.grade || 1}-sinf`;
    document.getElementById('gameplay-question-text').textContent = task.text;

    // Reset feedback & buttons
    const fb = document.getElementById('gameplay-feedback');
    fb.hidden = true;
    fb.className = 'gameplay-feedback';
    document.getElementById('btn-check-answer').hidden = false;
    document.getElementById('btn-next-task').hidden = true;

    GW.helpSystem.setHints(task.hints);

    const workspace = document.getElementById('gameplay-workspace');
    workspace.innerHTML = '';

    if (typeof task.render === 'function') {
      const hooks = task.render(workspace);
      this.currentValidator = hooks.validate;
      this.currentReset = hooks.reset || null;
    } else {
      this._renderStandardTask(workspace, task);
    }
  },

  _renderStandardTask(workspace, task) {
    // Visual representation
    const stage = GW.helpers.el('div', { className: 'geometry-stage' });
    if (task.type === 'grid-count' && task.sides && task.sides.length >= 2) {
      const cols = task.sides[0];
      const rows = task.sides[1];
      const pre = [];
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) pre.push([x, y]);
      }
      GW.gridEngine.createGrid(stage, { rows, cols, prefilledCells: pre, interactive: false });
    } else if (task.shape && task.shape !== 'line' && task.shape !== 'l-shape') {
      const showPerim = task.topic === 'perimeter' || task.topic === 'real-world';
      const showArea = task.topic === 'area' || task.topic === 'rectangle' || task.topic === 'shapes';
      GW.geometryEngine.renderShape(stage, {
        shape: task.shape,
        sides: task.sides || [],
        unit: task.unit === 'm²' ? 'm' : (task.unit === 'sm²' ? 'sm' : (task.unit || 'sm')),
        showLabels: (task.sides && task.sides.length > 0),
        showArea,
        showPerimeter: showPerim
      });
    }
    if (stage.children.length > 0) workspace.appendChild(stage);

    // Input representation
    let selectedOption = null;
    let numInput = null;
    let unitSelect = null;

    if (task.type === 'choice' && Array.isArray(task.options)) {
      const grid = GW.helpers.el('div', { className: 'options-grid' });
      task.options.forEach((opt) => {
        const btn = GW.helpers.el('button', {
          type: 'button',
          className: 'option-btn',
          text: opt,
          onClick: () => {
            if (this.isAnswered) return;
            GW.audio.play('click');
            grid.querySelectorAll('.option-btn').forEach((b) => b.classList.remove('option-btn--selected'));
            btn.classList.add('option-btn--selected');
            selectedOption = opt;
          }
        });
        grid.appendChild(btn);
      });
      workspace.appendChild(grid);

      this.currentValidator = () => GW.answerValidator.validate(task, selectedOption);
    } else {
      const row = GW.helpers.el('div', { className: 'answer-input-row' });
      numInput = GW.helpers.el('input', {
        type: 'number',
        className: 'answer-input',
        placeholder: 'Javob...',
        min: '0'
      });
      numInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !this.isAnswered) this.checkAnswer();
      });
      row.appendChild(numInput);

      if (task.unit && ['sm', 'sm²', 'm', 'm²'].includes(task.unit)) {
        unitSelect = GW.helpers.el('select', { className: 'unit-select', 'aria-label': 'O‘lchov birligi' });
        ['sm', 'sm²', 'm', 'm²'].forEach((u) => {
          const opt = GW.helpers.el('option', { value: u, text: u });
          if (u === task.unit) opt.selected = true;
          unitSelect.appendChild(opt);
        });
        row.appendChild(unitSelect);
      } else if (task.unit) {
        row.appendChild(GW.helpers.el('span', { className: 'badge badge--light', text: task.unit }));
      }

      workspace.appendChild(row);
      this.currentValidator = () => GW.answerValidator.validate(task, {
        value: numInput.value,
        unit: unitSelect ? unitSelect.value : null
      });
    }
  },

  checkAnswer() {
    if (this.isAnswered || !this.currentValidator) return;
    const res = this.currentValidator();
    if (!res.valid) {
      GW.helpers.toast(res.message, 'warn');
      return;
    }

    const session = GW.state.activeSession;
    const task = session.tasks[session.index];
    const fb = document.getElementById('gameplay-feedback');
    fb.hidden = false;

    if (res.correct) {
      this.isAnswered = true;
      session.correctCount++;
      GW.audio.play('correct');
      GW.progress.recordAnswer(task.topic || 'shapes', true);

      fb.className = 'gameplay-feedback gameplay-feedback--correct anim-pop';
      fb.innerHTML = `<i class="fa-solid fa-circle-check"></i><div><strong>Barakalla!</strong><p>${res.message || task.explanation || ''}</p></div>`;

      document.getElementById('btn-check-answer').hidden = true;
      document.getElementById('btn-next-task').hidden = false;
      document.getElementById('gameplay-stars').textContent = GW.state.progress.stars;
      document.getElementById('gameplay-score').textContent = GW.state.progress.score;
    } else {
      GW.audio.play('wrong');
      GW.progress.recordAnswer(task.topic || 'shapes', false);
      fb.className = 'gameplay-feedback gameplay-feedback--wrong anim-shake';
      fb.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i><div><strong>Yana urinib ko‘ring!</strong><p>${res.message}</p></div>`;
    }
  },

  nextTask() {
    const session = GW.state.activeSession;
    if (!session) return;
    GW.audio.play('click');
    if (session.index + 1 < session.tasks.length) {
      session.index++;
      this.renderCurrentTask();
    } else {
      this._finishSession();
    }
  },

  resetTask() {
    GW.audio.play('click');
    if (this.currentReset) {
      this.currentReset();
    } else {
      this.renderCurrentTask();
    }
  },

  _finishSession() {
    const session = GW.state.activeSession;
    const stars = GW.scoring.calculateStars(session.correctCount, session.tasks.length);

    if (session.mode === 'world') {
      GW.progress.completeWorldStage(session.id, stars);
    }

    GW.audio.play('win');
    const starsWrap = document.getElementById('complete-stars-display');
    starsWrap.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      starsWrap.innerHTML += `<i class="${i < stars ? 'fa-solid' : 'fa-regular'} fa-star"></i>`;
    }
    document.getElementById('complete-message').textContent = stars >= 2 ? 'Ajoyib natija!' : 'Yaxshi harakat!';
    document.getElementById('complete-stats-text').textContent =
      `${session.tasks.length} ta topshiriqdan ${session.correctCount} tasi to‘g‘ri bajarildi.`;

    GW.router.openModal('modal-complete');
  }
};
