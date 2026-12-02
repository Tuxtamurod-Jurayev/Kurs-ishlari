/**
 * app.js — «Raqamlar saltanati» bosh ilova kontrolleri.
 */
(function (RS) {
  'use strict';

  let state = RS.Storage.load();
  let levelsData = null;
  let lessonsData = null;

  async function init() {
    RS.Audio.setEnabled(state.settings.soundEnabled);
    RS.Animations.setEnabled(state.settings.animationsEnabled);

    levelsData = await RS.Levels.loadLevelsData();
    lessonsData = await RS.Levels.loadLessonsData();

    bindHeaderControls();
    updateHeaderUI();
    registerServiceWorker();

    RS.Router.init(renderRoute);
  }

  function bindHeaderControls() {
    document.querySelectorAll('[data-route]').forEach((btn) => {
      btn.addEventListener('click', () => {
        RS.Audio.playClick();
        RS.Router.navigate(btn.dataset.route);
      });
    });

    const brandBtn = document.getElementById('btn-brand-home');
    if (brandBtn) {
      brandBtn.addEventListener('click', () => {
        RS.Audio.playClick();
        RS.Router.navigate('home');
      });
    }

    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        state.settings.soundEnabled = !state.settings.soundEnabled;
        RS.Audio.setEnabled(state.settings.soundEnabled);
        RS.Storage.save(state);
        updateHeaderUI();
        if (state.settings.soundEnabled) RS.Audio.playClick();
      });
    }
  }

  function updateHeaderUI() {
    const scoreEl = document.getElementById('hdr-score');
    const starsEl = document.getElementById('hdr-stars');
    const nameEl = document.getElementById('hdr-player');
    const soundBtn = document.getElementById('btn-sound-toggle');

    if (scoreEl) scoreEl.textContent = RS.Validator.formatNumber(state.totalScore);
    if (starsEl) starsEl.textContent = RS.Storage.getTotalStars(state);
    if (nameEl) nameEl.textContent = `${state.studentName} (${state.grade})`;

    if (soundBtn) {
      const icon = soundBtn.querySelector('i');
      if (icon) {
        icon.className = state.settings.soundEnabled
          ? 'fa-solid fa-volume-high'
          : 'fa-solid fa-volume-xmark';
      }
      soundBtn.setAttribute('aria-label', state.settings.soundEnabled ? 'Ovozni o‘chirish' : 'Ovozni yoqish');
    }
  }

  function renderRoute(route) {
    const app = document.getElementById('app');
    if (!app) return;

    switch (route) {
      case 'home':
        renderHome(app);
        break;
      case 'levels':
        renderLevels(app);
        break;
      case 'learn':
        renderLearn(app);
        break;
      case 'results':
        renderResults(app);
        break;
      case 'settings':
        renderSettings(app);
        break;
      default:
        renderHome(app);
    }
  }

  /* ========================================================================
     BOSH SAHIFA
     ======================================================================== */
  function renderHome(app) {
    const currentLvl = levelsData.levels.find((l) => l.id === state.currentLevel) || levelsData.levels[0];

    app.innerHTML = `
      <section class="hero-card anim-pop">
        <div>
          <div class="hero-badge">
            <i class="fa-solid fa-calculator"></i> Matematik sarguzasht • ${state.grade}
          </div>
          <h1>Raqamlar saltanati</h1>
          <p>Matematika olamiga xush kelibsiz! Sonlarni o‘rganing, topshiriqlarni bajaring va yangi hududlarni oching.</p>
          <div class="hero-actions">
            <button type="button" class="btn btn-yellow btn-lg" id="home-start-btn">
              <i class="fa-solid fa-play"></i> O‘yinni boshlash
            </button>
            <button type="button" class="btn btn-outline btn-lg" id="home-learn-btn">
              <i class="fa-solid fa-book-open"></i> O‘rganish
            </button>
            <button type="button" class="btn btn-outline btn-lg" id="home-results-btn">
              <i class="fa-solid fa-chart-column"></i> Natijalar
            </button>
          </div>
        </div>
        <div class="hero-visual">
          <img src="assets/characters/hero.svg" alt="Raqamlar saltanati qahramoni" class="anim-float">
          <div class="hero-stage-chip">
            <i class="fa-solid fa-trophy"></i>
            <span>${currentLvl.id}-bosqich • ${RS.Validator.formatNumber(state.totalScore)} ball</span>
          </div>
        </div>
      </section>

      <div class="section-title">
        <h2><i class="fa-solid fa-map-location-dot" style="color:var(--primary)"></i> Saltanat hududlari</h2>
        <span class="badge badge-blue">4 ta hudud • 7 ta daraja</span>
      </div>

      <section class="grid-4">
        ${levelsData.regions.map((r) => `
          <button type="button" class="region-card region-${r.id}" data-region="${r.id}">
            <div class="region-icon"><i class="${r.icon}"></i></div>
            <h3>${r.id}-hudud. ${r.title}</h3>
            <span class="badge badge-purple">${r.subtitle}</span>
            <p style="font-size:0.92rem; color:var(--text-muted); margin:0;">${r.description}</p>
          </button>
        `).join('')}
      </section>
    `;

    document.getElementById('home-start-btn').addEventListener('click', () => {
      RS.Audio.playClick();
      RS.Router.navigate('levels');
    });
    document.getElementById('home-learn-btn').addEventListener('click', () => {
      RS.Audio.playClick();
      RS.Router.navigate('learn');
    });
    document.getElementById('home-results-btn').addEventListener('click', () => {
      RS.Audio.playClick();
      RS.Router.navigate('results');
    });

    app.querySelectorAll('.region-card').forEach((card) => {
      card.addEventListener('click', () => {
        RS.Audio.playClick();
        RS.Router.navigate('levels');
      });
    });
  }

  /* ========================================================================
     DARAJALAR XARITASI (7 ta daraja)
     ======================================================================== */
  function renderLevels(app) {
    app.innerHTML = `
      <div class="section-title anim-pop">
        <h2><i class="fa-solid fa-play" style="color:var(--primary)"></i> Darajalar xaritasi</h2>
        <span class="badge badge-green">Keyingi daraja uchun kamida 70% natija kerak</span>
      </div>

      <div class="levels-grid">
        ${levelsData.levels.map((lvl) => {
          const unlocked = state.unlockedLevels.includes(lvl.id);
          const stars = state.levelStars[lvl.id] || 0;
          const bestPct = state.levelBestPercent[lvl.id] || 0;
          const region = levelsData.regions.find((r) => r.id === lvl.regionId);

          return `
            <div class="level-card ${unlocked ? (stars > 0 ? 'completed' : 'unlocked') : 'locked'} anim-pop">
              <div class="level-header">
                <span class="level-num">
                  <i class="${region ? region.icon : 'fa-solid fa-star'}"></i> ${lvl.id}-daraja
                </span>
                <div class="level-stars" aria-label="${stars} yulduz">
                  ${[1, 2, 3].map((s) => `<i class="fa-solid fa-star ${s <= stars ? 'earned' : 'empty'}"></i>`).join('')}
                </div>
              </div>
              <h3>${lvl.title}</h3>
              <p style="font-size:0.92rem; color:var(--text-muted); margin:0;">${lvl.description}</p>
              <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:800; color:var(--text-muted);">
                <span>${lvl.questionCount} ta topshiriq</span>
                <span>Eng yaxshi: ${bestPct}%</span>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width:${bestPct}%"></div>
              </div>
              ${unlocked ? `
                <button type="button" class="btn btn-primary" data-play-level="${lvl.id}">
                  <i class="fa-solid fa-play"></i> ${bestPct > 0 && bestPct < 70 ? 'Qayta mashq qilish' : 'Boshlash'}
                </button>
              ` : `
                <button type="button" class="btn btn-outline" disabled>
                  <i class="fa-solid fa-lock"></i> Qulflangan
                </button>
              `}
            </div>
          `;
        }).join('')}
      </div>
    `;

    app.querySelectorAll('[data-play-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        RS.Audio.playClick();
        const id = Number(btn.dataset.playLevel);
        const lvl = levelsData.levels.find((l) => l.id === id);
        if (lvl) launchLevel(lvl);
      });
    });
  }

  function launchLevel(lvl) {
    state.currentLevel = lvl.id;
    RS.Storage.save(state);
    RS.Game.startLevel(
      lvl,
      () => renderLevels(document.getElementById('app')),
      handleLevelComplete
    );
  }

  function handleLevelComplete(lvl, summary) {
    state.totalScore += summary.totalEarned;
    state.totalCorrect += summary.solvedCorrect;
    state.totalWrong += summary.wrongCount;

    const prevStars = state.levelStars[lvl.id] || 0;
    if (summary.stars > prevStars) state.levelStars[lvl.id] = summary.stars;

    const prevBest = state.levelBestPercent[lvl.id] || 0;
    if (summary.percent > prevBest) state.levelBestPercent[lvl.id] = summary.percent;

    if (summary.passed && lvl.id < 7 && !state.unlockedLevels.includes(lvl.id + 1)) {
      state.unlockedLevels.push(lvl.id + 1);
    }

    state.lastResult = {
      levelId: lvl.id,
      levelTitle: lvl.title,
      percent: summary.percent,
      stars: summary.stars,
      earned: summary.totalEarned,
      date: new Date().toLocaleDateString('uz-UZ')
    };

    RS.Storage.save(state);
    updateHeaderUI();
    showCompletionModal(lvl, summary);
  }

  function showCompletionModal(lvl, summary) {
    const modalRoot = document.getElementById('modal-root');
    if (!modalRoot) return;

    const nextLvl = levelsData.levels.find((l) => l.id === lvl.id + 1);

    modalRoot.innerHTML = `
      <div class="modal-backdrop">
        <div class="modal-card anim-pop" style="text-align:center;">
          <div style="font-size:2.4rem; margin-bottom:0.5rem;">
            ${[1, 2, 3].map((s) => `
              <i class="fa-solid fa-star anim-star" style="color:${s <= summary.stars ? 'var(--yellow)' : '#CBD5E1'}; animation-delay:${s * 0.1}s;"></i>
            `).join('')}
          </div>
          <h2>${summary.passed ? 'Bosqich muvaffaqiyatli yakunlandi!' : 'Qayta mashq qilish kerak'}</h2>
          <p style="color:var(--text-muted); font-weight:700;">
            ${lvl.id}-daraja: ${lvl.title} — <strong>${summary.percent}%</strong> (${summary.solvedCorrect}/${summary.totalQuestions})
          </p>

          <div class="card" style="background:var(--bg); margin:1rem 0; text-align:left; display:flex; flex-direction:column; gap:0.4rem;">
            <div><i class="fa-solid fa-circle-check" style="color:var(--green)"></i> 1-urinishda to‘g‘ri: <strong>${summary.firstTryCorrect}</strong></div>
            <div><i class="fa-solid fa-rotate-right" style="color:var(--primary)"></i> 2-urinishda to‘g‘ri: <strong>${summary.secondTryCorrect}</strong></div>
            <div><i class="fa-solid fa-trophy" style="color:var(--yellow-dark)"></i> Jami olingan ball: <strong>+${summary.totalEarned}</strong></div>
            ${summary.completionBonus ? `<div class="badge badge-green">Bosqichni yakunlash bonusi: +${summary.completionBonus}</div>` : ''}
            ${summary.errorFreeBonus ? `<div class="badge badge-purple">Xatosiz yakunlash bonusi: +${summary.errorFreeBonus}</div>` : ''}
          </div>

          <div class="options-row">
            <button type="button" class="btn btn-outline" id="modal-back-map">
              <i class="fa-solid fa-arrow-left"></i> Xaritaga
            </button>
            <button type="button" class="btn btn-yellow" id="modal-retry">
              <i class="fa-solid fa-rotate-right"></i> Qayta urinish
            </button>
            ${summary.passed && nextLvl ? `
              <button type="button" class="btn btn-green" id="modal-next-lvl">
                Keyingi daraja <i class="fa-solid fa-play"></i>
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    const closeModal = () => { modalRoot.innerHTML = ''; };

    document.getElementById('modal-back-map').addEventListener('click', () => {
      RS.Audio.playClick();
      closeModal();
      renderLevels(document.getElementById('app'));
    });

    document.getElementById('modal-retry').addEventListener('click', () => {
      RS.Audio.playClick();
      closeModal();
      launchLevel(lvl);
    });

    const nextBtn = document.getElementById('modal-next-lvl');
    if (nextBtn && nextLvl) {
      nextBtn.addEventListener('click', () => {
        RS.Audio.playClick();
        closeModal();
        launchLevel(nextLvl);
      });
    }
  }

  /* ========================================================================
     O‘RGANISH BO‘LIMI (Nazariy asoslar va metodika)
     ======================================================================== */
  function renderLearn(app) {
    app.innerHTML = `
      <div class="section-title anim-pop">
        <h2><i class="fa-solid fa-book-open" style="color:var(--purple)"></i> O‘rganish bo‘limi</h2>
        <span class="badge badge-purple">O‘rganish → Mashq qilish → Sinov</span>
      </div>

      <div class="grid-2">
        ${lessonsData.map((lesson) => `
          <article class="card anim-pop" style="display:flex; flex-direction:column; gap:0.75rem;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
              <span class="badge badge-blue">${lesson.regionId}-hudud mavzusi</span>
            </div>
            <h3>${lesson.title}</h3>
            <p style="color:var(--text-muted); margin:0;">${lesson.summary}</p>
            <ul style="margin:0; padding-left:1.25rem; display:flex; flex-direction:column; gap:0.4rem;">
              ${lesson.steps.map((s) => `<li>${s}</li>`).join('')}
            </ul>
            <div class="feedback-banner hint" style="margin-top:auto;">
              <i class="fa-solid fa-lightbulb"></i>
              <div>
                <strong>Namuna: ${lesson.example.expression}</strong><br>
                <span>${lesson.example.note}</span>
              </div>
            </div>
          </article>
        `).join('')}
      </div>
    `;
  }

  /* ========================================================================
     NATIJALAR VA STATISTIKA
     ======================================================================== */
  function renderResults(app) {
    const totalAttempts = state.totalCorrect + state.totalWrong;
    const accuracy = totalAttempts > 0 ? Math.round((state.totalCorrect / totalAttempts) * 100) : 0;

    app.innerHTML = `
      <div class="section-title anim-pop">
        <h2><i class="fa-solid fa-chart-column" style="color:var(--primary)"></i> Natijalar va statistika</h2>
        <span class="badge badge-blue">${state.studentName} • ${state.grade}</span>
      </div>

      <div class="grid-4" style="margin-bottom:1.25rem;">
        <div class="card">
          <span class="badge badge-blue"><i class="fa-solid fa-trophy"></i> Umumiy ball</span>
          <div class="math-number" style="margin-top:0.5rem;">${RS.Validator.formatNumber(state.totalScore)}</div>
        </div>
        <div class="card">
          <span class="badge badge-yellow"><i class="fa-solid fa-star"></i> Yulduzchalar</span>
          <div class="math-number" style="margin-top:0.5rem; color:var(--yellow-dark);">${RS.Storage.getTotalStars(state)} / 21</div>
        </div>
        <div class="card">
          <span class="badge badge-green"><i class="fa-solid fa-circle-check"></i> To‘g‘ri javoblar</span>
          <div class="math-number" style="margin-top:0.5rem; color:var(--green-dark);">${state.totalCorrect}</div>
        </div>
        <div class="card">
          <span class="badge badge-purple"><i class="fa-solid fa-calculator"></i> Aniqlik</span>
          <div class="math-number" style="margin-top:0.5rem; color:var(--purple);">${accuracy}%</div>
        </div>
      </div>

      ${state.lastResult ? `
        <div class="card anim-pop" style="margin-bottom:1.25rem;">
          <h3><i class="fa-solid fa-trophy" style="color:var(--yellow)"></i> Oxirgi o‘yin natijasi</h3>
          <p style="margin:0;">
            <strong>${state.lastResult.levelId}-daraja (${state.lastResult.levelTitle})</strong>:
            ${state.lastResult.percent}% natija, ${state.lastResult.stars} yulduz, +${state.lastResult.earned} ball (${state.lastResult.date}).
          </p>
        </div>
      ` : ''}

      <div class="card">
        <h3>Darajalar bo‘yicha natijalar</h3>
        <div style="display:flex; flex-direction:column; gap:0.75rem; margin-top:0.75rem;">
          ${levelsData.levels.map((l) => {
            const pct = state.levelBestPercent[l.id] || 0;
            const stars = state.levelStars[l.id] || 0;
            return `
              <div>
                <div style="display:flex; justify-content:space-between; font-weight:800; margin-bottom:0.25rem;">
                  <span>${l.id}-daraja: ${l.title}</span>
                  <span>${pct}% • ${stars} yulduz</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ========================================================================
     SOZLAMALAR
     ======================================================================== */
  function renderSettings(app) {
    app.innerHTML = `
      <div class="section-title anim-pop">
        <h2><i class="fa-solid fa-gear" style="color:var(--primary)"></i> Sozlamalar</h2>
      </div>

      <div class="card anim-pop" style="max-width:600px; display:flex; flex-direction:column; gap:1rem;">
        <div>
          <label for="inp-name" style="font-weight:800; display:block; margin-bottom:0.35rem;">O‘quvchi ismi</label>
          <input type="text" id="inp-name" class="input-field" value="${state.studentName}" maxlength="32">
        </div>

        <div>
          <label for="inp-grade" style="font-weight:800; display:block; margin-bottom:0.35rem;">Sinf</label>
          <select id="inp-grade" class="input-field">
            <option value="2-sinf" ${state.grade === '2-sinf' ? 'selected' : ''}>2-sinf</option>
            <option value="3-sinf" ${state.grade === '3-sinf' ? 'selected' : ''}>3-sinf</option>
            <option value="4-sinf" ${state.grade === '4-sinf' ? 'selected' : ''}>4-sinf</option>
          </select>
        </div>

        <label style="display:flex; align-items:center; gap:0.75rem; font-weight:800; cursor:pointer;">
          <input type="checkbox" id="chk-sound" ${state.settings.soundEnabled ? 'checked' : ''} style="width:22px; height:22px;">
          <span>Ovoz effektlari yoqilgan</span>
        </label>

        <label style="display:flex; align-items:center; gap:0.75rem; font-weight:800; cursor:pointer;">
          <input type="checkbox" id="chk-anim" ${state.settings.animationsEnabled ? 'checked' : ''} style="width:22px; height:22px;">
          <span>Animatsiyalar yoqilgan</span>
        </label>

        <div class="options-row" style="justify-content:flex-start; margin-top:0.5rem;">
          <button type="button" class="btn btn-primary" id="btn-save-settings">
            <i class="fa-solid fa-circle-check"></i> Saqlash
          </button>
          <button type="button" class="btn btn-red" id="btn-reset-progress">
            <i class="fa-solid fa-rotate-right"></i> Natijalarni tozalash
          </button>
        </div>
      </div>
    `;

    document.getElementById('btn-save-settings').addEventListener('click', () => {
      const nameVal = document.getElementById('inp-name').value.trim();
      state.studentName = nameVal || 'Yosh Matematik';
      state.grade = document.getElementById('inp-grade').value;
      state.settings.soundEnabled = document.getElementById('chk-sound').checked;
      state.settings.animationsEnabled = document.getElementById('chk-anim').checked;

      RS.Audio.setEnabled(state.settings.soundEnabled);
      RS.Animations.setEnabled(state.settings.animationsEnabled);
      RS.Storage.save(state);
      updateHeaderUI();
      RS.Audio.playClick();
      RS.Animations.showToast('Sozlamalar saqlandi!', 'success', 'fa-solid fa-circle-check');
    });

    document.getElementById('btn-reset-progress').addEventListener('click', () => {
      if (window.confirm('Barcha ballar va ochilgan darajalarni tozalashni xohlaysizmi?')) {
        state = RS.Storage.reset();
        updateHeaderUI();
        RS.Animations.showToast('Barcha natijalar tozalandi.', 'info', 'fa-solid fa-rotate-right');
        renderSettings(app);
      }
    });
  }

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})(window.RS = window.RS || {});
