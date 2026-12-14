(function (global) {
  'use strict';

  let appState = null;
  let deferredInstallPrompt = null;

  function applySettings(state) {
    global.SoundManager.setEnabled(state.settings.sound);
    document.body.classList.toggle('no-animations', !state.settings.animations);
    const hudSound = document.getElementById('btn-hud-sound');
    if (hudSound) hudSound.textContent = state.settings.sound ? '🔊' : '🔇';
  }

  function registerSW() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./service-worker.js').catch((err) => {
        console.warn('ServiceWorker ro‘yxatdan o‘tmadi:', err);
      });
    }
  }

  function setupEvents() {
    const { UIController, GameEngine, LearningModule, StorageManager, SoundManager } = global;

    // Home navigation buttons
    document.getElementById('btn-start-game').addEventListener('click', () => {
      SoundManager.playClick();
      GameEngine.startAdventureStage('add', 0);
    });

    document.getElementById('btn-continue-game').addEventListener('click', () => {
      SoundManager.playClick();
      const { regionId, stageIndex } = appState.lastLocation || { regionId: 'add', stageIndex: 0 };
      GameEngine.startAdventureStage(regionId, stageIndex);
    });

    document.getElementById('btn-open-learn').addEventListener('click', () => {
      SoundManager.playClick();
      UIController.showView('learn');
      LearningModule.renderLearningTopic('add', document.getElementById('learn-content'));
    });

    document.getElementById('btn-open-practice').addEventListener('click', () => {
      SoundManager.playClick();
      UIController.showView('practice');
    });

    document.getElementById('btn-open-stats').addEventListener('click', () => {
      SoundManager.playClick();
      UIController.renderStats(appState);
      UIController.showView('stats');
    });

    // Subpage back buttons
    document.querySelectorAll('[data-nav="home"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        SoundManager.playClick();
        UIController.renderHome(appState);
        UIController.showView('home');
      });
    });

    // Learn tabs
    document.getElementById('learn-tabs').addEventListener('click', (e) => {
      const btn = e.target.closest('.tab-btn');
      if (!btn) return;
      SoundManager.playClick();
      document.querySelectorAll('#learn-tabs .tab-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      LearningModule.renderLearningTopic(btn.dataset.topic, document.getElementById('learn-content'));
    });

    // Practice mode selector
    let selectedPracticeMode = 'practice';
    document.getElementById('practice-mode-pills').addEventListener('click', (e) => {
      const btn = e.target.closest('.pill-btn');
      if (!btn) return;
      SoundManager.playClick();
      document.querySelectorAll('#practice-mode-pills .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedPracticeMode = btn.dataset.mode;

      document.getElementById('group-speed-duration').classList.toggle('hidden', selectedPracticeMode !== 'speed');
      document.getElementById('group-count').classList.toggle('hidden', selectedPracticeMode === 'speed' || selectedPracticeMode === 'compare');
      document.getElementById('group-timer-toggle').classList.toggle('hidden', selectedPracticeMode !== 'practice');
      document.getElementById('group-operation').classList.toggle('hidden', selectedPracticeMode === 'compare');
    });

    document.getElementById('btn-launch-practice').addEventListener('click', () => {
      SoundManager.playClick();
      GameEngine.startPracticeMode({
        mode: selectedPracticeMode,
        op: document.getElementById('practice-op').value,
        diff: document.getElementById('practice-diff').value,
        count: document.getElementById('practice-count').value,
        timed: document.getElementById('practice-timed').checked,
        speedDuration: document.getElementById('speed-duration').value
      });
    });

    // Game HUD & Controls
    document.getElementById('btn-game-home').addEventListener('click', () => {
      SoundManager.playClick();
      GameEngine.exitToHome();
    });

    document.getElementById('btn-hud-sound').addEventListener('click', () => {
      appState.settings.sound = !appState.settings.sound;
      applySettings(appState);
      StorageManager.save(appState);
    });

    document.getElementById('btn-submit-answer').addEventListener('click', () => {
      GameEngine.submitAnswer();
    });

    document.getElementById('btn-next-task').addEventListener('click', () => {
      SoundManager.playClick();
      GameEngine.nextTask();
    });

    document.getElementById('btn-show-hint').addEventListener('click', () => {
      SoundManager.playClick();
      GameEngine.showHint();
    });

    document.getElementById('btn-animate-model').addEventListener('click', () => {
      SoundManager.playClick();
      GameEngine.replayVisual();
    });

    // Enter key to submit
    document.getElementById('answer-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        GameEngine.submitAnswer();
      }
    });

    // On-screen numpad
    document.getElementById('numpad').addEventListener('click', (e) => {
      const btn = e.target.closest('.num-key');
      if (!btn) return;
      SoundManager.playClick();
      const input = document.getElementById('answer-input');
      const key = btn.dataset.key;
      if (key === 'clear') {
        input.value = '';
      } else if (key === 'back') {
        input.value = input.value.slice(0, -1);
      } else {
        input.value += key;
      }
      input.focus();
    });

    // Settings Modal
    document.getElementById('btn-open-settings').addEventListener('click', () => {
      SoundManager.playClick();
      UIController.renderSettingsModal(appState);
      UIController.openModal('modal-settings');
    });

    document.getElementById('btn-save-settings').addEventListener('click', () => {
      const name = document.getElementById('input-student-name').value.trim();
      if (name) appState.profile.name = name;
      appState.profile.avatar = document.getElementById('avatar-picker').dataset.selected || appState.profile.avatar;
      appState.profile.frame = document.getElementById('frame-picker').dataset.selected || appState.profile.frame;
      appState.settings.sound = document.getElementById('toggle-sound').checked;
      appState.settings.animations = document.getElementById('toggle-animations').checked;

      applySettings(appState);
      StorageManager.save(appState);
      UIController.renderHome(appState);
      UIController.closeModal('modal-settings');
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (confirm('Barcha natijalar va yulduzlar o‘chirilsinmi?')) {
        appState = StorageManager.reset();
        GameEngine.init(appState);
        applySettings(appState);
        UIController.renderHome(appState);
        UIController.closeModal('modal-settings');
      }
    });

    // Modal close buttons & backdrops
    document.querySelectorAll('.modal-close').forEach((btn) => {
      btn.addEventListener('click', () => {
        UIController.closeModal(btn.dataset.close);
      });
    });

    // PWA Install
    global.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById('btn-install-pwa').classList.remove('hidden');
    });

    document.getElementById('btn-install-pwa').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('btn-install-pwa').classList.add('hidden');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    appState = global.StorageManager.load();
    applySettings(appState);
    global.GameEngine.init(appState);
    global.UIController.renderHome(appState);
    setupEvents();
    registerSW();
  });
})(window);
