(function (global) {
  'use strict';

  function showView(viewId) {
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewId}`);
    if (target) target.classList.add('active');
    global.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.remove('hidden');
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (el) el.classList.add('hidden');
  }

  function renderHome(state) {
    const { ProgressManager } = global;
    document.getElementById('home-student-name').textContent = state.profile.name;
    document.getElementById('home-avatar').textContent = state.profile.avatar;
    document.getElementById('home-student-title').textContent = ProgressManager.getTitleForScore(state.score);
    document.getElementById('home-level').textContent = state.level;
    document.getElementById('home-score').textContent = state.score;
    document.getElementById('home-stars').textContent = state.stars;

    const frameEl = document.getElementById('home-avatar-frame');
    frameEl.className = 'avatar-frame';
    if (state.profile.frame && state.profile.frame !== 'default') {
      frameEl.classList.add(`frame-${state.profile.frame}`);
    }

    const lastReg = ProgressManager.REGIONS.find((r) => r.id === state.lastLocation.regionId) || ProgressManager.REGIONS[0];
    document.getElementById('continue-desc').textContent = `${lastReg.name} · ${state.lastLocation.stageIndex + 1}-bosqich`;

    const mapEl = document.getElementById('regions-map');
    mapEl.innerHTML = '';
    ProgressManager.REGIONS.forEach((region) => {
      const unlocked = state.unlockedRegions.includes(region.id);
      const stars = ProgressManager.getRegionStars(state, region.id);
      const maxStars = region.stagesCount * 3;
      const doneCount = ProgressManager.getRegionCompletedCount(state, region.id);
      const pct = Math.round((doneCount / region.stagesCount) * 100);

      const card = document.createElement('div');
      card.className = `region-card ${unlocked ? '' : 'locked'}`;
      card.style.setProperty('--region-color', region.color);
      card.style.setProperty('--region-bg', region.bg);
      card.innerHTML = `
        <div class="region-top">
          <div class="region-emoji">${unlocked ? region.emoji : '🔒'}</div>
          <span class="region-stars">⭐ ${stars}/${maxStars}</span>
        </div>
        <div class="region-title">${region.name}</div>
        <div class="region-desc">${region.desc}</div>
        <div class="region-progress-bar">
          <div class="region-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="region-footer">
          <span>${doneCount}/${region.stagesCount} bosqich</span>
          <span>${unlocked ? 'Kirish ➜' : 'Yopiq'}</span>
        </div>
      `;
      if (unlocked) {
        card.addEventListener('click', () => {
          global.SoundManager.playClick();
          openRegionStagesModal(state, region);
        });
      }
      mapEl.appendChild(card);
    });
  }

  function openRegionStagesModal(state, region) {
    const { ProgressManager } = global;
    document.getElementById('modal-region-title').textContent = `${region.emoji} ${region.name}`;
    document.getElementById('modal-region-desc').textContent = region.desc;
    const grid = document.getElementById('stages-grid');
    grid.innerHTML = '';

    for (let i = 0; i < region.stagesCount; i++) {
      const unlocked = ProgressManager.isStageUnlocked(state, region.id, i);
      const rec = state.completedStages[ProgressManager.getStageKey(region.id, i)];
      const starsText = rec ? '⭐'.repeat(rec.stars) + '☆'.repeat(3 - rec.stars) : '☆☆☆';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'stage-btn';
      btn.disabled = !unlocked;
      btn.innerHTML = `
        <span>${unlocked ? `${i + 1}-bosqich` : '🔒 Yopiq'}</span>
        <span style="font-size:0.95rem;">${starsText}</span>
        ${rec ? `<small class="muted">${rec.bestAccuracy}%</small>` : ''}
      `;
      if (unlocked) {
        btn.addEventListener('click', () => {
          global.SoundManager.playClick();
          closeModal('modal-stages');
          global.GameEngine.startAdventureStage(region.id, i);
        });
      }
      grid.appendChild(btn);
    }
    openModal('modal-stages');
  }

  function renderStats(state) {
    const { stats } = state;
    const accuracy = stats.totalTasks > 0
      ? Math.round((stats.correctTasks / stats.totalTasks) * 100)
      : 0;
    const avgSec = stats.totalTasks > 0
      ? (stats.totalTimeMs / stats.totalTasks / 1000).toFixed(1)
      : '0.0';

    document.getElementById('stats-overview').innerHTML = `
      <div class="stat-box"><div class="stat-box-val">${stats.totalTasks}</div><div class="stat-box-lbl">Jami topshiriqlar</div></div>
      <div class="stat-box"><div class="stat-box-val" style="color:var(--green)">${stats.correctTasks}</div><div class="stat-box-lbl">To‘g‘ri javoblar</div></div>
      <div class="stat-box"><div class="stat-box-val" style="color:var(--purple)">${accuracy}%</div><div class="stat-box-lbl">Aniqlik foizi</div></div>
      <div class="stat-box"><div class="stat-box-val" style="color:var(--orange)">${avgSec}s</div><div class="stat-box-lbl">O‘rtacha vaqt</div></div>
    `;

    const opLabels = {
      add: '➕ Qo‘shish',
      sub: '➖ Ayirish',
      mul: '✖️ Ko‘paytirish',
      div: '➗ Bo‘lish',
      props: '🧪 Xossalar',
      inv: '🔄 Teskari amallar',
      word: '🏙️ Masalalar',
      mixed: '🎲 Aralash'
    };

    const barsEl = document.getElementById('stats-by-op');
    barsEl.innerHTML = '';
    Object.keys(opLabels).forEach((key) => {
      const b = stats.byOp[key] || { total: 0, correct: 0 };
      const pct = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
      barsEl.innerHTML += `
        <div class="stat-bar-row">
          <div class="stat-bar-head">
            <span>${opLabels[key]}</span>
            <span>${b.correct}/${b.total} (${pct}%)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    });

    const rewardsEl = document.getElementById('rewards-gallery');
    rewardsEl.innerHTML = '';
    global.ProgressManager.TITLES.forEach((t) => {
      const unlocked = state.score >= t.minScore;
      rewardsEl.innerHTML += `
        <div class="reward-item ${unlocked ? 'unlocked' : 'locked'}">
          <span style="font-size:1.5rem;">${unlocked ? '🏅' : '🔒'}</span>
          <div>
            <strong>${t.name}</strong>
            <div class="muted" style="font-size:0.8rem;">${t.minScore} ball</div>
          </div>
        </div>
      `;
    });
  }

  function renderSettingsModal(state) {
    const { ProgressManager } = global;
    document.getElementById('input-student-name').value = state.profile.name;
    document.getElementById('toggle-sound').checked = state.settings.sound;
    document.getElementById('toggle-animations').checked = state.settings.animations;

    const avPicker = document.getElementById('avatar-picker');
    avPicker.innerHTML = '';
    ProgressManager.AVATARS.forEach((av) => {
      const unlocked = state.stars >= av.minStars;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-item ${state.profile.avatar === av.id ? 'selected' : ''}`;
      btn.disabled = !unlocked;
      btn.title = unlocked ? av.name : `${av.minStars} yulduz kerak`;
      btn.textContent = unlocked ? av.id : '🔒';
      btn.addEventListener('click', () => {
        avPicker.querySelectorAll('.picker-item').forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
        avPicker.dataset.selected = av.id;
      });
      avPicker.appendChild(btn);
    });
    avPicker.dataset.selected = state.profile.avatar;

    const frPicker = document.getElementById('frame-picker');
    frPicker.innerHTML = '';
    ProgressManager.FRAMES.forEach((fr) => {
      const unlocked = state.stars >= fr.minStars;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `picker-item ${state.profile.frame === fr.id ? 'selected' : ''}`;
      btn.disabled = !unlocked;
      btn.style.fontSize = '0.9rem';
      btn.textContent = unlocked ? fr.name : `🔒 ${fr.minStars}⭐`;
      btn.addEventListener('click', () => {
        frPicker.querySelectorAll('.picker-item').forEach((el) => el.classList.remove('selected'));
        btn.classList.add('selected');
        frPicker.dataset.selected = fr.id;
      });
      frPicker.appendChild(btn);
    });
    frPicker.dataset.selected = state.profile.frame;
  }

  global.UIController = {
    showView,
    openModal,
    closeModal,
    renderHome,
    renderStats,
    renderSettingsModal
  };
})(window);
