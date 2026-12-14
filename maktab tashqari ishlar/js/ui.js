window.FaolMaktab = window.FaolMaktab || {};

window.FaolMaktab.UI = (function () {
  const Config = window.FaolMaktab.Config;
  const State = window.FaolMaktab.State;
  const Storage = window.FaolMaktab.Storage;
  const StudentsData = window.FaolMaktab.StudentsData;
  const EnginesPlanning = window.FaolMaktab.EnginesPlanning;
  const EnginesPedagogy = window.FaolMaktab.EnginesPedagogy;

  function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icon = type === 'success' ? 'fa-circle-check' : type === 'warning' ? 'fa-triangle-exclamation' : 'fa-circle-xmark';
    toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function openModal(category, title) {
    const modal = document.getElementById('gameModal');
    document.getElementById('modalCategoryBadge').textContent = category;
    document.getElementById('modalTitle').textContent = title;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    const modal = document.getElementById('gameModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderHUD() {
    const st = State.getState();
    const lvl = State.getLevelInfo();
    const allTasks = State.getAllTasks();
    const done = st.completedTaskIds.length;
    const total = allTasks.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    document.getElementById('hudLevel').textContent = `${lvl.level} — ${lvl.title}`;
    document.getElementById('hudScore').textContent = st.score;
    document.getElementById('hudTasks').textContent = `${done} / ${total}`;
    document.getElementById('sidebarProgressPct').textContent = `${pct}%`;
    document.getElementById('sidebarProgressFill').style.width = `${pct}%`;
  }

  function renderZones() {
    const grid = document.getElementById('zonesGrid');
    grid.innerHTML = Config.ZONES.map((zone) => {
      const prog = State.getZoneProgress(zone.id);
      const pct = prog.total > 0 ? Math.round((prog.done / prog.total) * 100) : 0;
      const isDone = prog.done >= prog.total && prog.total > 0;

      return `
        <article class="zone-card">
          <div class="zone-card-top">
            <div class="zone-icon" style="background:${zone.bg}; color:${zone.color};">
              <i class="${zone.icon}"></i>
            </div>
            <span class="badge ${isDone ? 'badge-success' : 'badge-primary'}">
              ${isDone ? 'Yakunlandi' : `${prog.done} / ${prog.total}`}
            </span>
          </div>
          <div>
            <h3>${zone.title}</h3>
            <p>${zone.description}</p>
          </div>
          <div>
            <div class="zone-progress-info">
              <span>O‘zlashtirish</span>
              <strong>${pct}%</strong>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width:${pct}%"></div>
            </div>
          </div>
          <div class="zone-actions">
            <button class="btn btn-primary btn-sm btn-block" data-open-zone="${zone.id}">
              <i class="fa-solid fa-play"></i> ${prog.done > 0 && !isDone ? 'Davom ettirish' : 'Topshiriqlarni ochish'}
            </button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-open-zone]').forEach((btn) => {
      btn.addEventListener('click', () => openZoneTask(btn.dataset.openZone));
    });
  }

  function openZoneTask(zoneId, specificTaskId = null) {
    const zone = Config.ZONES.find((z) => z.id === zoneId);
    const zoneTasks = State.getAllTasks().filter((t) => t.zoneId === zoneId);
    if (!zone || zoneTasks.length === 0) return;

    let task = specificTaskId
      ? zoneTasks.find((t) => t.id === specificTaskId)
      : zoneTasks.find((t) => !State.isTaskCompleted(t.id));

    if (!task) {
      task = zoneTasks[0];
    }

    const idx = zoneTasks.findIndex((t) => t.id === task.id);
    const alreadyDone = State.isTaskCompleted(task.id);

    openModal(zone.shortTitle, `${zone.title} (${idx + 1} / ${zoneTasks.length})`);
    const body = document.getElementById('modalBody');

    body.innerHTML = `
      <div class="task-context">
        <strong>Vaziyat:</strong> ${task.context}
        ${alreadyDone ? '<div style="margin-top:6px;"><span class="badge badge-success">Avval bajarilgan</span></div>' : ''}
      </div>
      <div class="task-prompt">${task.question}</div>
      <div class="options-list" id="taskOptionsList">
        ${task.options.map((opt, i) => `
          <button class="option-btn" data-opt="${i}">
            <span><strong>${String.fromCharCode(65 + i)})</strong> ${opt}</span>
          </button>
        `).join('')}
      </div>
      <div id="taskFeedbackArea"></div>
      <div style="display:flex; justify-content:space-between; gap:10px; margin-top:16px; flex-wrap:wrap;">
        <button class="btn btn-outline btn-sm" id="prevZoneTaskBtn" ${idx === 0 ? 'disabled' : ''}>
          <i class="fa-solid fa-chevron-left"></i> Oldingi
        </button>
        <button class="btn btn-primary btn-sm" id="nextZoneTaskBtn" ${idx === zoneTasks.length - 1 ? 'disabled' : ''}>
          Keyingi topshiriq <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
    `;

    body.querySelectorAll('.option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = Number(btn.dataset.opt);
        const isCorrect = picked === task.correct;
        const fb = body.querySelector('#taskFeedbackArea');
        body.querySelectorAll('.option-btn').forEach((b) => (b.disabled = true));

        if (isCorrect) {
          btn.classList.add('correct');
          const res = State.completeTask(task, true);
          const xpText = res.earnedXP > 0 ? ` (+${res.earnedXP} XP)` : ' (Takroriy mashq)';
          fb.innerHTML = `<div class="feedback-box success"><strong>To‘g‘ri javob!${xpText}</strong><br>${task.explanation}</div>`;
          renderAll();
        } else {
          btn.classList.add('wrong');
          body.querySelector(`[data-opt="${task.correct}"]`).classList.add('correct');
          fb.innerHTML = `<div class="feedback-box error"><strong>Noto‘g‘ri tanlov.</strong><br>${task.explanation}</div>`;
        }
      });
    });

    const prevBtn = body.querySelector('#prevZoneTaskBtn');
    const nextBtn = body.querySelector('#nextZoneTaskBtn');
    if (prevBtn && idx > 0) {
      prevBtn.addEventListener('click', () => openZoneTask(zoneId, zoneTasks[idx - 1].id));
    }
    if (nextBtn && idx < zoneTasks.length - 1) {
      nextBtn.addEventListener('click', () => openZoneTask(zoneId, zoneTasks[idx + 1].id));
    }
  }

  function renderMinigames() {
    const grid = document.getElementById('minigamesGrid');
    const st = State.getState();

    grid.innerHTML = Config.MINIGAMES.map((g) => {
      const plays = st.completedMinigames[g.id] || 0;
      return `
        <article class="minigame-card">
          <div class="minigame-head">
            <div class="minigame-icon"><i class="${g.icon}"></i></div>
            <div>
              <h3>${g.title}</h3>
              <span class="badge ${plays > 0 ? 'badge-success' : 'badge-purple'}">
                ${plays > 0 ? `${plays} marta o‘ynalgan` : `+${g.rewardXP} XP`}
              </span>
            </div>
          </div>
          <p>${g.description}</p>
          <button class="btn btn-primary btn-sm btn-block" data-play-game="${g.id}">
            <i class="fa-solid fa-play"></i> O‘ynash
          </button>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-play-game]').forEach((btn) => {
      btn.addEventListener('click', () => launchMinigame(btn.dataset.playGame));
    });
  }

  function launchMinigame(gameId) {
    const game = Config.MINIGAMES.find((g) => g.id === gameId);
    if (!game) return;
    openModal('Mini-o‘yin', game.title);
    const body = document.getElementById('modalBody');

    const onDone = () => {
      renderAll();
    };

    const map = {
      sequence: EnginesPlanning.renderSequenceGame,
      match: EnginesPlanning.renderClubMatchGame,
      roles: EnginesPlanning.renderRoleAllocatorGame,
      scenario: EnginesPlanning.renderScenarioGame,
      mediation: EnginesPlanning.renderMediationGame,
      budget: EnginesPedagogy.renderBudgetGame,
      schedule: EnginesPedagogy.renderScheduleGame,
      safety: EnginesPedagogy.renderSafetyInspectorGame,
      team: EnginesPedagogy.renderTeamBuilderGame,
      blitz: EnginesPedagogy.renderBlitzGame
    };

    const fn = map[game.engine];
    if (fn) {
      fn(body, game, onDone);
    }
  }

  function renderPlanner() {
    const st = State.getState();
    const list = document.getElementById('plannerEventsList');
    const badge = document.getElementById('plannerCountBadge');
    badge.textContent = `${st.events.length} ta tadbir`;

    const zoneSelect = document.getElementById('eventZoneSelect');
    if (zoneSelect.options.length === 0) {
      zoneSelect.innerHTML = Config.ZONES.map((z) => `<option value="${z.id}">${z.title}</option>`).join('');
    }
    const leadSelect = document.getElementById('eventLeadSelect');
    if (leadSelect.options.length === 0) {
      leadSelect.innerHTML = StudentsData.STUDENTS.map((s) => `<option value="${s.id}">${s.name} (${s.grade})</option>`).join('');
    }

    if (st.events.length === 0) {
      list.innerHTML = `<p class="text-muted">Hozircha tadbirlar yo‘q. O‘ng tarafdagi forma orqali yangi tadbir qo‘shing.</p>`;
      return;
    }

    list.innerHTML = st.events.map((ev) => {
      const zone = Config.ZONES.find((z) => z.id === ev.zoneId);
      const lead = StudentsData.STUDENTS.find((s) => s.id === ev.leadId);
      return `
        <div class="event-item ${ev.completed ? 'completed' : ''}">
          <div class="event-item-head">
            <strong>${ev.title}</strong>
            <span class="badge ${ev.priority === 'Yuqori' ? 'badge-danger' : ev.priority === 'O‘rta' ? 'badge-warning' : 'badge-primary'}">
              ${ev.priority}
            </span>
          </div>
          <p style="font-size:0.86rem; color:var(--text-secondary);">${ev.goal}</p>
          <div class="event-item-meta">
            <span><i class="fa-solid fa-location-dot"></i> ${zone ? zone.shortTitle : ev.zoneId}</span>
            <span><i class="fa-solid fa-calendar"></i> ${ev.date}</span>
            <span><i class="fa-solid fa-user"></i> ${lead ? lead.name : 'Mas’ul'}</span>
          </div>
          <div class="event-item-actions">
            <button class="btn btn-sm ${ev.completed ? 'btn-outline' : 'btn-success'}" data-toggle-ev="${ev.id}">
              <i class="fa-solid ${ev.completed ? 'fa-rotate-left' : 'fa-check'}"></i>
              ${ev.completed ? 'Bajarilgan' : 'Yakunlash (+20 XP)'}
            </button>
            <button class="btn btn-sm btn-danger-outline" data-del-ev="${ev.id}">
              <i class="fa-solid fa-trash"></i> O‘chirish
            </button>
          </div>
        </div>
      `;
    }).join('');

    list.querySelectorAll('[data-toggle-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ev = State.toggleEventComplete(btn.dataset.toggleEv);
        if (ev && ev.completed) {
          showToast('Tadbir yakunlandi! +20 XP qo‘shildi.');
        }
        renderAll();
      });
    });

    list.querySelectorAll('[data-del-ev]').forEach((btn) => {
      btn.addEventListener('click', () => {
        State.deleteEvent(btn.dataset.delEv);
        showToast('Tadbir o‘chirildi.', 'warning');
        renderAll();
      });
    });
  }

  function renderClubs() {
    const st = State.getState();
    const students = StudentsData.STUDENTS;
    const clubs = StudentsData.CLUBS;

    const assignedCount = Object.keys(st.clubAssignments).length;
    const matchedCount = students.filter((s) => st.clubAssignments[s.id] === s.idealClub).length;

    document.getElementById('clubsSummary').innerHTML = `
      <div class="summary-box">
        <small>Jami o‘quvchilar</small>
        <strong>${students.length} nafar</strong>
      </div>
      <div class="summary-box">
        <small>To‘garakka biriktirilgan</small>
        <strong>${assignedCount} / ${students.length}</strong>
      </div>
      <div class="summary-box">
        <small>Qiziqishiga to‘liq mos</small>
        <strong class="text-emerald">${matchedCount} / ${students.length}</strong>
      </div>
    `;

    const pool = document.getElementById('studentsPoolList');
    pool.innerHTML = students.map((s) => {
      const currentClub = st.clubAssignments[s.id] || '';
      const isMatch = currentClub === s.idealClub;
      return `
        <div class="student-row">
          <div class="student-row-head">
            <strong>${s.name} (${s.grade})</strong>
            ${currentClub ? `<span class="badge ${isMatch ? 'badge-success' : 'badge-warning'}">${isMatch ? 'Mos!' : 'Tanlangan'}</span>` : ''}
          </div>
          <div class="student-traits">
            <div><i class="fa-solid fa-star text-amber"></i> ${s.interest}</div>
            <div><i class="fa-solid fa-user-check text-primary"></i> ${s.trait}</div>
          </div>
          <select class="club-assign-select" data-student="${s.id}">
            <option value="">-- To‘garak tanlanmagan --</option>
            ${clubs.map((c) => `<option value="${c.id}" ${currentClub === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}
          </select>
        </div>
      `;
    }).join('');

    pool.querySelectorAll('.club-assign-select').forEach((sel) => {
      sel.addEventListener('change', () => {
        State.assignStudentToClub(sel.dataset.student, sel.value);
        renderAll();
      });
    });

    const clubsGrid = document.getElementById('clubsGrid');
    clubsGrid.innerHTML = clubs.map((club) => {
      const members = students.filter((s) => st.clubAssignments[s.id] === club.id);
      return `
        <div class="club-card">
          <h4><i class="${club.icon} text-primary"></i> ${club.name}</h4>
          <small class="text-muted">A’zolar: ${members.length} / ${club.capacity}</small>
          <div class="club-members">
            ${members.length > 0
              ? members.map((m) => `<span class="member-chip">${m.name}</span>`).join('')
              : '<span class="text-muted" style="font-size:0.8rem;">Hozircha bo‘sh</span>'
            }
          </div>
        </div>
      `;
    }).join('');
  }

  async function renderAchievements() {
    const st = State.getState();
    const allTasks = State.getAllTasks();
    const minigameCount = Object.keys(st.completedMinigames).length;

    document.getElementById('statsOverviewGrid').innerHTML = `
      <div class="summary-box">
        <small>Umumiy ball (XP)</small>
        <strong class="text-primary">${st.score}</strong>
      </div>
      <div class="summary-box">
        <small>Yechilgan topshiriqlar</small>
        <strong class="text-emerald">${st.completedTaskIds.length} / ${allTasks.length}</strong>
      </div>
      <div class="summary-box">
        <small>O‘ynalgan mini-o‘yinlar</small>
        <strong>${minigameCount} / ${Config.MINIGAMES.length}</strong>
      </div>
      <div class="summary-box">
        <small>Qo‘lga kiritilgan nishonlar</small>
        <strong class="text-amber">${st.unlockedBadges.length} / ${Config.BADGES.length}</strong>
      </div>
    `;

    document.getElementById('badgesGrid').innerHTML = Config.BADGES.map((b) => {
      const unlocked = st.unlockedBadges.includes(b.id);
      return `
        <div class="badge-card ${unlocked ? 'unlocked' : ''}">
          <div class="badge-card-icon"><i class="${b.icon}"></i></div>
          <div>
            <strong style="display:block;">${b.title}</strong>
            <small class="text-muted">${b.desc}</small>
          </div>
        </div>
      `;
    }).join('');

    const historyList = document.getElementById('historyLogList');
    const entries = await Storage.getHistoryEntries(15);
    if (entries.length === 0) {
      historyList.innerHTML = `<p class="text-muted">Hozircha faoliyat tarixi bo‘sh. Topshiriq yoki mini-o‘yin bajaring!</p>`;
    } else {
      historyList.innerHTML = entries.map((e) => `
        <div class="history-row">
          <span><i class="fa-solid fa-check-circle text-emerald"></i> ${e.title}</span>
          <span class="badge badge-success">+${e.xp} XP</span>
        </div>
      `).join('');
    }
  }

  function renderAll() {
    renderHUD();
    renderZones();
    renderMinigames();
    renderPlanner();
    renderClubs();
    renderAchievements();
  }

  return {
    showToast,
    openModal,
    closeModal,
    openZoneTask,
    renderAll
  };
})();
