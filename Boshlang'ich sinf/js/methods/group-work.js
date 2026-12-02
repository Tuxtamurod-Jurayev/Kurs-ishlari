(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const { db } = IM.state.get();
    const groups = db.groups || [];
    const defaultTasks = ["Qo'shish: 145 + 255", "Ayirish: 500 − 175", "Ko'paytirish: 12 × 5", "Bo'lish: 96 ÷ 8"];

    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-purple">7-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-people-group" style="color:var(--purple);"></i> Kichik guruhlarda ishlash</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">
          <div>
            <label class="form-label" for="gw-class">Sinf</label>
            <select id="gw-class" class="form-control">
              ${db.classes.map((c) => `<option value="${c.id}">${IM.helpers.escapeHtml(c.name)}</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" for="gw-count">Guruhlar soni</label>
            <select id="gw-count" class="form-control">
              ${[3, 4, 5].map((n) => `<option value="${n}" ${n === 4 ? 'selected' : ''}>${n} ta guruh</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="form-label" for="gw-mode">Taqsimlash usuli</label>
            <select id="gw-mode" class="form-control">
              <option value="random">Tasodifiy</option>
              <option value="equal">Teng miqdorda</option>
            </select>
          </div>
          <button type="button" class="btn btn-primary" id="gw-generate-btn">
            <i class="fa-solid fa-shuffle"></i> Guruhlarni shakllantirish
          </button>
        </div>
      </div>

      ${
        groups.length === 0
          ? `<div class="state-box">
              <div class="state-box-icon"><i class="fa-solid fa-people-group"></i></div>
              <h3>Guruhlar hali shakllantirilmagan</h3>
              <p class="page-header-subtitle">Yuqoridan guruhlar sonini tanlab "Guruhlarni shakllantirish" tugmasini bosing.</p>
            </div>`
          : `<div class="grid-2">
              ${groups
                .map(
                  (g, idx) => `
                <div class="card card-hover">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <h3 style="margin:0;">${IM.helpers.escapeHtml(g.name)}</h3>
                    <span class="badge badge-success">${g.score || 0} ball</span>
                  </div>
                  <div style="padding:10px 12px;background:var(--primary-light);border-radius:var(--radius-sm);font-weight:600;margin-bottom:12px;">
                    Vazifa: ${IM.helpers.escapeHtml(g.task || defaultTasks[idx % defaultTasks.length])}
                  </div>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px;">
                    ${g.studentIds
                      .map((sid) => {
                        const st = db.students.find((s) => s.id === sid);
                        return `<span class="badge badge-neutral">${IM.helpers.escapeHtml(st ? `${st.firstName} ${st.lastName}` : sid)}</span>`;
                      })
                      .join('') || '<span class="page-header-subtitle">O‘quvchi biriktirilmagan</span>'}
                  </div>
                  <div style="display:flex;gap:8px;">
                    <button type="button" class="btn btn-success btn-sm gw-add-score" data-id="${g.id}" data-pts="20">
                      <i class="fa-solid fa-plus"></i> +20 ball berish
                    </button>
                  </div>
                </div>
              `
                )
                .join('')}
            </div>`
      }
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    document.getElementById('gw-generate-btn').addEventListener('click', async () => {
      const classId = document.getElementById('gw-class').value;
      const count = Number(document.getElementById('gw-count').value);
      const mode = document.getElementById('gw-mode').value;
      const students = db.students.filter((s) => s.classId === classId);
      const pool = students.length > 0 ? students : db.students;
      const created = IM.calculations.distributeStudentsToGroups(pool, count, [], mode).map((g, idx) => ({
        ...g,
        task: defaultTasks[idx % defaultTasks.length]
      }));

      await IM.state.updateDB((d) => {
        d.groups = created;
      });
      IM.notifications.showToast(`${created.length} ta guruh shakllantirildi!`, 'success');
      render(container);
    });

    container.querySelectorAll('.gw-add-score').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const gid = btn.dataset.id;
        const pts = Number(btn.dataset.pts) || 20;
        await IM.state.updateDB((d) => {
          const grp = d.groups.find((g) => g.id === gid);
          if (grp) {
            grp.score = (grp.score || 0) + pts;
            grp.studentIds.forEach((sid) => {
              const st = d.students.find((s) => s.id === sid);
              if (st) st.totalScore = (st.totalScore || 0) + Math.round(pts / Math.max(1, grp.studentIds.length));
            });
          }
        });
        IM.helpers.playSound('success');
        IM.notifications.showToast("Guruh va a'zolariga ball qo'shildi!", 'success');
        render(container);
      });
    });
  }

  IM.methodGroupWork = { render };
})(window);
