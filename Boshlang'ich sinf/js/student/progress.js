(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderProgress(container) {
    const { db } = IM.state.get();
    const st = IM.studentProfile.getCurrentStudent();
    const myResults = db.results.filter((r) => r.studentId === st.id);

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-chart-column"></i> Mening Natijalarim</h1>
          <p class="page-header-subtitle">Oldingi va hozirgi natijalaringizni kuzatib boring</p>
        </div>
      </div>

      ${
        myResults.length === 0
          ? `<div class="state-box">
              <div class="state-box-icon"><i class="fa-solid fa-chart-column"></i></div>
              <h3>Hali natijalar yo‘q</h3>
              <p class="page-header-subtitle">Birinchi topshiriq yoki o‘yinni bajarganingizda natijalar shu yerda ko‘rinadi.</p>
            </div>`
          : `<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Faoliyat / Metod</th>
                    <th>Mavzu</th>
                    <th>Ball</th>
                    <th>Foiz</th>
                    <th>Daraja</th>
                    <th>Sana</th>
                  </tr>
                </thead>
                <tbody>
                  ${myResults
                    .map((r) => {
                      const pct = IM.calculations.calculatePercentage(r.score, r.maxScore);
                      const m = IM.calculations.getMasteryLevel(pct);
                      return `
                        <tr>
                          <td><strong>${IM.helpers.escapeHtml(r.methodName || r.methodId)}</strong></td>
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
            </div>`
      }
    `;
  }

  IM.studentProgress = { renderProgress };
})(window);
