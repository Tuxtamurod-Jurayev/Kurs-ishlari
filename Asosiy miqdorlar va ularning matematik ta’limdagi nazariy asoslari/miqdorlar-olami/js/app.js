/**
 * app.js — Asosiy dastur boshqaruvi va UI render
 */
window.App = (function () {
  let state = null;
  let activeLessonModuleId = 'mass';

  const AVATARS = [
    'fa-user-astronaut',
    'fa-user-graduate',
    'fa-robot',
    'fa-cat',
    'fa-dragon',
    'fa-rocket'
  ];

  const LAB_MAP = {
    mass: () => window.MassModule,
    capacity: () => window.CapacityModule,
    length: () => window.LengthModule,
    distance: () => window.DistanceModule,
    time: () => window.TimeModule,
    area: () => window.AreaModule
  };

  function getState() {
    return state;
  }

  function refreshHUD() {
    const completedCount = Object.keys(state.completedStages).length;
    const progressPct = Math.round((completedCount / 8) * 100);

    document.getElementById('hud-score').textContent = state.score;
    document.getElementById('hud-stages').textContent = `${completedCount}/8`;
    document.getElementById('hud-progress-bar').style.width = `${progressPct}%`;
    document.getElementById('hud-progress-text').textContent = `${progressPct}%`;

    document.getElementById('hud-student-name').textContent = state.student.name;
    document.getElementById('hud-student-class').textContent = state.student.className;
    document.getElementById('hud-avatar').innerHTML = `<i class="fa-solid ${state.student.avatar}"></i>`;

    document.getElementById('home-student-name').textContent = state.student.name;
    document.getElementById('home-progress-pct').textContent = `${progressPct}%`;
    document.getElementById('home-progress-bar').style.width = `${progressPct}%`;

    const soundBtn = document.getElementById('btn-sound-toggle');
    soundBtn.innerHTML = state.settings.sound
      ? '<i class="fa-solid fa-volume-high"></i>'
      : '<i class="fa-solid fa-volume-xmark"></i>';

    document.body.classList.toggle('reduce-motion', Boolean(state.settings.reduceMotion));
    window.AudioManager.setConfig({
      sound: state.settings.sound,
      music: state.settings.music
    });
  }

  function renderHomeModules() {
    const grid = document.getElementById('home-modules-grid');
    grid.innerHTML = window.GameLevels.MODULES.map(m => `
      <div class="module-card">
        <div class="module-card-top">
          <div class="module-icon-box" style="background:${m.color}">
            <i class="fa-solid ${m.icon}"></i>
          </div>
          <div>
            <h3>${m.name}</h3>
            <p>${m.subtitle}</p>
          </div>
        </div>
        <div class="module-card-actions">
          <button type="button" class="btn btn-outline btn-open-lesson" data-mod="${m.id}">
            <i class="fa-solid fa-book-open"></i> O‘rganish
          </button>
          <button type="button" class="btn btn-primary btn-open-practice" data-mod="${m.id}">
            <i class="fa-solid fa-play"></i> Mashq
          </button>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.btn-open-lesson').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioManager.click();
        openLesson(btn.dataset.mod);
      });
    });

    grid.querySelectorAll('.btn-open-practice').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioManager.click();
        window.GameEngine.startSession({ mode: 'practice', moduleId: btn.dataset.mod });
      });
    });
  }

  function renderMap() {
    const grid = document.getElementById('stages-map-grid');
    grid.innerHTML = window.GameLevels.STAGES.map(st => {
      const unlocked = state.settings.unlockAll || st.id <= state.unlockedStage;
      const done = state.completedStages[st.id];
      const stars = done ? done.stars : 0;
      return `
        <div class="stage-card ${unlocked ? '' : 'locked'}">
          <div class="stage-header">
            <span class="stage-num-badge" style="background:${st.color}">
              <i class="fa-solid ${st.icon}"></i> ${st.id}-bosqich
            </span>
            <div class="stage-stars">
              ${[1, 2, 3].map(n => `<i class="fa-solid fa-star ${n <= stars ? 'earned' : ''}"></i>`).join('')}
            </div>
          </div>
          <h3>${st.title}</h3>
          <p>${st.desc} (${st.totalTasks} topshiriq)</p>
          ${done ? `<span class="badge badge-green">Eng yaxshi natija: ${done.bestPct}%</span>` : ''}
          <div class="module-card-actions">
            ${unlocked ? `
              <button type="button" class="btn btn-primary btn-start-stage" data-stage="${st.id}">
                <i class="fa-solid fa-play"></i> Boshlash
              </button>
            ` : `
              <button type="button" class="btn btn-outline" disabled>
                <i class="fa-solid fa-lock"></i> Qulflangan
              </button>
            `}
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.btn-start-stage').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioManager.click();
        window.GameEngine.startSession({ mode: 'stage', stageId: Number(btn.dataset.stage) });
      });
    });
  }

  function openLesson(moduleId) {
    activeLessonModuleId = moduleId;
    const mod = window.GameLevels.getModule(moduleId);
    if (!mod) return;

    document.getElementById('lesson-title').textContent = mod.name;
    document.getElementById('lesson-subtitle').textContent = mod.subtitle;

    const theoryEl = document.getElementById('lesson-theory-content');
    theoryEl.innerHTML = `
      <div class="theory-card">
        <h3><i class="fa-solid ${mod.icon}" style="color:${mod.color}"></i> O‘lchov birliklari jadvali</h3>
        <table class="unit-table">
          <thead>
            <tr><th>Birlik</th><th>Belgisi</th><th>Munosabati</th></tr>
          </thead>
          <tbody>
            ${mod.units.map(u => `<tr><td>${u.unit}</td><td><strong>${u.symbol}</strong></td><td>${u.relation}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
      <div class="theory-card">
        <h3><i class="fa-solid fa-lightbulb" style="color:var(--amber-dark)"></i> Misollar va qoidalar</h3>
        <div class="theory-examples">
          ${mod.examples.map(ex => `<div class="example-pill">${ex}</div>`).join('')}
        </div>
      </div>
    `;

    const labContainer = document.getElementById('lesson-lab-container');
    labContainer.innerHTML = '';
    if (LAB_MAP[moduleId]) {
      LAB_MAP[moduleId]().renderLab(labContainer);
    }

    // Default to theory tab
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === 'theory'));
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-theory'));

    window.Navigation.showScreen('lesson');
  }

  function renderResults() {
    const totalAns = state.correctCount + state.wrongCount;
    const acc = totalAns > 0 ? Math.round((state.correctCount / totalAns) * 100) : 0;

    document.getElementById('results-summary-cards').innerHTML = `
      <div class="summary-stat-card">
        <i class="fa-solid fa-star" style="background:var(--amber-dark)"></i>
        <div><strong>${state.score}</strong><span>Umumiy ball</span></div>
      </div>
      <div class="summary-stat-card">
        <i class="fa-solid fa-circle-check" style="background:var(--green)"></i>
        <div><strong>${state.correctCount}</strong><span>To‘g‘ri javoblar</span></div>
      </div>
      <div class="summary-stat-card">
        <i class="fa-solid fa-circle-xmark" style="background:var(--red)"></i>
        <div><strong>${state.wrongCount}</strong><span>Xato javoblar</span></div>
      </div>
      <div class="summary-stat-card">
        <i class="fa-solid fa-bullseye" style="background:var(--primary)"></i>
        <div><strong>${acc}%</strong><span>Umumiy aniqlik</span></div>
      </div>
    `;

    document.getElementById('achievements-grid').innerHTML = window.ScoringSystem.ACHIEVEMENTS.map(ach => {
      const unlocked = state.achievements.includes(ach.id);
      return `
        <div class="achievement-item ${unlocked ? 'unlocked' : ''}">
          <i class="fa-solid ${ach.icon}"></i>
          <div>
            <strong>${ach.title}</strong>
            <div style="font-size:0.82rem;color:var(--text-muted);font-weight:700;">${ach.desc}</div>
          </div>
        </div>
      `;
    }).join('');

    document.getElementById('module-mastery-list').innerHTML = window.GameLevels.MODULES.map(m => {
      const st = state.moduleStats[m.id] || { correct: 0, wrong: 0 };
      const sum = st.correct + st.wrong;
      const pct = sum > 0 ? Math.round((st.correct / sum) * 100) : 0;
      return `
        <div class="mastery-row">
          <div class="mastery-row-head">
            <span><i class="fa-solid ${m.icon}" style="color:${m.color}"></i> ${m.name}</span>
            <span>${pct}% (${st.correct}/${sum})</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;background:${m.color}"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  function renderTeacher() {
    document.getElementById('input-student-name').value = state.student.name;
    document.getElementById('input-student-class').value = state.student.className;
    document.getElementById('input-task-limit').value = String(state.settings.taskLimit || 20);
    document.getElementById('input-unlock-all').checked = Boolean(state.settings.unlockAll);

    const mistakes = Object.entries(state.mistakeTopics).sort((a, b) => b[1] - a[1]);
    const mistakesEl = document.getElementById('teacher-mistakes-list');
    mistakesEl.innerHTML = mistakes.length
      ? mistakes.slice(0, 6).map(([topic, cnt]) => `
          <div class="example-pill" style="border-left-color:var(--red);background:var(--red-soft);">
            <strong>${topic}</strong> — ${cnt} marta xato qilingan
          </div>
        `).join('')
      : '<p style="color:var(--text-muted);font-weight:700;">Hozircha xatolar qayd etilmagan.</p>';

    const sortedRoster = [...state.studentsRoster].sort((a, b) => b.score - a.score);
    document.getElementById('teacher-students-tbody').innerHTML = sortedRoster.map((s, idx) => {
      const total = s.correctCount + s.wrongCount;
      const acc = total > 0 ? Math.round((s.correctCount / total) * 100) : 0;
      return `
        <tr>
          <td>${idx + 1}</td>
          <td><strong>${s.name}</strong></td>
          <td>${s.className}</td>
          <td><span class="badge badge-amber">${s.score}</span></td>
          <td>${s.completedStages}/8</td>
          <td>${s.correctCount}</td>
          <td>${s.wrongCount}</td>
          <td>${acc}%</td>
        </tr>
      `;
    }).join('');
  }

  function exportTeacherCSV() {
    const headers = ['O‘quvchi', 'Sinf', 'Ball', 'Bosqichlar', 'To‘g‘ri', 'Xato', 'Aniqlik (%)'];
    const rows = state.studentsRoster.map(s => {
      const total = s.correctCount + s.wrongCount;
      const acc = total > 0 ? Math.round((s.correctCount / total) * 100) : 0;
      return [s.name, s.className, s.score, `${s.completedStages}/8`, s.correctCount, s.wrongCount, acc];
    });
    const csvContent = '\uFEFF' + [headers, ...rows].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'miqdorlar-olami-natijalar.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function initSettingsModal() {
    const soundCheck = document.getElementById('setting-sound');
    const musicCheck = document.getElementById('setting-music');
    const motionCheck = document.getElementById('setting-reduce-motion');

    soundCheck.checked = state.settings.sound;
    musicCheck.checked = state.settings.music;
    motionCheck.checked = state.settings.reduceMotion;

    soundCheck.addEventListener('change', () => {
      state.settings.sound = soundCheck.checked;
      window.StorageService.save(state);
      refreshHUD();
    });
    musicCheck.addEventListener('change', () => {
      state.settings.music = musicCheck.checked;
      window.StorageService.save(state);
      refreshHUD();
    });
    motionCheck.addEventListener('change', () => {
      state.settings.reduceMotion = motionCheck.checked;
      window.StorageService.save(state);
      refreshHUD();
    });

    const picker = document.getElementById('avatar-picker');
    picker.innerHTML = AVATARS.map(av => `
      <button type="button" class="avatar-option ${state.student.avatar === av ? 'selected' : ''}" data-av="${av}">
        <i class="fa-solid ${av}"></i>
      </button>
    `).join('');

    picker.querySelectorAll('.avatar-option').forEach(btn => {
      btn.addEventListener('click', () => {
        state.student.avatar = btn.dataset.av;
        picker.querySelectorAll('.avatar-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        window.StorageService.save(state);
        refreshHUD();
      });
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Haqiqatan ham joriy o‘quvchining barcha natijalarini tozalamoqchimisiz?')) {
        state = window.StorageService.resetCurrentStudent(state);
        refreshHUD();
        renderHomeModules();
        window.Navigation.closeModal('modal-settings');
      }
    });
  }

  function bindEvents() {
    document.getElementById('btn-logo-home').addEventListener('click', () => window.Navigation.showScreen('home'));
    document.getElementById('btn-nav-home').addEventListener('click', () => window.Navigation.showScreen('home'));
    document.querySelectorAll('.back-home-btn').forEach(b => b.addEventListener('click', () => window.Navigation.showScreen('home')));

    document.getElementById('btn-start-adventure').addEventListener('click', () => {
      window.AudioManager.click();
      renderMap();
      window.Navigation.showScreen('map');
    });
    document.getElementById('btn-go-learn').addEventListener('click', () => {
      window.AudioManager.click();
      openLesson('mass');
    });
    document.getElementById('btn-go-practice').addEventListener('click', () => {
      window.AudioManager.click();
      window.GameEngine.startSession({ mode: 'practice', moduleId: 'mass' });
    });
    document.getElementById('btn-go-timed').addEventListener('click', () => {
      window.AudioManager.click();
      window.GameEngine.startSession({ mode: 'timed' });
    });

    document.getElementById('btn-go-results').addEventListener('click', () => {
      window.AudioManager.click();
      renderResults();
      window.Navigation.showScreen('results');
    });
    document.getElementById('btn-go-teacher').addEventListener('click', () => {
      window.AudioManager.click();
      renderTeacher();
      window.Navigation.showScreen('teacher');
    });

    const openSettings = () => {
      window.AudioManager.click();
      window.Navigation.openModal('modal-settings');
    };
    document.getElementById('btn-open-settings').addEventListener('click', openSettings);
    document.getElementById('btn-home-settings').addEventListener('click', openSettings);
    document.getElementById('btn-student-profile').addEventListener('click', openSettings);

    document.getElementById('btn-sound-toggle').addEventListener('click', () => {
      state.settings.sound = !state.settings.sound;
      document.getElementById('setting-sound').checked = state.settings.sound;
      window.StorageService.save(state);
      refreshHUD();
    });

    document.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', () => window.Navigation.closeModal(el.dataset.closeModal));
    });

    // Lesson tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.AudioManager.click();
        const t = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.toggle('active', p.id === `tab-${t}`));
      });
    });

    document.getElementById('btn-start-module-practice').addEventListener('click', () => {
      window.AudioManager.click();
      window.GameEngine.startSession({ mode: 'practice', moduleId: activeLessonModuleId });
    });

    // Gameplay buttons
    document.getElementById('btn-question-hint').addEventListener('click', () => {
      window.AudioManager.click();
      document.getElementById('hint-box').classList.remove('hidden');
    });
    document.getElementById('btn-next-question').addEventListener('click', () => window.GameEngine.nextQuestion());
    document.getElementById('btn-retry-question').addEventListener('click', () => window.GameEngine.retryQuestion());
    document.getElementById('btn-exit-game').addEventListener('click', () => window.GameEngine.exitGame());

    document.getElementById('btn-complete-map').addEventListener('click', () => {
      window.Navigation.closeModal('modal-stage-complete');
      renderMap();
      window.Navigation.showScreen('map');
    });

    // Teacher form
    document.getElementById('teacher-student-form').addEventListener('submit', e => {
      e.preventDefault();
      state.student.name = document.getElementById('input-student-name').value.trim() || 'Bilimdon';
      state.student.className = document.getElementById('input-student-class').value.trim() || '3-sinf';
      state.settings.taskLimit = Number(document.getElementById('input-task-limit').value) || 20;
      state.settings.unlockAll = document.getElementById('input-unlock-all').checked;
      window.StorageService.save(state);
      refreshHUD();
      renderTeacher();
      window.AudioManager.correct();
    });

    document.getElementById('btn-export-csv').addEventListener('click', exportTeacherCSV);
  }

  function registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  function init() {
    state = window.StorageService.load();
    refreshHUD();
    renderHomeModules();
    initSettingsModal();
    bindEvents();
    registerSW();

    // Resume unfinished game if present
    if (state.lastGameState && state.lastGameState.questions && state.lastGameState.index < state.lastGameState.questions.length) {
      window.GameEngine.startSession({ resumeData: state.lastGameState });
    }
  }

  document.addEventListener('DOMContentLoaded', init);

  return {
    getState,
    refreshHUD,
    renderMap
  };
})();
