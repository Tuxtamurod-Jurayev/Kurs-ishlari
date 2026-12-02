window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Router = {
  currentRoute: 'menu',
  selectedWorldId: 'numbers-town',
  activeMiniGameId: null,

  navigate(route, params = {}) {
    this.currentRoute = route;
    if (params.worldId) this.selectedWorldId = params.worldId;
    if (params.miniGameId) this.activeMiniGameId = params.miniGameId;

    window.AlgebraWorld.Storage.set('lastRoute', route);
    window.AlgebraWorld.Timer.stop();

    const appEl = document.getElementById('app');
    if (!appEl) return;

    switch (route) {
      case 'menu':
        this.renderMenu(appEl);
        break;
      case 'map':
        this.renderMap(appEl);
        break;
      case 'gameplay':
        window.AlgebraWorld.GameEngine.render(appEl);
        break;
      case 'mini-games':
        this.renderMiniGames(appEl);
        break;
      case 'practice':
        this.renderPractice(appEl);
        break;
      case 'statistics':
        this.renderStatistics(appEl);
        break;
      case 'profile':
        this.renderProfile(appEl);
        break;
      case 'teacher':
        window.AlgebraWorld.Teacher.Dashboard.render(appEl);
        break;
      case 'settings':
        this.renderSettings(appEl);
        break;
      default:
        this.renderMenu(appEl);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  },

  renderMenu(container) {
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    const Audio = window.AlgebraWorld.Audio;
    const profile = State.getActiveProfile();

    const floatingSymbols = [
      { ch: '+', top: '12%', left: '8%', size: '3.2rem', color: '#4361EE', delay: '0s' },
      { ch: '−', top: '22%', left: '86%', size: '3.4rem', color: '#EF476F', delay: '0.8s' },
      { ch: '×', top: '65%', left: '10%', size: '3rem', color: '#FF9F1C', delay: '1.4s' },
      { ch: '÷', top: '72%', left: '88%', size: '3.2rem', color: '#7B2CBF', delay: '0.4s' },
      { ch: '=', top: '42%', left: '5%', size: '2.8rem', color: '#2ECC71', delay: '1.9s' },
      { ch: 'x', top: '14%', left: '68%', size: '3.1rem', color: '#7B2CBF', delay: '1.1s' },
      { ch: 'y', top: '54%', left: '91%', size: '2.9rem', color: '#4361EE', delay: '2.2s' }
    ];

    container.innerHTML = `
      <div class="menu-screen">
        <div class="menu-floating-symbols" aria-hidden="true">
          ${floatingSymbols
            .map(
              (s) =>
                `<span class="float-symbol" style="top:${s.top};left:${s.left};font-size:${s.size};color:${s.color};animation-delay:${s.delay};">${s.ch}</span>`
            )
            .join('')}
        </div>

        <header class="menu-header">
          <div class="menu-brand-mini">
            <img src="./assets/icons/icon-192.svg" alt="" width="38" height="38" style="border-radius:10px;">
            <span>Algebra World</span>
          </div>
          <div class="top-bar-group">
            <button class="stat-pill" id="m-profile-pill" aria-label="O‘quvchi profili">
              <span>${H.escapeHTML(profile.avatar)}</span>
              <span>${H.escapeHTML(profile.name)} (${profile.grade}-sinf)</span>
            </button>
            <span class="stat-pill" title="Yulduzlar"><i class="fa-solid fa-star"></i> ${profile.stars}</span>
            <span class="stat-pill" title="Bilim kristallari"><i class="fa-solid fa-gem"></i> ${profile.crystals}</span>
            <button class="btn btn-ghost btn-icon" id="m-music-btn" aria-label="Musiqani yoqish yoki o‘chirish" title="Musiqa">
              <i class="fa-solid ${State.settings.musicEnabled ? 'fa-music' : 'fa-volume-xmark'}"></i>
            </button>
            <button class="btn btn-ghost btn-icon" id="m-settings-btn" aria-label="Sozlamalar" title="Sozlamalar">
              <i class="fa-solid fa-gear"></i>
            </button>
          </div>
        </header>

        <main class="menu-hero-center">
          <div class="game-logo-badge anim-pop">
            <i class="fa-solid fa-wand-magic-sparkles" style="color:var(--color-purple);font-size:1.4rem;"></i>
            <span style="font-family:var(--font-display);font-weight:900;color:var(--color-primary);">1–4-SINF INTERAKTIV PLATFORMASI</span>
          </div>

          <h1 class="game-title">ALGEBRAIK MATERIALLAR OLAMI</h1>
          <p class="game-subtitle">
            Sonli va harfli ifodalar, tengliklar, noma’lum sonlar va tenglamalarni qiziqarli 2D sarguzasht orqali o‘rganing!
          </p>

          <div class="menu-mascot-wrap">
            <svg class="mascot-avatar" viewBox="0 0 120 120" aria-label="Qahramon Bilimdon">
              <circle cx="60" cy="64" r="44" fill="#4361EE"/>
              <circle cx="60" cy="58" r="36" fill="#FFFFFF"/>
              <circle cx="46" cy="54" r="6" fill="#20243A"/>
              <circle cx="74" cy="54" r="6" fill="#20243A"/>
              <circle cx="48" cy="52" r="2" fill="#FFFFFF"/>
              <circle cx="76" cy="52" r="2" fill="#FFFFFF"/>
              <path d="M46 70 Q60 82 74 70" stroke="#EF476F" stroke-width="4" fill="none" stroke-linecap="round"/>
              <polygon points="60,6 74,26 46,26" fill="#FFD166" stroke="#FF9F1C" stroke-width="3"/>
            </svg>
            <div class="mascot-speech">
              Salom, <strong>${H.escapeHTML(profile.name)}</strong>! Bugun qaysi matematik hududni zabt etamiz?
            </div>
          </div>

          <div class="menu-actions-grid">
            <button class="btn btn-primary menu-action-btn" id="m-start-btn"><i class="fa-solid fa-play"></i> O‘yinni boshlash</button>
            <button class="btn btn-success menu-action-btn" id="m-continue-btn"><i class="fa-solid fa-forward"></i> Davom ettirish</button>
            <button class="btn btn-purple menu-action-btn" id="m-map-btn"><i class="fa-solid fa-map-location-dot"></i> Mavzular xaritasi</button>
            <button class="btn btn-orange menu-action-btn" id="m-practice-btn"><i class="fa-solid fa-dumbbell"></i> Mashq qilish</button>
            <button class="btn btn-warning menu-action-btn" id="m-stats-btn"><i class="fa-solid fa-chart-pie"></i> Natijalar</button>
            <button class="btn btn-soft menu-action-btn" id="m-minigames-btn"><i class="fa-solid fa-gamepad"></i> 8 ta Mini-o‘yin</button>
          </div>
        </main>

        <footer class="menu-footer">
          <button class="btn btn-ghost btn-sm" id="m-teacher-btn"><i class="fa-solid fa-chalkboard-user"></i> O‘qituvchi bo‘limi</button>
          <button class="btn btn-ghost btn-sm" id="m-about-btn"><i class="fa-solid fa-circle-info"></i> O‘yin haqida</button>
          <button class="btn btn-ghost btn-sm" id="m-help-btn"><i class="fa-solid fa-circle-question"></i> Yordam</button>
        </footer>
      </div>
    `;

    container.querySelector('#m-profile-pill').addEventListener('click', () => this.navigate('profile'));
    container.querySelector('#m-settings-btn').addEventListener('click', () => this.navigate('settings'));
    container.querySelector('#m-music-btn').addEventListener('click', () => {
      State.saveSettings({ musicEnabled: !State.settings.musicEnabled });
      Audio.syncMusic();
      this.renderMenu(container);
    });
    container.querySelector('#m-start-btn').addEventListener('click', () => {
      Audio.click();
      this.navigate('map');
    });
    container.querySelector('#m-continue-btn').addEventListener('click', () => {
      Audio.click();
      const unlocked = profile.unlockedWorlds || ['numbers-town'];
      const latest = unlocked[unlocked.length - 1] || 'numbers-town';
      window.AlgebraWorld.GameEngine.startWorldSession(latest);
    });
    container.querySelector('#m-map-btn').addEventListener('click', () => this.navigate('map'));
    container.querySelector('#m-practice-btn').addEventListener('click', () => this.navigate('practice'));
    container.querySelector('#m-stats-btn').addEventListener('click', () => this.navigate('statistics'));
    container.querySelector('#m-minigames-btn').addEventListener('click', () => {
      this.activeMiniGameId = null;
      this.navigate('mini-games');
    });
    container.querySelector('#m-teacher-btn').addEventListener('click', () => this.navigate('teacher'));
    container.querySelector('#m-about-btn').addEventListener('click', () => {
      this.showModal(
        'O‘yin haqida',
        `<p><strong>«Algebraik materiallar olami»</strong> — 1–4-sinf o‘quvchilariga sonli va harfli ifodalar, tenglik, tengsizlik, noma’lum son va tenglamalarni o‘rgatuvchi interaktiv ta’limiy platforma.</p>
         <p style="margin-top:10px;color:var(--color-text-muted);">Sof HTML5, CSS3, Vanilla JavaScript, IndexedDB va Service Worker asosida offline ishlashga moslab yaratilgan.</p>`
      );
    });
    container.querySelector('#m-help-btn').addEventListener('click', () => {
      this.showModal(
        'Yordam',
        `<ul class="world-detail-list">
          <li><i class="fa-solid fa-check"></i> Avval o‘z sinfingizni (1–4-sinf) Profil bo‘limidan tanlang.</li>
          <li><i class="fa-solid fa-check"></i> Xaritadan ochiq hududni tanlab, kamida 5 ta topshiriqni bajaring — keyingi hudud ochiladi!</li>
          <li><i class="fa-solid fa-check"></i> 8 ta maxsus mini-o‘yin orqali bilimingizni mustahkamlang.</li>
          <li><i class="fa-solid fa-check"></i> O‘qituvchi bo‘limida sinf va proyektor rejimidan foydalanishingiz mumkin.</li>
        </ul>`
      );
    });
  },

  renderMap(container) {
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    const Progress = window.AlgebraWorld.Progress;
    const profile = State.getActiveProfile();
    const overallPct = Progress.getOverallPercentage(profile);
    const selectedWorld = State.worlds.find((w) => w.id === this.selectedWorldId) || State.worlds[0];
    const isSelectedUnlocked = Progress.isWorldUnlocked(profile, selectedWorld.id);

    container.innerHTML = `
      <div class="top-bar">
        <div class="top-bar-group">
          <button class="btn btn-soft btn-sm" id="map-menu-btn"><i class="fa-solid fa-house"></i> Bosh menyu</button>
          <span class="stat-pill">${H.escapeHTML(profile.avatar)} ${H.escapeHTML(profile.name)} • ${profile.level}-daraja</span>
        </div>
        <div class="top-bar-group">
          <span class="stat-pill"><i class="fa-solid fa-star"></i> ${profile.stars}</span>
          <span class="stat-pill"><i class="fa-solid fa-gem"></i> ${profile.crystals}</span>
          <span class="stat-pill"><i class="fa-solid fa-chart-line"></i> ${overallPct}%</span>
        </div>
      </div>

      <div class="page-container">
        <div class="map-layout">
          <div class="world-map-board anim-card-enter">
            <h2 style="font-family:var(--font-display);font-weight:900;margin-bottom:14px;color:#14532D;">
              <i class="fa-solid fa-map"></i> Algebraik materiallar xaritasi
            </h2>
            <div class="world-nodes-grid">
              ${State.worlds
                .map((w) => {
                  const unlocked = Progress.isWorldUnlocked(profile, w.id);
                  const wp = profile.worldProgress[w.id] || { completedTasks: 0, stars: 0 };
                  const starsHtml = [1, 2, 3]
                    .map((n) => `<i class="fa-solid fa-star ${n <= (wp.stars || 0) ? 'earned' : ''}"></i>`)
                    .join('');
                  return `
                    <div class="world-node ${unlocked ? '' : 'locked'} ${w.id === selectedWorld.id ? 'selected' : ''}"
                         style="--world-color:${w.color};" data-wid="${w.id}">
                      <span class="world-node-badge">${w.order}</span>
                      <div class="world-node-stars">${starsHtml}</div>
                      <div class="world-node-icon">
                        <i class="${unlocked ? w.icon : 'fa-solid fa-lock'}"></i>
                      </div>
                      <div class="world-node-title">${H.escapeHTML(w.name)}</div>
                      <div class="world-node-meta">${wp.completedTasks} / ${w.requiredToUnlockNext} topshiriq</div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          </div>

          <aside class="card world-detail-panel anim-pop">
            <div class="world-detail-header">
              <div class="world-node-icon" style="background:${selectedWorld.color};margin:0;width:54px;height:54px;font-size:1.5rem;">
                <i class="${selectedWorld.icon}"></i>
              </div>
              <div>
                <h2 style="font-family:var(--font-heading);font-size:1.25rem;font-weight:800;">${H.escapeHTML(selectedWorld.name)}</h2>
                <span class="badge-tag">${H.escapeHTML(selectedWorld.difficulty)}</span>
              </div>
            </div>
            <p style="color:var(--color-text-muted);font-size:0.95rem;">${H.escapeHTML(selectedWorld.description)}</p>
            <ul class="world-detail-list">
              ${selectedWorld.objectives.map((o) => `<li><i class="fa-solid fa-circle-check"></i> <span>${H.escapeHTML(o)}</span></li>`).join('')}
            </ul>
            ${
              isSelectedUnlocked
                ? `<button class="btn btn-primary btn-lg" style="width:100%;" id="map-play-world">
                    <i class="fa-solid fa-play"></i> Hududga kirish
                   </button>`
                : `<div class="feedback-banner warning">
                    <i class="fa-solid fa-lock"></i>
                    <span>Bu hududni ochish uchun avvalgi hududda kamida 5 ta topshiriqni bajaring.</span>
                   </div>`
            }
          </aside>
        </div>
      </div>

      <nav class="bottom-nav">
        <button class="btn btn-soft btn-sm" id="nav-mini"><i class="fa-solid fa-gamepad"></i> 8 ta Mini-o‘yin</button>
        <button class="btn btn-soft btn-sm" id="nav-stats"><i class="fa-solid fa-chart-pie"></i> Natijalar</button>
        <button class="btn btn-soft btn-sm" id="nav-prof"><i class="fa-solid fa-user"></i> Profil</button>
      </nav>
    `;

    container.querySelector('#map-menu-btn').addEventListener('click', () => this.navigate('menu'));
    container.querySelector('#nav-mini').addEventListener('click', () => {
      this.activeMiniGameId = null;
      this.navigate('mini-games');
    });
    container.querySelector('#nav-stats').addEventListener('click', () => this.navigate('statistics'));
    container.querySelector('#nav-prof').addEventListener('click', () => this.navigate('profile'));

    container.querySelectorAll('.world-node').forEach((node) => {
      node.addEventListener('click', () => {
        this.selectedWorldId = node.dataset.wid;
        this.renderMap(container);
      });
    });

    const playBtn = container.querySelector('#map-play-world');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        window.AlgebraWorld.GameEngine.startWorldSession(selectedWorld.id);
      });
    }
  },

  renderMiniGames(container) {
    const Games = window.AlgebraWorld.Games;
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    const allGames = [
      Games.BalanceScale,
      Games.MysteryBox,
      Games.MathMaze,
      Games.Domino,
      Games.FindError,
      Games.MathRace,
      Games.ExpressionBuilder,
      Games.EquationDetective
    ];

    container.innerHTML = `
      <div class="top-bar">
        <div class="top-bar-group">
          <button class="btn btn-soft btn-sm" id="mg-back-btn"><i class="fa-solid fa-arrow-left"></i> ${this.activeMiniGameId ? 'Mini-o‘yinlar' : 'Xarita'}</button>
          <h1 style="font-family:var(--font-heading);font-size:1.2rem;font-weight:800;">Maxsus didaktik mini-o‘yinlar (8 ta)</h1>
        </div>
      </div>
      <div class="page-container" id="mg-stage"></div>
    `;

    container.querySelector('#mg-back-btn').addEventListener('click', () => {
      if (this.activeMiniGameId) {
        this.activeMiniGameId = null;
        this.renderMiniGames(container);
      } else {
        this.navigate('map');
      }
    });

    const stage = container.querySelector('#mg-stage');
    if (this.activeMiniGameId) {
      const game = allGames.find((g) => g.id === this.activeMiniGameId);
      if (game) {
        game.render(stage, async (res) => {
          const prof = State.getActiveProfile();
          if (prof) {
            if (!prof.miniGamesWon.includes(game.id)) prof.miniGamesWon.push(game.id);
            prof.xp += res.score;
            prof.crystals += 10;
            prof.level = Math.floor(prof.xp / 100) + 1;
            await State.saveActiveProfile();
            await window.AlgebraWorld.Achievements.checkAndUnlock();
          }
          window.AlgebraWorld.Audio.levelUp();
          stage.innerHTML = `
            <div class="card anim-pop" style="max-width:500px;margin:0 auto;text-align:center;">
              <i class="fa-solid fa-trophy" style="font-size:3rem;color:var(--color-orange);margin-bottom:12px;"></i>
              <h2 class="section-title">${H.escapeHTML(game.title)} yakunlandi!</h2>
              <p class="section-subtitle">${H.escapeHTML(res.message)}</p>
              <div class="stat-pill" style="margin-bottom:18px;"><i class="fa-solid fa-star"></i> +${res.score} ball & +10 kristal</div>
              <div style="display:flex;gap:12px;justify-content:center;">
                <button class="btn btn-soft" id="mg-replay">Qayta o‘ynash</button>
                <button class="btn btn-primary" id="mg-list">Barcha o‘yinlar</button>
              </div>
            </div>
          `;
          stage.querySelector('#mg-replay').addEventListener('click', () => this.renderMiniGames(container));
          stage.querySelector('#mg-list').addEventListener('click', () => {
            this.activeMiniGameId = null;
            this.renderMiniGames(container);
          });
        });
        return;
      }
    }

    stage.innerHTML = `
      <div class="mini-games-grid">
        ${allGames
          .map(
            (g) => `
          <div class="mini-game-card anim-card-enter">
            <div>
              <div class="mini-game-icon" style="background:${g.color};margin-bottom:12px;"><i class="${g.icon}"></i></div>
              <h2 style="font-family:var(--font-heading);font-size:1.15rem;font-weight:800;margin-bottom:6px;">${H.escapeHTML(g.title)}</h2>
              <p style="font-size:0.92rem;color:var(--color-text-muted);">${H.escapeHTML(g.description)}</p>
            </div>
            <button class="btn btn-primary btn-sm mg-play-btn" data-gid="${g.id}"><i class="fa-solid fa-play"></i> O‘ynash</button>
          </div>`
          )
          .join('')}
      </div>
    `;

    stage.querySelectorAll('.mg-play-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeMiniGameId = btn.dataset.gid;
        this.renderMiniGames(container);
      });
    });
  },

  renderPractice(container) {
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    const profile = State.getActiveProfile();

    container.innerHTML = `
      <div class="top-bar">
        <button class="btn btn-soft btn-sm" id="pr-back"><i class="fa-solid fa-arrow-left"></i> Bosh menyu</button>
        <h1 style="font-family:var(--font-heading);font-size:1.2rem;font-weight:800;">Erkin mashq qilish</h1>
      </div>
      <div class="page-container">
        <div class="card" style="margin-bottom:20px;">
          <h2 class="section-title">Sinf darajasini tanlang (hozir: ${profile.grade}-sinf)</h2>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            ${[1, 2, 3, 4]
              .map(
                (g) => `
              <button class="btn ${profile.grade === g ? 'btn-primary' : 'btn-soft'} pr-grade-btn" data-g="${g}">${g}-sinf</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="mini-games-grid">
          ${State.worlds
            .map(
              (w) => `
            <div class="mini-game-card">
              <div>
                <div class="mini-game-icon" style="background:${w.color};margin-bottom:10px;"><i class="${w.icon}"></i></div>
                <h3 style="font-family:var(--font-heading);font-weight:800;">${H.escapeHTML(w.name)}</h3>
                <p style="font-size:0.9rem;color:var(--color-text-muted);">${H.escapeHTML(w.subtitle)}</p>
              </div>
              <button class="btn btn-success btn-sm pr-start-btn" data-wid="${w.id}"><i class="fa-solid fa-dumbbell"></i> Mashqni boshlash</button>
            </div>`
            )
            .join('')}
        </div>
      </div>
    `;

    container.querySelector('#pr-back').addEventListener('click', () => this.navigate('menu'));
    container.querySelectorAll('.pr-grade-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        profile.grade = Number(btn.dataset.g);
        await State.saveActiveProfile();
        this.renderPractice(container);
      });
    });
    container.querySelectorAll('.pr-start-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AlgebraWorld.GameEngine.startWorldSession(btn.dataset.wid, true);
      });
    });
  },

  renderStatistics(container) {
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    const Reports = window.AlgebraWorld.Teacher.Reports;
    const profile = State.getActiveProfile();
    const results = State.getProfileResults();
    const total = results.length;
    const correct = results.filter((r) => r.isCorrect).length;
    const wrong = total - correct;
    const avg = total > 0 ? Math.round((correct / total) * 100) : 0;

    const topicStats = Reports.computeTopicStats(results, State.worlds);
    const weakTopics = Reports.getWeakTopics(topicStats);
    const xpInLevel = profile.xp % 100;

    container.innerHTML = `
      <div class="top-bar">
        <button class="btn btn-soft btn-sm" id="st-back"><i class="fa-solid fa-arrow-left"></i> Bosh menyu</button>
        <h1 style="font-family:var(--font-heading);font-size:1.2rem;font-weight:800;">Natijalar va statistika</h1>
      </div>

      <div class="page-container">
        <div class="stats-hero">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <h2 style="font-family:var(--font-display);font-size:1.6rem;font-weight:900;">${H.escapeHTML(profile.avatar)} ${H.escapeHTML(profile.name)} — ${profile.level}-daraja</h2>
              <p style="opacity:0.9;">Keyingi darajagacha: ${100 - xpInLevel} XP</p>
            </div>
            <span class="stat-pill" style="color:var(--color-text);"><i class="fa-solid fa-trophy"></i> Eng yaxshi natija: ${profile.bestScore} ball</span>
          </div>
          <div class="progress-track" style="margin-top:12px;background:rgba(255,255,255,0.25);border:none;">
            <div class="progress-fill" style="width:${xpInLevel}%"></div>
          </div>
          <div class="stats-kpi-grid">
            <div class="kpi-box"><div class="kpi-value">${profile.xp}</div><div class="kpi-label">Umumiy ball</div></div>
            <div class="kpi-box"><div class="kpi-value">${total}</div><div class="kpi-label">Bajarilgan topshiriqlar</div></div>
            <div class="kpi-box"><div class="kpi-value">${correct} / ${wrong}</div><div class="kpi-label">To‘g‘ri / Noto‘g‘ri</div></div>
            <div class="kpi-box"><div class="kpi-value">${avg}%</div><div class="kpi-label">O‘rtacha natija</div></div>
          </div>
        </div>

        <div class="grid-2" style="margin-bottom:20px;">
          <div class="card">
            <h2 class="section-title">Hududlar bo‘yicha natijalar</h2>
            ${topicStats
              .map(
                (t) => `
              <div class="topic-stat-row">
                <div style="display:flex;justify-content:space-between;font-weight:700;">
                  <span>${H.escapeHTML(t.worldName)}</span>
                  <span>${t.pct === null ? 'Hali o‘ynalmagan' : `${t.pct}%`}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${t.pct || 0}%"></div></div>
              </div>`
              )
              .join('')}
          </div>

          <div class="card">
            <h2 class="section-title">Tavsiya etiladigan mashqlar</h2>
            ${
              weakTopics.length === 0
                ? '<div class="feedback-banner success"><i class="fa-solid fa-thumbs-up"></i><span>Barcha o‘rganilgan mavzularda natijangiz yaxshi! Yangi hududlarni ochishda davom eting.</span></div>'
                : weakTopics
                    .map(
                      (wt) => `
                  <div class="feedback-banner warning" style="justify-content:space-between;align-items:center;">
                    <span><strong>${H.escapeHTML(wt.worldName)}</strong> (${wt.pct}%) — qayta mashq tavsiya etiladi.</span>
                    <button class="btn btn-primary btn-sm st-practice-btn" data-wid="${wt.worldId}">Mashq</button>
                  </div>`
                    )
                    .join('')
            }
          </div>
        </div>

        <div class="card">
          <h2 class="section-title">Mukofotlar va yutuqlar (${profile.achievements.length} / ${State.achievements.length})</h2>
          <div class="achievements-grid">
            ${State.achievements
              .map((a) => {
                const unlocked = profile.achievements.includes(a.id);
                return `
                  <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-medal"><i class="${a.icon}"></i></div>
                    <strong>${H.escapeHTML(a.title)}</strong>
                    <small style="color:var(--color-text-muted);">${H.escapeHTML(a.description)}</small>
                  </div>`;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#st-back').addEventListener('click', () => this.navigate('menu'));
    container.querySelectorAll('.st-practice-btn').forEach((btn) => {
      btn.addEventListener('click', () => window.AlgebraWorld.GameEngine.startWorldSession(btn.dataset.wid, true));
    });
  },

  renderProfile(container) {
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    let chosenAvatar = State.AVATARS[0];

    container.innerHTML = `
      <div class="top-bar">
        <button class="btn btn-soft btn-sm" id="pf-back"><i class="fa-solid fa-arrow-left"></i> Bosh menyu</button>
        <h1 style="font-family:var(--font-heading);font-size:1.2rem;font-weight:800;">O‘quvchi profillari</h1>
      </div>

      <div class="page-container">
        <div class="profile-grid" style="margin-bottom:24px;">
          ${State.profiles
            .map((p) => {
              const isAct = p.id === State.activeProfileId;
              return `
                <div class="profile-card ${isAct ? 'active-profile' : ''}">
                  <div class="avatar-circle">${H.escapeHTML(p.avatar)}</div>
                  <h3>${H.escapeHTML(p.name)}</h3>
                  <span class="badge-tag">${p.grade}-sinf • ${p.level}-daraja</span>
                  <small>${p.stars} ⭐ | ${p.crystals} 💎</small>
                  <button class="btn ${isAct ? 'btn-success' : 'btn-primary'} btn-sm pf-select-btn" data-pid="${p.id}">
                    ${isAct ? 'Faol profil' : 'Tanlash'}
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>

        <div class="card" style="max-width:540px;margin:0 auto;">
          <h2 class="section-title">Yangi profil yaratish</h2>
          <form id="pf-create-form" style="display:flex;flex-direction:column;gap:14px;">
            <input type="text" id="pf-name" class="input-field" placeholder="O‘quvchi ismi..." required maxlength="25">
            <select id="pf-grade" class="select-field">
              <option value="1">1-sinf</option>
              <option value="2" selected>2-sinf</option>
              <option value="3">3-sinf</option>
              <option value="4">4-sinf</option>
            </select>
            <div class="avatar-picker">
              ${State.AVATARS.map(
                (av, i) => `<button type="button" class="avatar-choice ${i === 0 ? 'selected' : ''}" data-av="${av}">${av}</button>`
              ).join('')}
            </div>
            <button type="submit" class="btn btn-primary"><i class="fa-solid fa-user-plus"></i> Profil yaratish</button>
          </form>
        </div>
      </div>
    `;

    container.querySelector('#pf-back').addEventListener('click', () => this.navigate('menu'));
    container.querySelectorAll('.pf-select-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await State.setActiveProfile(btn.dataset.pid);
        this.renderProfile(container);
      });
    });
    container.querySelectorAll('.avatar-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        chosenAvatar = btn.dataset.av;
        container.querySelectorAll('.avatar-choice').forEach((b) => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
    container.querySelector('#pf-create-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = container.querySelector('#pf-name').value;
      const grade = container.querySelector('#pf-grade').value;
      await State.addProfile(name, chosenAvatar, grade);
      window.AlgebraWorld.Notifications.show('Yangi o‘quvchi profili yaratildi!', 'success');
      this.renderProfile(container);
    });
  },

  renderSettings(container) {
    const State = window.AlgebraWorld.State;
    const Audio = window.AlgebraWorld.Audio;
    const s = State.settings;

    container.innerHTML = `
      <div class="top-bar">
        <button class="btn btn-soft btn-sm" id="set-back"><i class="fa-solid fa-arrow-left"></i> Bosh menyu</button>
        <h1 style="font-family:var(--font-heading);font-size:1.2rem;font-weight:800;">Sozlamalar</h1>
      </div>

      <div class="page-container">
        <div class="card" style="max-width:680px;margin:0 auto;">
          <div class="settings-row">
            <div><strong>Ovozlar</strong><p style="font-size:0.88rem;color:var(--color-text-muted);">Barcha tovushlarni yoqish yoki o‘chirish</p></div>
            <button class="switch-toggle ${s.soundEnabled ? 'on' : ''}" id="tog-sound" aria-label="Ovoz"></button>
          </div>
          <div class="settings-row">
            <div><strong>Orqa fon musiqasi</strong><p style="font-size:0.88rem;color:var(--color-text-muted);">Yengil matematik kuy</p></div>
            <button class="switch-toggle ${s.musicEnabled ? 'on' : ''}" id="tog-music" aria-label="Musiqa"></button>
          </div>
          <div class="settings-row">
            <div><strong>Effektlar ovozi</strong><p style="font-size:0.88rem;color:var(--color-text-muted);">To‘g‘ri/noto‘g‘ri javob signallari</p></div>
            <button class="switch-toggle ${s.effectsEnabled ? 'on' : ''}" id="tog-effects" aria-label="Effektlar"></button>
          </div>
          <div class="settings-row">
            <div><strong>Animatsiyalar</strong><p style="font-size:0.88rem;color:var(--color-text-muted);">Harakatli o‘yin effektlari</p></div>
            <button class="switch-toggle ${s.animationsEnabled ? 'on' : ''}" id="tog-anim" aria-label="Animatsiyalar"></button>
          </div>
          <div class="settings-row">
            <div><strong>Qiyinlik darajasi</strong></div>
            <select id="set-diff" class="select-field" style="max-width:190px;">
              <option value="auto" ${s.difficulty === 'auto' ? 'selected' : ''}>Avtomatik (Sinfga mos)</option>
              <option value="easy" ${s.difficulty === 'easy' ? 'selected' : ''}>Oson</option>
              <option value="medium" ${s.difficulty === 'medium' ? 'selected' : ''}>O‘rta</option>
              <option value="hard" ${s.difficulty === 'hard' ? 'selected' : ''}>Murakkab</option>
            </select>
          </div>
          <div class="settings-row">
            <div><strong>To‘liq ekran rejimi</strong></div>
            <button class="btn btn-soft btn-sm" id="set-fullscreen"><i class="fa-solid fa-expand"></i> Almashtirish</button>
          </div>
          <div class="settings-row">
            <div><strong>Zaxira nusxa (Backup)</strong><p style="font-size:0.88rem;color:var(--color-text-muted);">Natijalarni JSON faylga saqlash</p></div>
            <button class="btn btn-primary btn-sm" id="set-backup"><i class="fa-solid fa-download"></i> Yuklab olish</button>
          </div>
          <div class="settings-row">
            <div><strong>Ma’lumotlarni tozalash</strong><p style="font-size:0.88rem;color:var(--color-red);">Barcha saqlangan progressni o‘chirish</p></div>
            <button class="btn btn-danger btn-sm" id="set-reset"><i class="fa-solid fa-trash"></i> Tozalash</button>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#set-back').addEventListener('click', () => this.navigate('menu'));
    container.querySelector('#tog-sound').addEventListener('click', () => {
      State.saveSettings({ soundEnabled: !s.soundEnabled });
      Audio.syncMusic();
      this.renderSettings(container);
    });
    container.querySelector('#tog-music').addEventListener('click', () => {
      State.saveSettings({ musicEnabled: !s.musicEnabled });
      Audio.syncMusic();
      this.renderSettings(container);
    });
    container.querySelector('#tog-effects').addEventListener('click', () => {
      State.saveSettings({ effectsEnabled: !s.effectsEnabled });
      this.renderSettings(container);
    });
    container.querySelector('#tog-anim').addEventListener('click', () => {
      State.saveSettings({ animationsEnabled: !s.animationsEnabled });
      this.renderSettings(container);
    });
    container.querySelector('#set-diff').addEventListener('change', (e) => {
      State.saveSettings({ difficulty: e.target.value });
      window.AlgebraWorld.Notifications.show('Qiyinlik darajasi saqlandi!', 'success');
    });
    container.querySelector('#set-fullscreen').addEventListener('click', () => {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
    container.querySelector('#set-backup').addEventListener('click', () => {
      const payload = JSON.stringify({ profiles: State.profiles, results: State.results }, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `algebra-world-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    container.querySelector('#set-reset').addEventListener('click', async () => {
      if (confirm('Haqiqatan ham barcha natija va profillarni o‘chirmoqchimisiz?')) {
        await State.resetAllData();
        window.AlgebraWorld.Notifications.show('Barcha ma’lumotlar tozalandi.', 'info');
        this.navigate('menu');
      }
    });
  },

  showModal(title, htmlBody) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.classList.add('active');
    root.setAttribute('aria-hidden', 'false');
    root.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h2 class="modal-title">${window.AlgebraWorld.Helpers.escapeHTML(title)}</h2>
          <button class="btn btn-ghost btn-icon" id="modal-close-btn" aria-label="Yopish"><i class="fa-solid fa-xmark"></i></button>
        </div>
        <div>${htmlBody}</div>
      </div>
    `;
    root.querySelector('#modal-close-btn').addEventListener('click', () => {
      root.classList.remove('active');
      root.setAttribute('aria-hidden', 'true');
    });
    root.onclick = (e) => {
      if (e.target === root) {
        root.classList.remove('active');
        root.setAttribute('aria-hidden', 'true');
      }
    };
  }
};
