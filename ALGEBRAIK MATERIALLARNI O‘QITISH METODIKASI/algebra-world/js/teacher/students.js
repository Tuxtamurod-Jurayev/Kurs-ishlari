window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Teacher = window.AlgebraWorld.Teacher || {};

window.AlgebraWorld.Teacher.Students = {
  renderStudentTable(profiles, results) {
    const H = window.AlgebraWorld.Helpers;
    if (!profiles.length) {
      return '<p class="section-subtitle">Hozircha o‘quvchi profillari yo‘q.</p>';
    }

    const rows = profiles
      .map((p) => {
        const pRes = results.filter((r) => r.profileId === p.id);
        const correct = pRes.filter((r) => r.isCorrect).length;
        const pct = pRes.length ? Math.round((correct / pRes.length) * 100) : 0;
        return `
          <tr>
            <td>${H.escapeHTML(p.avatar)} ${H.escapeHTML(p.name)}</td>
            <td>${p.grade}-sinf</td>
            <td>${p.level}-daraja</td>
            <td>${p.xp} ball</td>
            <td>${p.stars} ⭐</td>
            <td>${pRes.length} ta (${pct}%)</td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>O‘quvchi</th>
              <th>Sinf</th>
              <th>Daraja</th>
              <th>Ball</th>
              <th>Yulduz</th>
              <th>Natija</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }
};
