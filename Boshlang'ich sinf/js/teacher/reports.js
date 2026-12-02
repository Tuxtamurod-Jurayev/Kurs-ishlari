(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderReports(container, isResultsOnly = false) {
    const { db } = IM.state.get();
    const analysis = IM.calculations.generatePedagogicalAnalysis(db);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid ${isResultsOnly ? 'fa-chart-column' : 'fa-file-export'}"></i> ${isResultsOnly ? 'Natijalar va Tahlil' : 'Hisobotlar va Eksport'}</h1>
          <p class="page-header-subtitle">O‘quvchilarning o‘zlashtirish darajasi, metodlar samaradorligi va CSV eksport</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-success" id="btn-export-csv">
            <i class="fa-solid fa-file-export"></i> CSV eksport
          </button>
          <button type="button" class="btn btn-outline" id="btn-export-json">
            <i class="fa-solid fa-floppy-disk"></i> JSON zaxira
          </button>
        </div>
      </div>

      ${
        !analysis.hasData
          ? `<div class="state-box">
              <div class="state-box-icon"><i class="fa-solid fa-chart-column"></i></div>
              <h3>Natijalar hali yo‘q</h3>
              <p class="page-header-subtitle">${IM.helpers.escapeHtml(analysis.summary)}</p>
            </div>`
          : `
        <div class="grid-2" style="margin-bottom:22px;">
          <div class="card">
            <div class="card-header">
              <h3 class="card-title"><i class="fa-solid fa-lightbulb" style="color:var(--primary);"></i> Mavzular bo‘yicha o‘zlashtirish</h3>
            </div>
            <div class="bar-chart">
              ${analysis.topicsArr
                .map(
                  (t) => `
                  <div class="bar-row">
                    <span class="bar-row-label" title="${IM.helpers.escapeHtml(t.name)}">${IM.helpers.escapeHtml(t.name)}</span>
                    <div class="progress-track">
                      <div class="progress-fill ${IM.calculations.getMasteryLevel(t.avg).color}" style="width:${t.avg}%"></div>
                    </div>
                    <span class="bar-row-val">${t.avg}%</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3 class="card-title"><i class="fa-solid fa-brain" style="color:var(--purple);"></i> Metodlar samaradorligi</h3>
            </div>
            <div class="bar-chart">
              ${analysis.methodsArr
                .map(
                  (m) => `
                  <div class="bar-row">
                    <span class="bar-row-label" title="${IM.helpers.escapeHtml(m.name)}">${IM.helpers.escapeHtml(m.name)}</span>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${m.avg}%"></div>
                    </div>
                    <span class="bar-row-val">${m.avg}%</span>
                  </div>
                `
                )
                .join('')}
            </div>
          </div>
        </div>

        <div class="card" style="margin-bottom:22px;">
          <div class="card-header">
            <h3 class="card-title"><i class="fa-solid fa-magnifying-glass"></i> Avtomatik pedagogik tahlil</h3>
          </div>
          <div class="grid-3">
            <div style="padding:14px;background:var(--bg);border-radius:var(--radius-sm);">
              <div style="font-size:0.82rem;color:var(--text-muted);">Takrorlash zarur mavzu</div>
              <strong style="font-size:1.05rem;">${IM.helpers.escapeHtml(analysis.weakestTopic ? `${analysis.weakestTopic.name} (${analysis.weakestTopic.avg}%)` : '—')}</strong>
            </div>
            <div style="padding:14px;background:var(--bg);border-radius:var(--radius-sm);">
              <div style="font-size:0.82rem;color:var(--text-muted);">Eng faol metod</div>
              <strong style="font-size:1.05rem;color:var(--success);">${IM.helpers.escapeHtml(analysis.strongestMethod ? `${analysis.strongestMethod.name} (${analysis.strongestMethod.avg}%)` : '—')}</strong>
            </div>
            <div style="padding:14px;background:var(--bg);border-radius:var(--radius-sm);">
              <div style="font-size:0.82rem;color:var(--text-muted);">Qo‘shimcha mashqqa muhtoj o‘quvchilar</div>
              <strong style="font-size:1.05rem;color:var(--danger);">
                ${
                  analysis.studentsNeedingHelp.length > 0
                    ? analysis.studentsNeedingHelp.map((s) => `${IM.helpers.escapeHtml(s.name)} (${s.avg}%)`).join(', ')
                    : 'Barcha o‘quvchilar yaxshi darajada'
                }
              </strong>
            </div>
          </div>
        </div>

        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>O‘quvchi</th>
                <th>Metod / O‘yin</th>
                <th>Mavzu</th>
                <th>Ball</th>
                <th>Foiz</th>
                <th>Daraja</th>
                <th>Sana</th>
              </tr>
            </thead>
            <tbody>
              ${db.results
                .map((r) => {
                  const st = db.students.find((s) => s.id === r.studentId);
                  const pct = IM.calculations.calculatePercentage(r.score, r.maxScore);
                  const m = IM.calculations.getMasteryLevel(pct);
                  return `
                    <tr>
                      <td><strong>${IM.helpers.escapeHtml(st ? `${st.firstName} ${st.lastName}` : r.studentId || '—')}</strong></td>
                      <td>${IM.helpers.escapeHtml(r.methodName || r.methodId)}</td>
                      <td>${IM.helpers.escapeHtml(r.topic)}</td>
                      <td>${r.score} / ${r.maxScore}</td>
                      <td><strong>${pct}%</strong></td>
                      <td><span class="badge ${m.badge}">${m.label}</span></td>
                      <td>${IM.helpers.formatDate(r.createdAt)}</td>
                    </tr>
                  `;
                })
                .join('')}
            </tbody>
          </table>
        </div>
      `
      }
    `;

    document.getElementById('btn-export-csv').addEventListener('click', () => {
      const headers = ['Oquvchi', 'Metod', 'Mavzu', 'Ball', 'Maksimal', 'Foiz', 'Daraja', 'Sana'];
      const rows = db.results.map((r) => {
        const st = db.students.find((s) => s.id === r.studentId);
        const pct = IM.calculations.calculatePercentage(r.score, r.maxScore);
        const m = IM.calculations.getMasteryLevel(pct);
        return [
          st ? `${st.firstName} ${st.lastName}` : r.studentId,
          r.methodName || r.methodId,
          r.topic,
          r.score,
          r.maxScore,
          `${pct}%`,
          m.label,
          r.createdAt
        ];
      });
      IM.exporter.exportToCSV(`interaktiv-matematika-hisobot-${new Date().toISOString().slice(0, 10)}.csv`, headers, rows);
      IM.notifications.showToast("CSV hisobot yuklab olindi!", 'success');
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
      IM.exporter.exportJSON(`interaktiv-matematika-backup-${new Date().toISOString().slice(0, 10)}.json`, db);
      IM.notifications.showToast("JSON zaxira nusxa yuklab olindi!", 'success');
    });
  }

  IM.teacherReports = { renderReports };
})(window);
