(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderDashboard(container) {
    const { db } = IM.state.get();
    const st = IM.studentProfile.getCurrentStudent();
    const cls = db.classes.find((c) => c.id === st.classId);
    const myResults = db.results.filter((r) => r.studentId === st.id);
    const avgPct =
      myResults.length > 0
        ? Math.round(
            myResults.reduce((acc, r) => acc + IM.calculations.calculatePercentage(r.score, r.maxScore), 0) /
              myResults.length
          )
        : 0;

    container.innerHTML = `
      <div class="student-hero">
        <div style="display:flex;align-items:center;gap:16px;">
          <div class="student-avatar-lg">${IM.helpers.escapeHtml(st.firstName[0] + st.lastName[0])}</div>
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;margin-bottom:6px;">
              ${IM.helpers.escapeHtml(cls ? cls.name : 'Sinf')}
            </span>
            <h1 style="margin:0;">Salom, ${IM.helpers.escapeHtml(st.firstName)}!</h1>
            <p style="margin:4px 0 0;opacity:0.9;">Bugun yangi matematik sarguzashtlarga tayyormisiz?</p>
          </div>
        </div>
        <div class="student-stats-strip">
          <div class="student-stat-pill"><strong>${st.totalScore || 0}</strong><span>Ball</span></div>
          <div class="student-stat-pill"><strong>${st.stars || 0}</strong><span>Yulduz</span></div>
          <div class="student-stat-pill"><strong>${avgPct}%</strong><span>Natija</span></div>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:22px;">
        <div class="card card-hover" style="cursor:pointer;" id="st-card-tasks">
          <div class="stat-icon blue" style="margin-bottom:12px;"><i class="fa-solid fa-clipboard-list"></i></div>
          <h3>Topshiriqlar</h3>
          <p class="page-header-subtitle">${db.assignments.length} ta mashq tayyor</p>
        </div>
        <div class="card card-hover" style="cursor:pointer;" id="st-card-games">
          <div class="stat-icon green" style="margin-bottom:12px;"><i class="fa-solid fa-gamepad"></i></div>
          <h3>Didaktik o‘yinlar</h3>
          <p class="page-header-subtitle">5 ta qiziqarli matematik o‘yin</p>
        </div>
        <div class="card card-hover" style="cursor:pointer;" id="st-card-methods">
          <div class="stat-icon purple" style="margin-bottom:12px;"><i class="fa-solid fa-lightbulb"></i></div>
          <h3>Interaktiv metodlar</h3>
          <p class="page-header-subtitle">Klaster, Aqliy hujum, BBB va boshqalar</p>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h3 class="card-title"><i class="fa-solid fa-clock"></i> Oxirgi natijalar</h3>
          <button type="button" class="btn btn-ghost btn-sm" id="st-all-results">Barchasi</button>
        </div>
        ${
          myResults.length === 0
            ? '<p class="page-header-subtitle">Hali bajarilgan topshiriqlar yo‘q.</p>'
            : myResults
                .slice(0, 3)
                .map((r) => {
                  const pct = IM.calculations.calculatePercentage(r.score, r.maxScore);
                  return `
                    <div class="lesson-row-item">
                      <div>
                        <strong>${IM.helpers.escapeHtml(r.methodName || r.topic)}</strong>
                        <div style="font-size:0.82rem;color:var(--text-muted);">${IM.helpers.escapeHtml(r.topic)} • ${IM.helpers.formatDate(r.createdAt)}</div>
                      </div>
                      <span class="badge ${pct >= 75 ? 'badge-success' : 'badge-warning'}">${pct}%</span>
                    </div>
                  `;
                })
                .join('')
        }
      </div>
    `;

    document.getElementById('st-card-tasks').addEventListener('click', () => IM.router.navigate('activities'));
    document.getElementById('st-card-games').addEventListener('click', () => IM.router.navigate('games'));
    document.getElementById('st-card-methods').addEventListener('click', () => IM.router.navigate('methods'));
    document.getElementById('st-all-results').addEventListener('click', () => IM.router.navigate('progress'));
  }

  IM.student = { renderDashboard };
})(window);
