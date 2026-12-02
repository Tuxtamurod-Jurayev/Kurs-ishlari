(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderClasses(container) {
    const { db } = IM.state.get();

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-school"></i> Sinflar</h1>
          <p class="page-header-subtitle">1–4-sinflarni boshqarish va sinf kodlarini yaratish</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-create-class">
          <i class="fa-solid fa-plus"></i> Sinf yaratish
        </button>
      </div>

      ${
        db.classes.length === 0
          ? `<div class="state-box">
              <div class="state-box-icon"><i class="fa-solid fa-school"></i></div>
              <h3>Hali sinflar yaratilmagan</h3>
              <p class="page-header-subtitle">Yangi sinf yaratish uchun yuqoridagi tugmani bosing.</p>
            </div>`
          : `<div class="grid-3">
              ${db.classes
                .map((cls) => {
                  const count = db.students.filter((s) => s.classId === cls.id).length;
                  return `
                    <div class="card card-hover class-card">
                      <div style="display:flex;justify-content:space-between;align-items:center;">
                        <span class="badge badge-purple">${cls.grade}-sinf</span>
                        <span class="class-code-pill">${IM.helpers.escapeHtml(cls.code)}</span>
                      </div>
                      <h3 style="margin:4px 0 0;">${IM.helpers.escapeHtml(cls.name)}</h3>
                      <p style="font-size:0.88rem;color:var(--text-muted);margin:0;">${IM.helpers.escapeHtml(cls.description || 'Tavsif kiritilmagan')}</p>
                      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:12px;border-top:1px solid var(--border);">
                        <span style="font-size:0.88rem;font-weight:600;"><i class="fa-solid fa-users"></i> ${count} o‘quvchi</span>
                        <div style="display:flex;gap:6px;">
                          <button type="button" class="btn btn-outline btn-sm btn-edit-class" data-id="${cls.id}" aria-label="Sinfni tahrirlash">
                            <i class="fa-solid fa-pen-to-square"></i>
                          </button>
                          <button type="button" class="btn btn-outline btn-sm btn-del-class" data-id="${cls.id}" aria-label="Sinfni o'chirish">
                            <i class="fa-solid fa-trash"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>`
      }
    `;

    document.getElementById('btn-create-class').addEventListener('click', () => openClassModal());

    container.querySelectorAll('.btn-edit-class').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cls = db.classes.find((c) => c.id === btn.dataset.id);
        if (cls) openClassModal(cls);
      });
    });

    container.querySelectorAll('.btn-del-class').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        await IM.state.updateDB((d) => {
          d.classes = d.classes.filter((c) => c.id !== id);
        });
        IM.notifications.showToast("Sinf o'chirildi.", 'info');
        renderClasses(container);
      });
    });
  }

  function openClassModal(existing = null) {
    const isEdit = Boolean(existing);
    IM.modal.open({
      title: isEdit ? 'Sinfni tahrirlash' : 'Yangi sinf yaratish',
      bodyHtml: `
        <form id="class-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="cls-name">Sinf nomi</label>
              <input id="cls-name" class="form-control" type="text" placeholder="Masalan: 3-A sinf" value="${IM.helpers.escapeHtml(existing?.name || '')}" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="cls-grade">Sinf raqami</label>
              <select id="cls-grade" class="form-control">
                ${[1, 2, 3, 4].map((g) => `<option value="${g}" ${Number(existing?.grade) === g ? 'selected' : ''}>${g}-sinf</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="cls-code">Sinf kodi (o‘quvchilar kirishi uchun)</label>
            <input id="cls-code" class="form-control" type="text" placeholder="Masalan: MATH3A" value="${IM.helpers.escapeHtml(existing?.code || `MATH${Math.floor(10 + Math.random() * 89)}`)}" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="cls-desc">Sinf tavsifi</label>
            <textarea id="cls-desc" class="form-control" placeholder="Qisqacha izoh...">${IM.helpers.escapeHtml(existing?.description || '')}</textarea>
          </div>
          <div id="cls-error" class="form-error hidden"></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" onclick="IM.modal.close()">Bekor qilish</button>
        <button type="button" class="btn btn-primary" id="cls-save-btn"><i class="fa-solid fa-floppy-disk"></i> Saqlash</button>
      `,
      onMount: () => {
        document.getElementById('cls-save-btn').addEventListener('click', async () => {
          const name = document.getElementById('cls-name').value.trim();
          const grade = Number(document.getElementById('cls-grade').value);
          const code = document.getElementById('cls-code').value.trim().toUpperCase();
          const description = document.getElementById('cls-desc').value.trim();
          const { db } = IM.state.get();

          const check = IM.validation.validateClassInput({ name, grade, code }, db.classes, existing?.id);
          const errEl = document.getElementById('cls-error');
          if (!check.valid) {
            errEl.textContent = check.errors[0];
            errEl.classList.remove('hidden');
            return;
          }

          await IM.state.updateDB((d) => {
            if (isEdit) {
              const target = d.classes.find((c) => c.id === existing.id);
              if (target) Object.assign(target, { name, grade, code, description });
            } else {
              d.classes.push({ id: IM.helpers.uid('class'), name, grade, code, description, isDemo: false });
            }
          });
          IM.modal.close();
          IM.notifications.showToast(isEdit ? 'Sinf yangilandi!' : 'Yangi sinf yaratildi!', 'success');
          IM.router.navigate('classes');
        });
      }
    });
  }

  IM.teacherClasses = { renderClasses };
})(window);
