(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderDashboard(container) {
    const { db } = IM.state.get();
    const totalStudents = db.students.length;
    const totalLessons = db.lessons.length;
    const totalTasks = db.assignments.length;

    const avgPct =
      db.results.length > 0
        ? Math.round(
            db.results.reduce((acc, r) => acc + IM.calculations.calculatePercentage(r.score, r.maxScore), 0) /
              db.results.length
          )
        : 0;

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-gauge-high"></i> O‘qituvchi paneli</h1>
          <p class="page-header-subtitle">Sinflar, darslar, interaktiv metodlar va o‘quvchi natijalarining umumiy ko‘rinishi</p>
        </div>
        <button type="button" class="btn btn-primary" id="dash-new-lesson">
          <i class="fa-solid fa-plus"></i> Yangi dars yaratish
        </button>
      </div>

      <div class="grid-4" style="margin-bottom:22px;">
        <div class="stat-card card-hover">
          <div class="stat-icon blue"><i class="fa-solid fa-users"></i></div>
          <div>
            <div class="stat-value">${totalStudents}</div>
            <div class="stat-label">O‘quvchilar</div>
          </div>
        </div>
        <div class="stat-card card-hover">
          <div class="stat-icon purple"><i class="fa-solid fa-book-open"></i></div>
          <div>
            <div class="stat-value">${totalLessons}</div>
            <div class="stat-label">Darslar</div>
          </div>
        </div>
        <div class="stat-card card-hover">
          <div class="stat-icon amber"><i class="fa-solid fa-clipboard-list"></i></div>
          <div>
            <div class="stat-value">${totalTasks}</div>
            <div class="stat-label">Topshiriqlar</div>
          </div>
        </div>
        <div class="stat-card card-hover">
          <div class="stat-icon green"><i class="fa-solid fa-chart-column"></i></div>
          <div>
            <div class="stat-value">${avgPct}%</div>
            <div class="stat-label">O‘rtacha natija</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fa-solid fa-book-open"></i> So‘nggi darslar</h3>
            <button type="button" class="btn btn-ghost btn-sm" id="dash-all-lessons">Barchasi</button>
          </div>
          <div>
            ${db.lessons
              .slice(0, 4)
              .map(
                (l) => `
              <div class="lesson-row-item">
                <div>
                  <strong>${IM.helpers.escapeHtml(l.title)}</strong>
                  <div style="font-size:0.82rem;color:var(--text-muted);">${l.grade}-sinf • ${l.duration} daqiqa</div>
                </div>
                <span class="badge ${l.avgScore >= 85 ? 'badge-success' : 'badge-primary'}">${l.avgScore || 80}%</span>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3 class="card-title"><i class="fa-solid fa-lightbulb"></i> Tezkor o‘tish</h3>
          </div>
          <div class="grid-2" style="gap:12px;">
            <button type="button" class="btn btn-outline" data-go="methods"><i class="fa-solid fa-brain"></i> Interaktiv metodlar</button>
            <button type="button" class="btn btn-outline" data-go="games"><i class="fa-solid fa-gamepad"></i> Didaktik o‘yinlar</button>
            <button type="button" class="btn btn-outline" data-go="assignments"><i class="fa-solid fa-clipboard-list"></i> Topshiriqlar</button>
            <button type="button" class="btn btn-outline" data-go="reports"><i class="fa-solid fa-file-export"></i> Hisobotlar</button>
          </div>
          ${
            db.isDemoSeeded
              ? `<div class="demo-hint" style="margin-top:16px;">
                  <i class="fa-solid fa-circle-info"></i> Hozirgi ma’lumotlar demo namunalarini ham o‘z ichiga oladi. Sozlamalardan tozalashingiz mumkin.
                </div>`
              : ''
          }
        </div>
      </div>
    `;

    document.getElementById('dash-new-lesson').addEventListener('click', () => IM.router.navigate('lessons'));
    document.getElementById('dash-all-lessons').addEventListener('click', () => IM.router.navigate('lessons'));
    container.querySelectorAll('[data-go]').forEach((b) => {
      b.addEventListener('click', () => IM.router.navigate(b.dataset.go));
    });
  }

  function renderSettings(container) {
    const settings = IM.state.get().settings;
    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-gear"></i> Sozlamalar</h1>
          <p class="page-header-subtitle">Ovoz effektlari, reyting ko‘rinishi va lokal ma’lumotlar bazasini boshqarish</p>
        </div>
      </div>
      <div class="grid-2">
        <div class="card">
          <h3 class="card-title" style="margin-bottom:16px;"><i class="fa-solid fa-sliders"></i> Umumiy sozlamalar</h3>
          <label style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--border);cursor:pointer;">
            <span><i class="fa-solid fa-volume-high"></i> Ovozli effektlar</span>
            <input type="checkbox" id="set-sound" ${settings.soundEnabled !== false ? 'checked' : ''}>
          </label>
          <label style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;cursor:pointer;">
            <span><i class="fa-solid fa-trophy"></i> O‘quvchilar reytingini ko‘rsatish</span>
            <input type="checkbox" id="set-leaderboard" ${settings.showLeaderboard !== false ? 'checked' : ''}>
          </label>
        </div>
        <div class="card">
          <h3 class="card-title" style="margin-bottom:16px;"><i class="fa-solid fa-database"></i> Ma’lumotlar ombori</h3>
          <p style="font-size:0.9rem;color:var(--text-muted);">Barcha ma’lumotlar qurilmangizdagi IndexedDB va LocalStorage omborida saqlanadi.</p>
          <button type="button" class="btn btn-danger" id="set-reset-db">
            <i class="fa-solid fa-rotate-left"></i> Boshlang‘ich demo holatga qaytarish
          </button>
        </div>
      </div>
    `;

    document.getElementById('set-sound').addEventListener('change', (e) => {
      const next = { ...IM.state.get().settings, soundEnabled: e.target.checked };
      IM.storage.saveSettings(next);
      IM.state.set({ settings: next });
      IM.notifications.showToast('Sozlama saqlandi.', 'success');
    });

    document.getElementById('set-leaderboard').addEventListener('change', (e) => {
      const next = { ...IM.state.get().settings, showLeaderboard: e.target.checked };
      IM.storage.saveSettings(next);
      IM.state.set({ settings: next });
      IM.notifications.showToast('Sozlama saqlandi.', 'success');
    });

    document.getElementById('set-reset-db').addEventListener('click', async () => {
      await IM.storage.clearAll();
      const fresh = IM.database.createDefaultSeed();
      await IM.database.persist(fresh);
      IM.state.set({ db: fresh });
      IM.notifications.showToast("Baza boshlang'ich holatga qaytarildi!", 'info');
      IM.auth.logout();
    });
  }

  IM.teacher = { renderDashboard, renderSettings };
})(window);
