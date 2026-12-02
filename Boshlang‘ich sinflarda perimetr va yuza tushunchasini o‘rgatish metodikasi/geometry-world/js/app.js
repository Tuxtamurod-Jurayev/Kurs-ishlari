window.GW = window.GW || {};

GW.app = {
  async init() {
    GW.storage.loadSettings();
    await GW.storage.loadProgress();
    await GW.database.init();

    this._applySettingsToDOM();
    this._bindEvents();
    this._registerSW();

    GW.router.go('menu');
  },

  renderMenu() {
    const s = GW.state.settings;
    const av = GW.AVATARS.find((a) => a.id === s.avatar) || GW.AVATARS[0];
    document.getElementById('menu-player-name').textContent = s.playerName || 'Sayyoh';
    document.getElementById('menu-avatar-icon').innerHTML = `<i class="${av.icon}"></i>`;

    const contBtn = document.getElementById('btn-continue-game');
    if (contBtn) {
      contBtn.hidden = !s.lastWorld;
    }
  },

  renderWorldMap() {
    const s = GW.state.settings;
    const p = GW.state.progress;
    const av = GW.AVATARS.find((a) => a.id === s.avatar) || GW.AVATARS[0];

    document.getElementById('map-player-name').textContent = s.playerName || 'Sayyoh';
    document.getElementById('map-avatar-icon').innerHTML = `<i class="${av.icon}"></i>`;
    document.getElementById('map-player-level').textContent = `${Math.max(1, Math.floor(p.score / 100) + 1)}-daraja`;
    document.getElementById('map-total-stars').textContent = p.stars;
    document.getElementById('map-total-score').textContent = p.score;

    const pct = GW.progress.getOverallPercentage();
    document.getElementById('map-progress-fill').style.width = `${pct}%`;
    document.getElementById('map-progress-text').textContent = `${pct}%`;

    const grid = document.getElementById('worlds-grid');
    grid.innerHTML = '';

    GW.state.data.worlds.forEach((w) => {
      const unlocked = w.unlockedByDefault || p.unlockedWorlds.includes(w.id);
      const stats = p.worldStats[w.id] || { completed: 0, stars: 0 };

      const card = GW.helpers.el('div', {
        className: `world-card ${unlocked ? '' : 'world-card--locked'}`,
        html: `
          <div class="world-card__banner" style="background: linear-gradient(135deg, ${w.color}, ${w.color}dd)">
            <span class="world-card__icon"><i class="${w.icon}"></i></span>
            <span class="world-card__num">${w.order}-hudud • ${w.gradeRange}</span>
          </div>
          <h3 class="world-card__title">${w.name}</h3>
          <p class="world-card__desc">${w.description}</p>
          <div class="world-card__meta">
            <span>${stats.completed} marta bajarilgan</span>
            <span class="world-card__stars"><i class="fa-solid fa-star"></i> ${stats.stars} / 3</span>
          </div>
        `
      });

      const btn = GW.helpers.el('button', {
        type: 'button',
        className: `btn ${unlocked ? 'btn--primary' : 'btn--light'} btn--block`,
        disabled: !unlocked,
        html: unlocked
          ? '<i class="fa-solid fa-play"></i> <span>Kirish</span>'
          : '<i class="fa-solid fa-lock"></i> <span>Oldingi hududni tugating</span>',
        onClick: () => {
          GW.audio.play('click');
          GW.gameEngine.startWorld(w.id);
        }
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  },

  renderPracticeHub() {
    document.getElementById('practice-total-stars').textContent = GW.state.progress.stars;
    const grid = document.getElementById('minigames-grid');
    grid.innerHTML = '';

    Object.entries(GW.games).forEach(([id, game]) => {
      const card = GW.helpers.el('div', {
        className: 'minigame-card',
        html: `
          <div class="minigame-card__icon" style="background:${game.color || '#4361EE'}">
            <i class="${game.icon || 'fa-solid fa-gamepad'}"></i>
          </div>
          <h4 class="minigame-card__title">${game.title}</h4>
          <p class="minigame-card__desc">${game.description}</p>
        `
      });
      const btn = GW.helpers.el('button', {
        type: 'button',
        className: 'btn btn--light btn--sm btn--block',
        html: '<i class="fa-solid fa-play"></i> O‘ynash',
        onClick: () => {
          GW.audio.play('click');
          GW.gameEngine.startMiniGame(id);
        }
      });
      card.appendChild(btn);
      grid.appendChild(card);
    });
  },

  _bindEvents() {
    // Main Menu buttons
    document.getElementById('btn-start-game').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.go('map');
    });
    document.getElementById('btn-continue-game').addEventListener('click', () => {
      GW.audio.play('click');
      GW.gameEngine.startWorld(GW.state.settings.lastWorld || 'shapes');
    });
    document.getElementById('btn-open-map').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.go('map');
    });
    document.getElementById('btn-open-practice').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.go('practice');
    });
    document.getElementById('btn-open-achievements').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.go('achievements');
    });
    document.getElementById('btn-open-settings').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.openModal('modal-settings');
    });

    // Bottom & Back Navigation
    GW.helpers.$$('[data-route]').forEach((el) => {
      el.addEventListener('click', () => {
        GW.audio.play('click');
        GW.router.go(el.dataset.route);
      });
    });
    document.getElementById('btn-nav-settings').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.openModal('modal-settings');
    });

    // Gameplay Controls
    document.getElementById('btn-gameplay-back').addEventListener('click', () => {
      GW.audio.play('click');
      GW.router.go(GW.state.activeSession?.mode === 'minigame' ? 'practice' : 'map');
    });
    document.getElementById('btn-check-answer').addEventListener('click', () => GW.gameEngine.checkAnswer());
    document.getElementById('btn-next-task').addEventListener('click', () => GW.gameEngine.nextTask());
    document.getElementById('btn-reset-task').addEventListener('click', () => GW.gameEngine.resetTask());
    document.getElementById('btn-help').addEventListener('click', () => GW.helpSystem.openModal());
    document.getElementById('btn-next-help-step').addEventListener('click', () => GW.helpSystem.nextStep());

    // Practice Generator & Lab
    document.getElementById('btn-start-custom-practice').addEventListener('click', () => {
      const g = document.getElementById('practice-grade-select').value;
      const t = document.getElementById('practice-topic-select').value;
      const d = document.getElementById('practice-difficulty-select').value;
      GW.gameEngine.startCustomPractice(g, t, d);
    });
    document.getElementById('btn-open-diff-lab').addEventListener('click', () => {
      GW.gameEngine.startDiffLab();
    });

    // Modals & Settings
    GW.helpers.$$('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => GW.router.closeAllModals());
    });
    document.getElementById('modal-backdrop').addEventListener('click', () => GW.router.closeAllModals());

    const toggleSfx = () => {
      GW.state.settings.sfx = !GW.state.settings.sfx;
      GW.storage.saveSettings();
      this._applySettingsToDOM();
    };
    document.getElementById('btn-menu-sound').addEventListener('click', toggleSfx);
    document.getElementById('btn-gameplay-sound').addEventListener('click', toggleSfx);

    document.getElementById('setting-sfx').addEventListener('change', (e) => {
      GW.state.settings.sfx = e.target.checked;
      GW.storage.saveSettings();
      this._applySettingsToDOM();
    });
    document.getElementById('setting-music').addEventListener('change', (e) => {
      GW.state.settings.music = e.target.checked;
      GW.storage.saveSettings();
      GW.audio.toggleMusic(e.target.checked);
    });
    document.getElementById('setting-reduced-motion').addEventListener('change', (e) => {
      GW.state.settings.reducedMotion = e.target.checked;
      GW.storage.saveSettings();
      this._applySettingsToDOM();
    });

    const toggleFullscreen = () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    };
    document.getElementById('btn-menu-fullscreen').addEventListener('click', toggleFullscreen);
    document.getElementById('btn-setting-fullscreen').addEventListener('click', toggleFullscreen);

    // Profile / Avatar modal
    const openProfile = () => {
      this._renderAvatarPicker();
      document.getElementById('profile-name-input').value = GW.state.settings.playerName || '';
      GW.router.openModal('modal-profile');
    };
    document.getElementById('btn-menu-profile').addEventListener('click', openProfile);
    document.getElementById('btn-map-profile').addEventListener('click', openProfile);
    document.getElementById('btn-setting-avatar').addEventListener('click', () => {
      GW.router.closeAllModals();
      openProfile();
    });
    document.getElementById('btn-save-profile').addEventListener('click', () => {
      const name = document.getElementById('profile-name-input').value.trim() || 'Sayyoh';
      GW.state.settings.playerName = name;
      GW.storage.saveSettings();
      GW.router.closeAllModals();
      this.renderMenu();
      if (GW.state.route === 'map') this.renderWorldMap();
    });

    document.getElementById('btn-setting-guide').addEventListener('click', () => {
      GW.router.closeAllModals();
      GW.router.openModal('modal-guide');
    });

    document.getElementById('btn-setting-reset').addEventListener('click', () => {
      GW.router.closeAllModals();
      GW.router.openModal('modal-confirm');
    });

    document.getElementById('btn-confirm-reset').addEventListener('click', async () => {
      await GW.storage.resetProgress();
      GW.router.closeAllModals();
      GW.helpers.toast('Barcha progress tozalandi.', 'info');
      GW.router.go('menu');
    });

    document.getElementById('btn-complete-retry').addEventListener('click', () => {
      GW.router.closeAllModals();
      const s = GW.state.activeSession;
      if (s && s.mode === 'world') GW.gameEngine.startWorld(s.id);
      else if (s && s.mode === 'minigame') GW.gameEngine.startMiniGame(s.id);
      else GW.router.go('map');
    });

    document.getElementById('btn-complete-map').addEventListener('click', () => {
      GW.router.closeAllModals();
      GW.router.go('map');
    });
  },

  _renderAvatarPicker() {
    const wrap = document.getElementById('avatar-picker');
    wrap.innerHTML = '';
    GW.AVATARS.forEach((av) => {
      const btn = GW.helpers.el('button', {
        type: 'button',
        className: `avatar-option ${GW.state.settings.avatar === av.id ? 'avatar-option--active' : ''}`,
        html: `<i class="${av.icon}"></i>`,
        'aria-label': av.label,
        onClick: () => {
          GW.state.settings.avatar = av.id;
          this._renderAvatarPicker();
        }
      });
      wrap.appendChild(btn);
    });
  },

  _applySettingsToDOM() {
    const s = GW.state.settings;
    document.body.classList.toggle('reduced-motion', !!s.reducedMotion);
    document.getElementById('setting-sfx').checked = !!s.sfx;
    document.getElementById('setting-music').checked = !!s.music;
    document.getElementById('setting-reduced-motion').checked = !!s.reducedMotion;

    const iconClass = s.sfx ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    document.getElementById('btn-menu-sound').innerHTML = `<i class="${iconClass}"></i>`;
    document.getElementById('btn-gameplay-sound').innerHTML = `<i class="${iconClass}"></i>`;
  },

  _registerSW() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  GW.app.init();
});
