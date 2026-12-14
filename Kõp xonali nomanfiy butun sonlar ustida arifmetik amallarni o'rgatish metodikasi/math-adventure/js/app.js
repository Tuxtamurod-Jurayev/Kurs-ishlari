(function (global) {
  const { Storage, Sound, Progress, UI, Game } = global.MathApp;

  let state = Storage.loadState();
  let currentRegionId = 'addition';

  function refreshAll() {
    Sound.setEnabled(state.settings.soundEnabled);
    UI.applySettingsToDom(state);
    Game.setState(state);
    UI.renderHome(state, {
      onSelectRegion: (regionId) => {
        Sound.playClick();
        currentRegionId = regionId;
        UI.renderStages(state, regionId, { onStartStage: startCampaignStage });
        UI.showView('view-stages');
      }
    });
  }

  function startCampaignStage(regionId, stageNum) {
    Sound.playClick();
    const region = Progress.getRegionById(regionId);
    const stage = region.stages.find((s) => s.num === stageNum) || region.stages[0];
    Game.startSession({
      mode: 'campaign',
      regionId,
      stageNum,
      operation: stage.operation || region.operation,
      difficulty: stage.difficulty,
      totalQuestions: 5,
      stageParams: stage
    });
  }

  function openSetupModal(mode) {
    const modal = document.getElementById('modal-setup');
    const titleEl = document.getElementById('setup-modal-title');
    const bodyEl = document.getElementById('setup-modal-body');

    const titles = {
      learn: '📘 O‘rganish rejimi sozlamalari',
      practice: '🎯 Mashq rejimi sozlamalari',
      test: '📝 Sinov rejimi sozlamalari',
      speed: '⚡ Tezkor hisoblash sozlamalari'
    };
    titleEl.textContent = titles[mode] || 'Mashq sozlamalari';

    let html = `
      <div class="form-group">
        <label for="setup-op">Arifmetik amal</label>
        <select id="setup-op">
          <option value="add">Qo‘shish (+)</option>
          <option value="sub">Ayirish (−)</option>
          <option value="mul">Ko‘paytirish (×)</option>
          <option value="div">Bo‘lish (÷)</option>
          <option value="placeValue">Xona birliklari</option>
          <option value="mixed">Aralash amallar</option>
        </select>
      </div>
      <div class="form-group">
        <label for="setup-diff">Qiyinlik darajasi</label>
        <select id="setup-diff">
          <option value="1">1-daraja (2 xonali sonlar)</option>
          <option value="2">2-daraja (3 xonali sonlar)</option>
          <option value="3">3-daraja (4 xonali sonlar)</option>
          <option value="4">4-daraja (5 xonali sonlar)</option>
          <option value="5">5-daraja (6+ xonali sonlar)</option>
        </select>
      </div>
    `;

    if (mode === 'test') {
      html += `
        <div class="form-group">
          <label for="setup-count">Topshiriqlar soni</label>
          <select id="setup-count">
            <option value="10">10 ta topshiriq</option>
            <option value="20">20 ta topshiriq</option>
            <option value="30">30 ta topshiriq</option>
          </select>
        </div>
      `;
    } else if (mode === 'speed') {
      html += `
        <div class="form-group">
          <label for="setup-time">Vaqt cheklovi</label>
          <select id="setup-time">
            <option value="60">60 soniya</option>
            <option value="120">120 soniya</option>
            <option value="180">180 soniya</option>
          </select>
        </div>
      `;
    } else {
      html += `
        <div class="form-group">
          <label for="setup-count">Topshiriqlar soni</label>
          <select id="setup-count">
            <option value="5">5 ta topshiriq</option>
            <option value="10">10 ta topshiriq</option>
            <option value="15">15 ta topshiriq</option>
          </select>
        </div>
      `;
    }

    bodyEl.innerHTML = html;
    modal.classList.remove('hidden');

    document.getElementById('btn-setup-start').onclick = () => {
      Sound.playClick();
      const op = document.getElementById('setup-op').value;
      const diff = Number(document.getElementById('setup-diff').value);
      const countEl = document.getElementById('setup-count');
      const timeEl = document.getElementById('setup-time');

      modal.classList.add('hidden');
      Game.startSession({
        mode,
        operation: op,
        difficulty: diff,
        totalQuestions: countEl ? Number(countEl.value) : 5,
        timeLimitSec: timeEl ? Number(timeEl.value) : 0,
        perQuestionSec: mode === 'test' ? 45 : 0
      });
    };
  }

  function bindEvents() {
    document.getElementById('btn-start-game').addEventListener('click', () => {
      startCampaignStage('addition', 1);
    });

    document.getElementById('btn-continue-game').addEventListener('click', () => {
      const lp = state.lastPlayed || { regionId: 'addition', stageNum: 1 };
      startCampaignStage(lp.regionId, lp.stageNum);
    });

    document.getElementById('btn-practice-open').addEventListener('click', () => {
      Sound.playClick();
      openSetupModal('practice');
    });

    document.getElementById('btn-stats-open').addEventListener('click', () => {
      Sound.playClick();
      UI.renderStats(state);
      UI.showView('view-stats');
    });

    document.getElementById('btn-stats-back').addEventListener('click', () => {
      Sound.playClick();
      refreshAll();
      UI.showView('view-home');
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Barcha yulduzlar va statistika o‘chirilsinmi?')) {
        state = Storage.resetState();
        refreshAll();
        UI.renderStats(state);
      }
    });

    document.getElementById('place-value-banner').addEventListener('click', () => {
      Sound.playClick();
      Game.startSession({ mode: 'placeValue', operation: 'placeValue', difficulty: 2, totalQuestions: 5 });
    });

    document.querySelectorAll('.mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        Sound.playClick();
        const mode = btn.dataset.mode;
        if (mode === 'word') {
          Game.startSession({ mode: 'word', operation: 'word', difficulty: 2, totalQuestions: 5 });
        } else if (mode === 'mistakes') {
          if (state.mistakes.length === 0) {
            alert('Ajoyib! Hozircha xato bajarilgan misollar yo‘q.');
            return;
          }
          Game.startSession({ mode: 'mistakes', operation: 'mixed', difficulty: 2, totalQuestions: Math.min(10, state.mistakes.length) });
        } else {
          openSetupModal(mode);
        }
      });
    });

    document.getElementById('btn-stages-back').addEventListener('click', () => {
      Sound.playClick();
      refreshAll();
      UI.showView('view-home');
    });

    document.getElementById('btn-play-home').addEventListener('click', () => {
      Sound.playClick();
      Game.stopSession();
      refreshAll();
      UI.showView('view-home');
    });

    document.getElementById('btn-toggle-sound').addEventListener('click', () => {
      state.settings.soundEnabled = !state.settings.soundEnabled;
      Storage.saveState(state);
      Sound.setEnabled(state.settings.soundEnabled);
      UI.applySettingsToDom(state);
    });

    document.getElementById('btn-check-answer').addEventListener('click', () => Game.handleCheckAnswer(false));
    document.getElementById('btn-next-question').addEventListener('click', () => Game.nextQuestion());
    document.getElementById('btn-hint').addEventListener('click', () => Game.showHint());

    document.querySelectorAll('.num-key').forEach((btn) => {
      btn.addEventListener('click', () => Game.handleNumpadKey(btn.dataset.key));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && document.getElementById('view-play').classList.contains('active')) {
        const nextBtn = document.getElementById('btn-next-question');
        if (!nextBtn.classList.contains('hidden')) {
          Game.nextQuestion();
        } else {
          Game.handleCheckAnswer(false);
        }
      }
    });

    // Modals close
    document.querySelectorAll('.modal-close, #btn-setup-cancel').forEach((btn) => {
      btn.addEventListener('click', () => {
        btn.closest('.modal-backdrop').classList.add('hidden');
      });
    });

    const openSettings = () => {
      Sound.playClick();
      UI.openSettingsModal(state, (updated) => {
        state.studentName = updated.studentName;
        state.avatar = updated.avatar;
        state.frame = updated.frame;
        state.settings.soundEnabled = updated.soundEnabled;
        state.settings.animationsEnabled = updated.animationsEnabled;
        Storage.saveState(state);
        refreshAll();
      });
    };

    document.getElementById('btn-open-settings').addEventListener('click', openSettings);
    document.getElementById('btn-open-profile').addEventListener('click', openSettings);

    // Summary Modal Buttons
    document.getElementById('btn-summary-home').addEventListener('click', () => {
      document.getElementById('modal-summary').classList.add('hidden');
      refreshAll();
      UI.showView('view-home');
    });

    document.getElementById('btn-summary-retry').addEventListener('click', () => {
      const s = Game.getSession();
      document.getElementById('modal-summary').classList.add('hidden');
      Game.startSession({
        mode: s.mode,
        regionId: s.regionId,
        stageNum: s.stageNum,
        operation: s.operation,
        difficulty: s.difficulty,
        totalQuestions: s.totalQuestions,
        timeLimitSec: s.timeLimitSec,
        perQuestionSec: s.perQuestionSec,
        stageParams: s.stageParams
      });
    });

    document.getElementById('btn-summary-next').addEventListener('click', () => {
      const s = Game.getSession();
      document.getElementById('modal-summary').classList.add('hidden');
      if (s.regionId && s.stageNum < 10) {
        startCampaignStage(s.regionId, s.stageNum + 1);
      }
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    refreshAll();
    bindEvents();
    registerServiceWorker();
  });
})(window);
