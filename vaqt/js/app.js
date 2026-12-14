/**
 * Asosiy ilova boshqaruvchisi (Router, Modallar, Konfetti, Profil, Nishonlar)
 */
(function () {
  const views = {
    map: document.getElementById('view-map'),
    game: document.getElementById('view-game'),
    team: document.getElementById('view-team')
  };

  const els = {
    headerStars: document.getElementById('header-stars'),
    headerCoins: document.getElementById('header-coins'),
    headerBadges: document.getElementById('header-badges'),
    headerAvatar: document.getElementById('header-avatar'),
    headerName: document.getElementById('header-name'),
    mapGreeting: document.getElementById('map-greeting'),
    overallFill: document.getElementById('overall-progress-fill'),
    overallText: document.getElementById('overall-progress-text'),

    gameModulePill: document.getElementById('game-module-pill'),
    gameTitle: document.getElementById('game-title'),
    gameStepCounter: document.getElementById('game-step-counter'),
    gameProgressFill: document.getElementById('game-progress-fill'),
    subgameTabs: document.getElementById('subgame-tabs'),
    gameStage: document.getElementById('game-stage'),
    feedbackBox: document.getElementById('feedback-box'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackText: document.getElementById('feedback-text'),
    btnNextQuestion: document.getElementById('btn-next-question'),

    modalProfile: document.getElementById('modal-profile'),
    profileForm: document.getElementById('profile-form'),
    inputName: document.getElementById('input-name'),
    inputGrade: document.getElementById('input-grade'),
    inputClassCode: document.getElementById('input-class-code'),
    avatarGrid: document.getElementById('avatar-grid'),

    modalBadges: document.getElementById('modal-badges'),
    badgesGrid: document.getElementById('badges-grid'),

    modalTeacher: document.getElementById('modal-teacher'),
    teacherContent: document.getElementById('teacher-panel-content'),
    teamContainer: document.getElementById('team-game-container'),
    toast: document.getElementById('toast')
  };

  let nextCallback = null;
  let selectedAvatar = '🧑‍🚀';

  /* -------------------- View Switching -------------------- */
  function showView(name) {
    window.SoundManager.stopSpeak();
    Object.values(views).forEach((v) => v.classList.remove('active'));
    views[name].classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (name === 'map') refreshMapUI();
  }

  /* -------------------- Header & Map UI -------------------- */
  function starsString(count) {
    return '⭐'.repeat(count) + '☆'.repeat(Math.max(0, 3 - count));
  }

  function updateHeaderStats() {
    const s = window.GameState.get();
    els.headerStars.textContent = s.stars;
    els.headerCoins.textContent = s.coins;
    els.headerBadges.textContent = s.badges.length;
    els.headerAvatar.textContent = s.profile.avatar || '🧑‍🚀';
    els.headerName.textContent = s.profile.name || 'Mehmon';
  }

  function refreshMapUI() {
    updateHeaderStats();
    const s = window.GameState.get();
    const displayName = s.profile.name || 'Sayohatchi';
    els.mapGreeting.textContent = `Salom, ${displayName}! ${s.profile.avatar || '👋'}`;

    const pct = window.GameState.getOverallPercent();
    els.overallFill.style.width = `${pct}%`;
    els.overallText.textContent = `${pct}%`;

    ['mod1', 'mod2', 'mod3', 'mod4', 'final'].forEach((id) => {
      const target = document.getElementById(`stars-${id}`);
      if (target) target.textContent = starsString(s.moduleStars[id] || 0);
    });
  }

  /* -------------------- Game Context API (for modules) -------------------- */
  const moduleContext = {
    stageEl: els.gameStage,
    setHeader(pill, title) {
      els.gameModulePill.textContent = pill;
      els.gameTitle.textContent = title;
    },
    setProgress(step, total) {
      els.gameStepCounter.textContent = `${step} / ${total}`;
      const pct = Math.round((step / Math.max(1, total)) * 100);
      els.gameProgressFill.style.width = `${pct}%`;
    },
    renderTabs(tabs) {
      if (!tabs || tabs.length === 0) {
        els.subgameTabs.innerHTML = '';
        return;
      }
      els.subgameTabs.innerHTML = tabs
        .map(
          (t, i) => `
        <button class="subgame-tab ${t.active ? 'active' : ''} ${t.done ? 'done' : ''}" data-tab="${i}">
          ${t.label}
        </button>
      `
        )
        .join('');
      els.subgameTabs.querySelectorAll('.subgame-tab').forEach((btn) => {
        btn.addEventListener('click', () => {
          window.SoundManager.playClick();
          tabs[Number(btn.dataset.tab)].onClick();
        });
      });
    },
    hideFeedback() {
      els.feedbackBox.classList.add('hidden');
      els.btnNextQuestion.classList.add('hidden');
      nextCallback = null;
    },
    showFeedback(isSuccess, message, onNext) {
      els.feedbackBox.classList.remove('hidden', 'success', 'hint');
      if (isSuccess) {
        window.SoundManager.playCorrect();
        els.feedbackBox.classList.add('success');
        els.feedbackIcon.textContent = '🎉';
        els.feedbackTitle.textContent = 'Ajoyib! Barakalla!';
        els.feedbackText.textContent = message;
        nextCallback = onNext || null;
        els.btnNextQuestion.classList.toggle('hidden', !onNext);
        window.SoundManager.speak('Barakalla! To‘g‘ri javob!');
      } else {
        window.SoundManager.playHint();
        els.feedbackBox.classList.add('hint');
        els.feedbackIcon.textContent = '💡';
        els.feedbackTitle.textContent = 'Keling, birga o‘ylab ko‘ramiz:';
        els.feedbackText.textContent = message;
        els.btnNextQuestion.classList.add('hidden');
        window.SoundManager.speak(message);
      }
    },
    updateHeaderStats,
    showModuleSummary(moduleId, title, emoji, badgeName, extraLine = '') {
      moduleContext.hideFeedback();
      window.SoundManager.playFanfare();
      launchConfetti();
      updateHeaderStats();
      els.gameStage.innerHTML = `
        <div class="summary-screen">
          <div class="summary-trophy">${emoji}</div>
          <h2>Tabriklaymiz! "${title}" yakunlandi!</h2>
          <p style="color:#475569; font-weight:700; margin-bottom:8px;">
            Siz "<strong>${badgeName}</strong>" virtual nishonini qo‘lga kiritdingiz! 🏅
          </p>
          ${extraLine ? `<p style="color:#15803d; font-weight:800;">${extraLine}</p>` : ''}
          <div class="summary-stats">
            <div class="summary-stat-box">
              <span>Jami yulduzlar</span>
              <span class="big">⭐ ${window.GameState.get().stars}</span>
            </div>
            <div class="summary-stat-box">
              <span>Jami tangalar</span>
              <span class="big">🪙 ${window.GameState.get().coins}</span>
            </div>
          </div>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="btn btn-primary btn-lg" id="sum-back-map">🗺️ Xaritaga qaytish</button>
            <button class="btn btn-gold btn-lg" id="sum-replay">🔄 Qayta o‘ynash</button>
          </div>
        </div>
      `;
      els.gameStage.querySelector('#sum-back-map').addEventListener('click', () => showView('map'));
      els.gameStage.querySelector('#sum-replay').addEventListener('click', () => startModule(moduleId));
    }
  };

  function startModule(moduleId) {
    window.SoundManager.playClick();
    showView('game');
    if (moduleId === 'mod1') window.Module1Time.start(moduleContext);
    else if (moduleId === 'mod2') window.Module2Distance.start(moduleContext);
    else if (moduleId === 'mod3') window.Module3Speed.start(moduleContext);
    else if (moduleId === 'mod4') window.Module4Journey.start(moduleContext, false);
    else if (moduleId === 'final') window.Module4Journey.start(moduleContext, true);
  }

  /* -------------------- Profile Modal -------------------- */
  function openProfileModal() {
    const p = window.GameState.get().profile;
    els.inputName.value = p.name || '';
    els.inputGrade.value = p.grade || '3';
    els.inputClassCode.value = p.classCode || '';
    selectedAvatar = p.avatar || '🧑‍🚀';

    els.avatarGrid.innerHTML = window.GAME_DATA.avatars
      .map(
        (av) => `
      <div class="avatar-option ${av.emoji === selectedAvatar ? 'selected' : ''}" data-emoji="${av.emoji}">
        <span class="av-emoji">${av.emoji}</span>
        <span class="av-name">${av.name}</span>
      </div>
    `
      )
      .join('');

    els.avatarGrid.querySelectorAll('.avatar-option').forEach((card) => {
      card.addEventListener('click', () => {
        window.SoundManager.playClick();
        selectedAvatar = card.dataset.emoji;
        els.avatarGrid.querySelectorAll('.avatar-option').forEach((c) => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });

    els.modalProfile.classList.remove('hidden');
  }

  els.profileForm.addEventListener('submit', (e) => {
    e.preventDefault();
    window.GameState.updateProfile(
      els.inputName.value,
      els.inputGrade.value,
      els.inputClassCode.value,
      selectedAvatar
    );
    els.modalProfile.classList.add('hidden');
    refreshMapUI();
    showToast(`Xush kelibsan, ${window.GameState.get().profile.name}! 🚀`);
  });

  /* -------------------- Badges Modal -------------------- */
  function openBadgesModal() {
    const unlocked = window.GameState.get().badges;
    els.badgesGrid.innerHTML = window.GAME_DATA.badges
      .map((b) => {
        const isUnlocked = unlocked.includes(b.id);
        return `
          <div class="badge-item ${isUnlocked ? 'unlocked' : ''}">
            <div class="badge-emoji">${b.emoji}</div>
            <div class="badge-name">${b.name}</div>
            <div class="badge-desc">${isUnlocked ? '✅ Qo‘lga kiritilgan!' : b.desc}</div>
          </div>
        `;
      })
      .join('');
    els.modalBadges.classList.remove('hidden');
  }

  /* -------------------- Teacher Modal & Team Game -------------------- */
  function openTeacherModal() {
    window.TeacherManager.renderTeacherModal(els.teacherContent, () => {
      els.modalTeacher.classList.add('hidden');
      startTeamView();
    });
    els.modalTeacher.classList.remove('hidden');
  }

  function startTeamView() {
    showView('team');
    window.TeacherManager.startTeamGame(els.teamContainer, launchConfetti);
  }

  /* -------------------- Toast -------------------- */
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2800);
  }

  /* -------------------- 60 FPS Confetti Animation -------------------- */
  function launchConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx2d = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#38bdf8', '#22c55e', '#facc15', '#f97316', '#a855f7', '#f43f5e'];
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.6,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    }));

    let frames = 0;
    function tick() {
      ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx2d.save();
        ctx2d.translate(p.x, p.y);
        ctx2d.rotate((p.rot * Math.PI) / 180);
        ctx2d.fillStyle = p.color;
        ctx2d.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.4);
        ctx2d.restore();
      });
      frames += 1;
      if (frames < 150) {
        requestAnimationFrame(tick);
      } else {
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  /* -------------------- Wire Up Global Events -------------------- */
  document.getElementById('btn-home').addEventListener('click', () => showView('map'));
  document.getElementById('btn-back-map').addEventListener('click', () => showView('map'));
  document.getElementById('btn-team-back').addEventListener('click', () => showView('map'));
  document.getElementById('btn-team-quick').addEventListener('click', startTeamView);
  document.getElementById('btn-team-restart').addEventListener('click', startTeamView);

  document.getElementById('btn-open-profile').addEventListener('click', openProfileModal);
  document.getElementById('btn-close-profile').addEventListener('click', () => els.modalProfile.classList.add('hidden'));

  document.getElementById('btn-open-badges').addEventListener('click', openBadgesModal);
  document.getElementById('btn-close-badges').addEventListener('click', () => els.modalBadges.classList.add('hidden'));

  document.getElementById('btn-teacher-panel').addEventListener('click', openTeacherModal);
  document.getElementById('btn-close-teacher').addEventListener('click', () => els.modalTeacher.classList.add('hidden'));

  document.getElementById('btn-sound-toggle').addEventListener('click', (e) => {
    const on = window.SoundManager.toggle();
    e.currentTarget.textContent = on ? '🔊' : '🔇';
    e.currentTarget.classList.toggle('muted', !on);
    showToast(on ? 'Ovoz va o‘qib berish yoqildi 🔊' : 'Ovoz o‘chirildi 🔇');
  });

  document.getElementById('btn-map-speak').addEventListener('click', () => {
    window.SoundManager.speak(
      'Salom! Vaqt, Masofa va Tezlik sarguzasht o‘yiniga xush kelibsan! Orollardan birini tanla va topshiriqlarni bajar!'
    );
  });

  els.btnNextQuestion.addEventListener('click', () => {
    window.SoundManager.playClick();
    if (typeof nextCallback === 'function') nextCallback();
  });

  document.querySelectorAll('[data-start]').forEach((btn) => {
    btn.addEventListener('click', () => startModule(btn.dataset.start));
  });

  // Close modals on backdrop click
  [els.modalProfile, els.modalBadges, els.modalTeacher].forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });

  /* -------------------- Init -------------------- */
  refreshMapUI();
  if (!window.GameState.get().profile.configured) {
    openProfileModal();
  }
})();
