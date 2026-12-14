(function (global) {
  const { Progress, Arithmetic } = global.MathApp;

  function showView(viewId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(viewId);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function applySettingsToDom(state) {
    document.body.classList.toggle('no-animations', !state.settings.animationsEnabled);
    const soundBtn = document.getElementById('btn-toggle-sound');
    if (soundBtn) {
      soundBtn.textContent = state.settings.soundEnabled ? '🔊' : '🔇';
    }
  }

  function renderHome(state, callbacks) {
    document.getElementById('home-student-name').textContent = state.studentName;
    document.getElementById('home-student-title').textContent = Progress.getTitleByStars(state.stars);
    const avatarEl = document.getElementById('home-avatar');
    avatarEl.textContent = state.avatar;
    avatarEl.className = `avatar-badge ${state.frame}`;

    document.getElementById('home-stars').textContent = state.stars;
    document.getElementById('home-level').textContent = state.level;
    document.getElementById('home-score').textContent = Arithmetic.formatNumber(state.totalScore);

    // Render regions map
    const mapEl = document.getElementById('regions-map');
    mapEl.innerHTML = '';
    Progress.REGIONS.forEach((region) => {
      const unlocked = state.unlockedRegions.includes(region.id);
      const completedMap = state.completedStages[region.id] || {};
      const completedCount = Object.values(completedMap).filter((s) => s.completed).length;
      const pct = Math.round((completedCount / 10) * 100);

      const card = document.createElement('div');
      card.className = `region-card ${unlocked ? '' : 'locked'}`;
      card.innerHTML = `
        <div class="region-card-top">
          <span class="region-emoji">${region.icon}</span>
          <span class="badge ${unlocked ? 'badge-blue' : ''}">${unlocked ? `${completedCount}/10 bosqich` : '🔒 Qulflangan'}</span>
        </div>
        <h3>${region.name}</h3>
        <p>${region.description}</p>
        <div class="region-progress-bar">
          <div class="region-progress-fill" style="width:${pct}%; background:${region.color};"></div>
        </div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => callbacks.onSelectRegion(region.id));
      } else {
        card.addEventListener('click', () => {
          alert('Oldingi hududda kamida 3-bosqichgacha o‘tib, ushbu hududni ochishingiz mumkin!');
        });
      }
      mapEl.appendChild(card);
    });

    // Render daily tasks
    const dailyList = document.getElementById('daily-tasks-list');
    dailyList.innerHTML = '';
    let doneCount = 0;
    state.dailyTasks.tasks.forEach((task) => {
      const isDone = task.progress >= task.target;
      if (isDone) doneCount++;
      const li = document.createElement('li');
      li.className = `daily-item ${isDone ? 'done' : ''}`;
      li.innerHTML = `
        <span>${isDone ? '✅' : '📌'} ${task.label}</span>
        <strong>${Math.min(task.progress, task.target)}/${task.target} (+${task.rewardStars}⭐)</strong>
      `;
      dailyList.appendChild(li);
    });
    document.getElementById('daily-progress-badge').textContent = `${doneCount}/${state.dailyTasks.tasks.length}`;

    // Mistakes label
    const mLabel = document.getElementById('mistakes-count-label');
    mLabel.textContent = state.mistakes.length > 0
      ? `${state.mistakes.length} ta xato misol saqlangan`
      : 'Hozircha xato misollar yo‘q';
  }

  function renderStages(state, regionId, callbacks) {
    const region = Progress.getRegionById(regionId);
    document.getElementById('stages-region-icon').textContent = region.icon;
    document.getElementById('stages-region-name').textContent = region.name;
    document.getElementById('stages-region-desc').textContent = region.description;

    const regionMap = state.completedStages[regionId] || {};
    const totalStars = Object.values(regionMap).reduce((sum, s) => sum + (s.stars || 0), 0);
    document.getElementById('stages-region-stars').textContent = `${totalStars} / 30`;

    const grid = document.getElementById('stages-grid');
    grid.innerHTML = '';

    region.stages.forEach((stage) => {
      const unlocked = Progress.isStageUnlocked(state, regionId, stage.num);
      const saved = regionMap[stage.num] || { stars: 0, completed: false };
      const starsText = '⭐'.repeat(saved.stars) + '☆'.repeat(3 - saved.stars);

      const card = document.createElement('button');
      card.type = 'button';
      card.className = `stage-card ${saved.completed ? 'completed' : ''} ${unlocked ? '' : 'locked'}`;
      card.disabled = !unlocked;
      card.innerHTML = `
        <div class="stage-num">${unlocked ? stage.num : '🔒'}</div>
        <strong>${stage.num}-bosqich</strong>
        <div class="stage-topic">${stage.topic}</div>
        <div>${starsText}</div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => callbacks.onStartStage(regionId, stage.num));
      }
      grid.appendChild(card);
    });
  }

  function renderStats(state) {
    const container = document.getElementById('stats-content');
    const st = state.stats;
    const accuracy = st.totalSolved > 0 ? Math.round((st.correctCount / st.totalSolved) * 100) : 0;
    const avgSec = st.totalSolved > 0 ? (st.totalTimeMs / st.totalSolved / 1000).toFixed(1) : '0.0';
    const mastery = accuracy >= 90 ? 'A’lo daraja' : accuracy >= 70 ? 'Yaxshi daraja' : st.totalSolved > 0 ? 'Rivojlanmoqda' : 'Boshlang‘ich';

    const opNames = {
      placeValue: 'Xona birliklari',
      add: 'Qo‘shish (+)',
      sub: 'Ayirish (−)',
      mul: 'Ko‘paytirish (×)',
      div: 'Bo‘lish (÷)',
      word: 'Amaliy masalalar'
    };

    let opRowsHtml = '';
    Object.keys(opNames).forEach((key) => {
      const item = st.byOperation[key] || { total: 0, correct: 0 };
      const pct = item.total > 0 ? Math.round((item.correct / item.total) * 100) : 0;
      opRowsHtml += `
        <div class="op-stat-row">
          <div class="op-stat-label">
            <span>${opNames[key]}</span>
            <span>${item.correct}/${item.total} (${pct}%)</span>
          </div>
          <div class="op-stat-bar">
            <div class="op-stat-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    });

    container.innerHTML = `
      <div class="card">
        <h3>📈 Umumiy ko‘rsatkichlar</h3>
        <div class="stats-kpi-grid">
          <div class="kpi-box"><strong>${st.totalSolved}</strong><span>Jami bajarilgan</span></div>
          <div class="kpi-box"><strong>${st.correctCount}</strong><span>To‘g‘ri javoblar</span></div>
          <div class="kpi-box"><strong>${st.wrongCount}</strong><span>Xato javoblar</span></div>
          <div class="kpi-box"><strong>${accuracy}%</strong><span>Aniqlik foizi</span></div>
          <div class="kpi-box"><strong>${avgSec} s</strong><span>O‘rtacha yechish vaqti</span></div>
          <div class="kpi-box"><strong>${st.bestSpeedScore}</strong><span>Tezkor rekord</span></div>
        </div>
        <p style="margin-top:14px;"><strong>O‘zlashtirish darajasi:</strong> ${mastery} (${Progress.getTitleByStars(state.stars)})</p>
      </div>
      <div class="card">
        <h3>📊 Amallar bo‘yicha natijalar</h3>
        ${opRowsHtml}
      </div>
    `;
  }

  function openSettingsModal(state, onSave) {
    const modal = document.getElementById('modal-settings');
    document.getElementById('input-student-name').value = state.studentName;
    document.getElementById('toggle-sound-setting').checked = state.settings.soundEnabled;
    document.getElementById('toggle-anim-setting').checked = state.settings.animationsEnabled;

    let selectedAvatar = state.avatar;
    let selectedFrame = state.frame;

    const avatarGrid = document.getElementById('avatar-picker');
    avatarGrid.innerHTML = '';
    Progress.AVATARS.forEach((av) => {
      const unlocked = state.stars >= av.minStars;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-item ${selectedAvatar === av.icon ? 'selected' : ''} ${unlocked ? '' : 'locked'}`;
      btn.textContent = unlocked ? av.icon : `🔒 ${av.minStars}⭐`;
      btn.disabled = !unlocked;
      btn.addEventListener('click', () => {
        selectedAvatar = av.icon;
        avatarGrid.querySelectorAll('.picker-item').forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
      });
      avatarGrid.appendChild(btn);
    });

    const frameGrid = document.getElementById('frame-picker');
    frameGrid.innerHTML = '';
    Progress.FRAMES.forEach((fr) => {
      const unlocked = state.stars >= fr.minStars;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-item ${selectedFrame === fr.id ? 'selected' : ''} ${unlocked ? '' : 'locked'}`;
      btn.style.fontSize = '0.9rem';
      btn.textContent = unlocked ? fr.label : `🔒 ${fr.minStars}⭐`;
      btn.disabled = !unlocked;
      btn.addEventListener('click', () => {
        selectedFrame = fr.id;
        frameGrid.querySelectorAll('.picker-item').forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
      });
      frameGrid.appendChild(btn);
    });

    modal.classList.remove('hidden');

    const saveBtn = document.getElementById('btn-settings-save');
    saveBtn.onclick = () => {
      const nameVal = document.getElementById('input-student-name').value.trim();
      onSave({
        studentName: nameVal || 'Yosh Sayohatchi',
        avatar: selectedAvatar,
        frame: selectedFrame,
        soundEnabled: document.getElementById('toggle-sound-setting').checked,
        animationsEnabled: document.getElementById('toggle-anim-setting').checked
      });
      modal.classList.add('hidden');
    };
  }

  global.MathApp = global.MathApp || {};
  global.MathApp.UI = {
    showView,
    applySettingsToDom,
    renderHome,
    renderStages,
    renderStats,
    openSettingsModal
  };
})(window);
