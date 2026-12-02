(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});
  let filterClassId = 'all';
  let searchQuery = '';

  function renderStudents(container) {
    const { db } = IM.state.get();
    const filtered = db.students.filter((s) => {
      const matchClass = filterClassId === 'all' || s.classId === filterClassId;
      const fullName = `${s.firstName} ${s.lastName} ${s.studentCode}`.toLowerCase();
      const matchSearch = !searchQuery || fullName.includes(searchQuery.toLowerCase());
      return matchClass && matchSearch;
    });

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-users"></i> O‘quvchilar</h1>
          <p class="page-header-subtitle">O‘quvchilarni ro‘yxatga olish, CSV import qilish va natijalarni kuzatish</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-outline" id="btn-import-students">
            <i class="fa-solid fa-file-import"></i> CSV import
          </button>
          <button type="button" class="btn btn-primary" id="btn-add-student">
            <i class="fa-solid fa-plus"></i> O‘quvchi qo‘shish
          </button>
        </div>
      </div>

      <div class="toolbar">
        <div class="search-input-wrap">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input id="student-search" class="form-control" type="search" placeholder="Ism, familiya yoki kod bo'yicha qidirish..." value="${IM.helpers.escapeHtml(searchQuery)}">
        </div>
        <select id="student-class-filter" class="form-control" style="width:auto;min-width:180px;">
          <option value="all">Barcha sinflar</option>
          ${db.classes.map((c) => `<option value="${c.id}" ${filterClassId === c.id ? 'selected' : ''}>${IM.helpers.escapeHtml(c.name)}</option>`).join('')}
        </select>
      </div>

      ${
        filtered.length === 0
          ? `<div class="state-box">
              <div class="state-box-icon"><i class="fa-solid fa-users"></i></div>
              <h3>O‘quvchilar topilmadi</h3>
              <p class="page-header-subtitle">Qidiruv shartini o‘zgartiring yoki yangi o‘quvchi qo‘shing.</p>
            </div>`
          : `<div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>O‘quvchi</th>
                    <th>Sinf</th>
                    <th>Kod</th>
                    <th>Ball</th>
                    <th>Yulduzlar</th>
                    <th>Amallar</th>
                  </tr>
                </thead>
                <tbody>
                  ${filtered
                    .map((s) => {
                      const cls = db.classes.find((c) => c.id === s.classId);
                      return `
                        <tr>
                          <td><strong>${IM.helpers.escapeHtml(s.firstName)} ${IM.helpers.escapeHtml(s.lastName)}</strong></td>
                          <td><span class="badge badge-primary">${IM.helpers.escapeHtml(cls ? cls.name : '—')}</span></td>
                          <td><code>${IM.helpers.escapeHtml(s.studentCode)}</code></td>
                          <td><strong>${s.totalScore || 0}</strong></td>
                          <td><span class="badge badge-warning"><i class="fa-solid fa-star"></i> ${s.stars || 0}</span></td>
                          <td>
                            <button type="button" class="btn btn-outline btn-sm btn-del-student" data-id="${s.id}" aria-label="O'quvchini o'chirish">
                              <i class="fa-solid fa-trash"></i>
                            </button>
                          </td>
                        </tr>
                      `;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>`
      }
    `;

    document.getElementById('student-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderStudents(container);
    });

    document.getElementById('student-class-filter').addEventListener('change', (e) => {
      filterClassId = e.target.value;
      renderStudents(container);
    });

    document.getElementById('btn-add-student').addEventListener('click', () => openAddStudentModal());
    document.getElementById('btn-import-students').addEventListener('click', () => openImportModal());

    container.querySelectorAll('.btn-del-student').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        await IM.state.updateDB((d) => {
          d.students = d.students.filter((s) => s.id !== id);
        });
        IM.notifications.showToast("O'quvchi ro'yxatdan o'chirildi.", 'info');
        renderStudents(container);
      });
    });
  }

  function openAddStudentModal() {
    const { db } = IM.state.get();
    IM.modal.open({
      title: 'Yangi o‘quvchi qo‘shish',
      bodyHtml: `
        <form id="student-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="st-first">Ism</label>
              <input id="st-first" class="form-control" type="text" placeholder="Masalan: Aziz" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="st-last">Familiya</label>
              <input id="st-last" class="form-control" type="text" placeholder="Masalan: Karimov" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="st-class">Sinf</label>
              <select id="st-class" class="form-control">
                ${db.classes.map((c) => `<option value="${c.id}">${IM.helpers.escapeHtml(c.name)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="st-code">O‘quvchi kodi</label>
              <input id="st-code" class="form-control" type="text" value="${Math.floor(105 + Math.random() * 800)}" required>
            </div>
          </div>
          <div id="st-error" class="form-error hidden"></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" onclick="IM.modal.close()">Bekor qilish</button>
        <button type="button" class="btn btn-primary" id="st-save-btn"><i class="fa-solid fa-floppy-disk"></i> Saqlash</button>
      `,
      onMount: () => {
        document.getElementById('st-save-btn').addEventListener('click', async () => {
          const firstName = document.getElementById('st-first').value.trim();
          const lastName = document.getElementById('st-last').value.trim();
          const classId = document.getElementById('st-class').value;
          const studentCode = document.getElementById('st-code').value.trim();

          const check = IM.validation.validateStudentInput({ firstName, lastName, classId, studentCode }, IM.state.get().db.students);
          const errEl = document.getElementById('st-error');
          if (!check.valid) {
            errEl.textContent = check.errors[0];
            errEl.classList.remove('hidden');
            return;
          }

          await IM.state.updateDB((d) => {
            d.students.push({
              id: IM.helpers.uid('student'),
              firstName,
              lastName,
              classId,
              studentCode,
              totalScore: 0,
              stars: 0,
              streak: 0,
              completedLessons: 0,
              isDemo: false
            });
          });
          IM.modal.close();
          IM.notifications.showToast("O'quvchi qo'shildi!", 'success');
          IM.router.navigate('students');
        });
      }
    });
  }

  function openImportModal() {
    const { db } = IM.state.get();
    IM.modal.open({
      title: 'CSV orqali o‘quvchilarni import qilish',
      bodyHtml: `
        <div class="form-group">
          <label class="form-label" for="imp-class">Qaysi sinfga qo‘shilsin?</label>
          <select id="imp-class" class="form-control">
            ${db.classes.map((c) => `<option value="${c.id}">${IM.helpers.escapeHtml(c.name)}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label" for="imp-text">CSV matn (Ism, Familiya, Kod — har bir qatorda bitta o‘quvchi)</label>
          <textarea id="imp-text" class="form-control" rows="5" placeholder="Dilshod, Rustamov, 110&#10;Malika, Tursunova, 111"></textarea>
        </div>
        <div id="imp-error" class="form-error hidden"></div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" onclick="IM.modal.close()">Bekor qilish</button>
        <button type="button" class="btn btn-primary" id="imp-run-btn"><i class="fa-solid fa-file-import"></i> Import qilish</button>
      `,
      onMount: () => {
        document.getElementById('imp-run-btn').addEventListener('click', async () => {
          const classId = document.getElementById('imp-class').value;
          const text = document.getElementById('imp-text').value;
          const { parsed, errors } = IM.validation.parseStudentsCSV(text, classId);
          const errEl = document.getElementById('imp-error');
          if (errors.length > 0 || parsed.length === 0) {
            errEl.textContent = errors[0] || "Hech bo'lmaganda 1 ta o'quvchi kiriting.";
            errEl.classList.remove('hidden');
            return;
          }

          await IM.state.updateDB((d) => {
            parsed.forEach((p) => {
              d.students.push({
                id: IM.helpers.uid('student'),
                ...p,
                totalScore: 0,
                stars: 0,
                streak: 0,
                completedLessons: 0,
                isDemo: false
              });
            });
          });
          IM.modal.close();
          IM.notifications.showToast(`${parsed.length} nafar o'quvchi import qilindi!`, 'success');
          IM.router.navigate('students');
        });
      }
    });
  }

  IM.teacherStudents = { renderStudents };
})(window);
