window.AlgebraWorld = window.AlgebraWorld || {};
window.AlgebraWorld.Teacher = window.AlgebraWorld.Teacher || {};

window.AlgebraWorld.Teacher.Dashboard = {
  activeTab: 'classes',
  projectorQuestion: null,
  projectorRevealed: false,

  async render(container) {
    const State = window.AlgebraWorld.State;
    const H = window.AlgebraWorld.Helpers;
    const Classes = window.AlgebraWorld.Teacher.Classes;
    const Students = window.AlgebraWorld.Teacher.Students;
    const Reports = window.AlgebraWorld.Teacher.Reports;

    const classes = await Classes.getAll();
    const topicStats = Reports.computeTopicStats(State.results, State.worlds);

    if (!this.projectorQuestion) {
      this.projectorQuestion = window.AlgebraWorld.QuestionGenerator.generateOne('equations-tower', 3);
    }

    container.innerHTML = `
      <div class="top-bar">
        <div class="top-bar-group">
          <button class="btn btn-soft btn-sm" id="t-back-btn"><i class="fa-solid fa-arrow-left"></i> Bosh menyu</button>
          <h1 style="font-family:var(--font-heading);font-size:1.2rem;font-weight:800;">O‘qituvchi boshqaruv paneli</h1>
        </div>
        <span class="badge-tag"><i class="fa-solid fa-chalkboard-user"></i> Dars rejimi</span>
      </div>

      <div class="page-container">
        <div class="teacher-tabs">
          <button class="teacher-tab ${this.activeTab === 'classes' ? 'active' : ''}" data-tab="classes"><i class="fa-solid fa-school"></i> Sinflar</button>
          <button class="teacher-tab ${this.activeTab === 'students' ? 'active' : ''}" data-tab="students"><i class="fa-solid fa-users"></i> O‘quvchilar</button>
          <button class="teacher-tab ${this.activeTab === 'reports' ? 'active' : ''}" data-tab="reports"><i class="fa-solid fa-chart-column"></i> Statistika</button>
          <button class="teacher-tab ${this.activeTab === 'projector' ? 'active' : ''}" data-tab="projector"><i class="fa-solid fa-display"></i> Sinf (Proyektor) rejimi</button>
        </div>

        <div id="teacher-tab-body"></div>
      </div>
    `;

    container.querySelector('#t-back-btn').addEventListener('click', () => {
      window.AlgebraWorld.Router.navigate('menu');
    });

    container.querySelectorAll('.teacher-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.dataset.tab;
        this.render(container);
      });
    });

    const body = container.querySelector('#teacher-tab-body');

    if (this.activeTab === 'classes') {
      body.innerHTML = `
        <div class="grid-2">
          <div class="card">
            <h2 class="section-title">Yangi sinf yaratish</h2>
            <form id="create-class-form" style="display:flex;flex-direction:column;gap:12px;">
              <input type="text" id="cls-name" class="input-field" placeholder="Sinf nomi (masalan: 3-A sinf)" required>
              <select id="cls-grade" class="select-field">
                <option value="1">1-sinf</option>
                <option value="2">2-sinf</option>
                <option value="3" selected>3-sinf</option>
                <option value="4">4-sinf</option>
              </select>
              <select id="cls-topic" class="select-field">
                ${State.worlds.map((w) => `<option value="${w.id}">${H.escapeHTML(w.name)}</option>`).join('')}
              </select>
              <input type="number" id="cls-time" class="input-field" value="15" min="5" max="45" placeholder="Dars vaqti (daqiqa)">
              <button type="submit" class="btn btn-primary"><i class="fa-solid fa-plus"></i> Sinf va kod yaratish</button>
            </form>
          </div>

          <div class="card">
            <h2 class="section-title">Mavjud sinflar (${classes.length})</h2>
            ${
              classes.length === 0
                ? '<p class="section-subtitle">Hali sinf yaratilmagan.</p>'
                : classes
                    .map(
                      (c) => `
                  <div style="padding:12px;border:2px solid var(--color-border);border-radius:14px;margin-bottom:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;">
                      <strong>${H.escapeHTML(c.name)} (${c.grade}-sinf)</strong>
                      <span class="badge-tag">${H.escapeHTML(c.code)}</span>
                    </div>
                    <small style="color:var(--color-text-muted);">Vaqt: ${c.durationMinutes} daq | O‘quvchilar: ${c.students.length} ta</small>
                    <div style="display:flex;gap:8px;margin-top:8px;">
                      <input type="text" class="input-field add-stu-input" data-cid="${c.id}" placeholder="O‘quvchi ismi..." style="min-height:38px;">
                      <button class="btn btn-success btn-sm add-stu-btn" data-cid="${c.id}">Qo‘shish</button>
                    </div>
                  </div>`
                    )
                    .join('')
            }
          </div>
        </div>
      `;

      body.querySelector('#create-class-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = body.querySelector('#cls-name').value;
        const grade = body.querySelector('#cls-grade').value;
        const topic = body.querySelector('#cls-topic').value;
        const time = body.querySelector('#cls-time').value;
        await Classes.createClass(name, grade, topic, time);
        window.AlgebraWorld.Notifications.show('Yangi sinf va sinf kodi yaratildi!', 'success');
        this.render(container);
      });

      body.querySelectorAll('.add-stu-btn').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const cid = btn.dataset.cid;
          const inp = body.querySelector(`.add-stu-input[data-cid="${cid}"]`);
          if (inp && inp.value.trim()) {
            await Classes.addStudentToClass(cid, inp.value);
            window.AlgebraWorld.Notifications.show('O‘quvchi sinfga qo‘shildi!', 'success');
            this.render(container);
          }
        });
      });
    } else if (this.activeTab === 'students') {
      body.innerHTML = `<div class="card"><h2 class="section-title">Barcha o‘quvchilar natijalari</h2>${Students.renderStudentTable(State.profiles, State.results)}</div>`;
    } else if (this.activeTab === 'reports') {
      body.innerHTML = `
        <div class="card">
          <h2 class="section-title">Mavzular bo‘yicha umumiy statistika</h2>
          ${topicStats
            .map(
              (t) => `
            <div class="topic-stat-row">
              <div style="display:flex;justify-content:space-between;font-weight:700;">
                <span>${H.escapeHTML(t.worldName)}</span>
                <span>${t.pct === null ? 'Ma’lumot yo‘q' : `${t.pct}% (${t.correct}/${t.total})`}</span>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${t.pct || 0}%"></div></div>
            </div>`
            )
            .join('')}
        </div>
      `;
    } else if (this.activeTab === 'projector') {
      const q = this.projectorQuestion;
      body.innerHTML = `
        <div class="projector-stage">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
            <span class="badge-tag"><i class="fa-solid fa-display"></i> Sinf uchun topshiriq</span>
            <select id="proj-world" class="select-field" style="max-width:240px;color:var(--color-text);">
              ${State.worlds.map((w) => `<option value="${w.id}">${H.escapeHTML(w.name)}</option>`).join('')}
            </select>
          </div>
          <p style="font-size:1.25rem;margin-top:18px;opacity:0.9;">${H.escapeHTML(q.prompt)}</p>
          <div class="projector-expression">${H.escapeHTML(q.expression)}</div>
          ${
            this.projectorRevealed
              ? `<div class="feedback-banner success" style="max-width:520px;margin:0 auto 18px;justify-content:center;">
                  <strong>To‘g‘ri javob: ${H.escapeHTML(q.answer)}</strong> — ${H.escapeHTML(q.explanation || '')}
                 </div>`
              : ''
          }
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <button class="btn btn-warning" id="proj-reveal"><i class="fa-solid fa-eye"></i> Javobni ko‘rsatish</button>
            <button class="btn btn-success" id="proj-next"><i class="fa-solid fa-forward"></i> Yangi topshiriq</button>
          </div>
        </div>
      `;

      body.querySelector('#proj-reveal').addEventListener('click', () => {
        this.projectorRevealed = true;
        this.render(container);
      });

      body.querySelector('#proj-next').addEventListener('click', () => {
        const wId = body.querySelector('#proj-world').value;
        this.projectorQuestion = window.AlgebraWorld.QuestionGenerator.generateOne(wId, 3);
        this.projectorRevealed = false;
        this.render(container);
      });
    }
  }
};
