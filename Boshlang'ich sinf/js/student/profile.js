(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function getCurrentStudent() {
    const { db, session } = IM.state.get();
    return db.students.find((s) => s.id === session?.userId) || db.students[0];
  }

  function renderProfile(container) {
    const { db } = IM.state.get();
    const st = getCurrentStudent();
    const cls = db.classes.find((c) => c.id === st.classId);
    const myResults = db.results.filter((r) => r.studentId === st.id);
    const avgPct =
      myResults.length > 0
        ? Math.round(
            myResults.reduce((acc, r) => acc + IM.calculations.calculatePercentage(r.score, r.maxScore), 0) /
              myResults.length
          )
        : 0;
    const level = Math.floor((st.totalScore || 0) / 50) + 1;

    container.innerHTML = `
      <div class="student-hero">
        <div style="display:flex;align-items:center;gap:18px;">
          <div class="student-avatar-lg">${IM.helpers.escapeHtml(st.firstName[0] + st.lastName[0])}</div>
          <div>
            <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;margin-bottom:6px;">
              ${IM.helpers.escapeHtml(cls ? cls.name : 'Sinf')} • ${level}-daraja
            </span>
            <h1 style="margin:0;">${IM.helpers.escapeHtml(st.firstName)} ${IM.helpers.escapeHtml(st.lastName)}</h1>
            <p style="margin:4px 0 0;opacity:0.9;">O‘quvchi kodi: ${IM.helpers.escapeHtml(st.studentCode)}</p>
          </div>
        </div>
        <div class="student-stats-strip">
          <div class="student-stat-pill">
            <strong>${st.totalScore || 0}</strong>
            <span>Umumiy ball</span>
          </div>
          <div class="student-stat-pill">
            <strong>${st.stars || 0}</strong>
            <span>Yulduzlar</span>
          </div>
          <div class="student-stat-pill">
            <strong>${avgPct}%</strong>
            <span>O‘zlashtirish</span>
          </div>
        </div>
      </div>

      <h2 style="margin-bottom:14px;"><i class="fa-solid fa-trophy" style="color:var(--warning);"></i> Mening mukofotlarim</h2>
      <div class="grid-4">
        ${[
          { title: 'Ilk qadam', desc: 'Kamida 1 ta topshiriq bajarildi', unlocked: myResults.length >= 1, icon: 'fa-star' },
          { title: 'Tezkor hisobchi', desc: '100+ ball to‘plandi', unlocked: (st.totalScore || 0) >= 100, icon: 'fa-bolt' },
          { title: 'Izchil o‘quvchi', desc: 'Ketma-ket 3+ to‘g‘ri natija', unlocked: (st.streak || 0) >= 3, icon: 'fa-fire' },
          { title: 'Matematik chempion', desc: '200+ ball to‘plandi', unlocked: (st.totalScore || 0) >= 200, icon: 'fa-crown' }
        ]
          .map(
            (a) => `
          <div class="achievement-card ${a.unlocked ? '' : 'locked'}">
            <div class="achievement-icon"><i class="fa-solid ${a.icon}"></i></div>
            <h3 style="margin:0 0 4px;">${a.title}</h3>
            <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">${a.desc}</p>
            <div style="margin-top:10px;">
              <span class="badge ${a.unlocked ? 'badge-success' : 'badge-neutral'}">${a.unlocked ? 'Olingan' : 'Qulfda'}</span>
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  IM.studentProfile = { getCurrentStudent, renderProfile };
})(window);
