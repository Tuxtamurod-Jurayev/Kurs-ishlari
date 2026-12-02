(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function renderAssignments(container) {
    const { db } = IM.state.get();

    container.innerHTML = `
      <div class="page-header">
        <div>
          <h1><i class="fa-solid fa-clipboard-list"></i> Topshiriqlar Konstruktori</h1>
          <p class="page-header-subtitle">Mustaqil topshiriqlar tuzish va matematik savollarni avtomatik generatsiya qilish</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-purple" id="btn-auto-gen">
            <i class="fa-solid fa-wand-magic-sparkles"></i> Avto-generatsiya
          </button>
          <button type="button" class="btn btn-primary" id="btn-create-task">
            <i class="fa-solid fa-plus"></i> Topshiriq yaratish
          </button>
        </div>
      </div>

      ${
        db.assignments.length === 0
          ? `<div class="state-box">
              <div class="state-box-icon"><i class="fa-solid fa-clipboard-list"></i></div>
              <h3>Topshiriqlar mavjud emas</h3>
            </div>`
          : `<div class="grid-2">
              ${db.assignments
                .map(
                  (t) => `
                  <div class="card card-hover" style="display:flex;flex-direction:column;gap:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span class="badge badge-primary">${IM.helpers.escapeHtml(t.topic || 'Matematika')}</span>
                      <div style="display:flex;gap:6px;">
                        <span class="badge badge-purple">${t.grade}-sinf</span>
                        <span class="badge ${t.difficulty === 'easy' ? 'badge-success' : t.difficulty === 'medium' ? 'badge-warning' : 'badge-danger'}">
                          ${t.difficulty === 'easy' ? 'Oson' : t.difficulty === 'medium' ? 'O‘rta' : 'Murakkab'}
                        </span>
                        <span class="badge badge-neutral">${t.points} ball</span>
                      </div>
                    </div>
                    <h3 style="margin:4px 0;">${IM.helpers.escapeHtml(t.question)}</h3>
                    ${
                      t.options && t.options.length
                        ? `<div style="display:flex;gap:8px;flex-wrap:wrap;">
                            ${t.options.map((o) => `<span class="badge ${String(o) === String(t.correctAnswer) ? 'badge-success' : 'badge-neutral'}">${IM.helpers.escapeHtml(o)}</span>`).join('')}
                          </div>`
                        : `<div style="font-size:0.88rem;">To‘g‘ri javob: <strong style="color:var(--success);">${IM.helpers.escapeHtml(t.correctAnswer)}</strong></div>`
                    }
                    <p style="font-size:0.84rem;color:var(--text-muted);margin:0;">
                      <i class="fa-solid fa-circle-info"></i> ${IM.helpers.escapeHtml(t.explanation || 'Izoh kiritilmagan')}
                    </p>
                    <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:auto;padding-top:10px;border-top:1px solid var(--border);">
                      <button type="button" class="btn btn-outline btn-sm btn-preview-task" data-id="${t.id}">
                        <i class="fa-solid fa-play"></i> Sinab ko‘rish
                      </button>
                      <button type="button" class="btn btn-outline btn-sm btn-del-task" data-id="${t.id}" aria-label="O'chirish">
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>`
      }
    `;

    document.getElementById('btn-create-task').addEventListener('click', openCreateTaskModal);
    document.getElementById('btn-auto-gen').addEventListener('click', openAutoGenModal);

    container.querySelectorAll('.btn-preview-task').forEach((btn) => {
      btn.addEventListener('click', () => {
        const task = db.assignments.find((t) => t.id === btn.dataset.id);
        if (!task) return;
        IM.quizEngine.renderQuizRunner(container, [task], {
          title: 'Topshiriqni sinash',
          onExit: () => renderAssignments(container)
        });
      });
    });

    container.querySelectorAll('.btn-del-task').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        await IM.state.updateDB((d) => {
          d.assignments = d.assignments.filter((t) => t.id !== id);
        });
        IM.notifications.showToast("Topshiriq o'chirildi.", 'info');
        renderAssignments(container);
      });
    });
  }

  function openCreateTaskModal() {
    const { db } = IM.state.get();
    IM.modal.open({
      title: 'Yangi topshiriq yaratish',
      large: true,
      bodyHtml: `
        <form id="task-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="tk-type">Topshiriq turi</label>
              <select id="tk-type" class="form-control">
                <option value="multiple-choice">Bir javobli test</option>
                <option value="numeric">Sonli javob</option>
                <option value="problem">Muammoli masala</option>
                <option value="open">Ochiq savol</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="tk-lesson">Darsga biriktirish</label>
              <select id="tk-lesson" class="form-control">
                ${db.lessons.map((l) => `<option value="${l.id}">${IM.helpers.escapeHtml(l.title)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="tk-question">Savol matni yoki matematik ifoda</label>
            <textarea id="tk-question" class="form-control" placeholder="Masalan: 345 + 155 nechaga teng?" required></textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="tk-options">Variantlar (vergul bilan, test uchun)</label>
              <input id="tk-options" class="form-control" type="text" placeholder="400, 450, 500, 550">
            </div>
            <div class="form-group">
              <label class="form-label" for="tk-correct">To‘g‘ri javob</label>
              <input id="tk-correct" class="form-control" type="text" placeholder="500" required>
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="tk-topic">Mavzu</label>
              <input id="tk-topic" class="form-control" type="text" value="Arifmetika">
            </div>
            <div class="form-group">
              <label class="form-label" for="tk-diff">Qiyinlik darajasi va ball</label>
              <div style="display:flex;gap:8px;">
                <select id="tk-diff" class="form-control">
                  <option value="easy">Oson</option>
                  <option value="medium">O‘rta</option>
                  <option value="hard">Murakkab</option>
                </select>
                <input id="tk-points" class="form-control" type="number" value="10" min="5" max="50" style="width:90px;">
              </div>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="tk-exp">Yechim izohi (o‘quvchiga yordam uchun)</label>
            <input id="tk-exp" class="form-control" type="text" placeholder="Masalan: 300+100=400, 45+55=100, jami 500.">
          </div>
          <div id="tk-error" class="form-error hidden"></div>
        </form>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" onclick="IM.modal.close()">Bekor qilish</button>
        <button type="button" class="btn btn-primary" id="tk-save-btn"><i class="fa-solid fa-floppy-disk"></i> Saqlash</button>
      `,
      onMount: () => {
        document.getElementById('tk-save-btn').addEventListener('click', async () => {
          const type = document.getElementById('tk-type').value;
          const lessonId = document.getElementById('tk-lesson').value;
          const question = document.getElementById('tk-question').value.trim();
          const optionsRaw = document.getElementById('tk-options').value;
          const options = optionsRaw ? optionsRaw.split(',').map((s) => s.trim()).filter(Boolean) : [];
          const correctAnswer = document.getElementById('tk-correct').value.trim();
          const topic = document.getElementById('tk-topic').value.trim() || 'Matematika';
          const difficulty = document.getElementById('tk-diff').value;
          const points = Number(document.getElementById('tk-points').value) || 10;
          const explanation = document.getElementById('tk-exp').value.trim();

          const errEl = document.getElementById('tk-error');
          if (!question || !correctAnswer) {
            errEl.textContent = "Savol matni va to'g'ri javob kiritilishi shart.";
            errEl.classList.remove('hidden');
            return;
          }

          await IM.state.updateDB((d) => {
            d.assignments.unshift({
              id: IM.helpers.uid('task'),
              lessonId,
              type,
              question,
              options,
              correctAnswer,
              explanation,
              points,
              difficulty,
              grade: 3,
              topic,
              methodId: 'quiz',
              timeLimit: 60,
              isDemo: false
            });
          });
          IM.modal.close();
          IM.notifications.showToast("Topshiriq saqlandi!", 'success');
          IM.router.navigate('assignments');
        });
      }
    });
  }

  function openAutoGenModal() {
    IM.modal.open({
      title: 'Matematik savollarni avtomatik yaratish',
      bodyHtml: `
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="gen-topic">Amal turi</label>
            <select id="gen-topic" class="form-control">
              <option value="addition">Qo‘shish (+)</option>
              <option value="subtraction">Ayirish (−)</option>
              <option value="multiplication">Ko‘paytirish (×)</option>
              <option value="division">Bo‘lish (÷)</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="gen-diff">Qiyinlik darajasi</label>
            <select id="gen-diff" class="form-control">
              <option value="easy">Oson (1–2-sinf)</option>
              <option value="medium">O‘rta (2–3-sinf)</option>
              <option value="hard">Murakkab (3–4-sinf)</option>
            </select>
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="gen-grade">Sinf</label>
            <select id="gen-grade" class="form-control">
              ${[1, 2, 3, 4].map((g) => `<option value="${g}" ${g === 3 ? 'selected' : ''}>${g}-sinf</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="gen-count">Savollar soni</label>
            <input id="gen-count" class="form-control" type="number" value="5" min="1" max="15">
          </div>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" onclick="IM.modal.close()">Bekor qilish</button>
        <button type="button" class="btn btn-purple" id="gen-run-btn"><i class="fa-solid fa-wand-magic-sparkles"></i> Yaratish</button>
      `,
      onMount: () => {
        document.getElementById('gen-run-btn').addEventListener('click', async () => {
          const topic = document.getElementById('gen-topic').value;
          const difficulty = document.getElementById('gen-diff').value;
          const grade = Number(document.getElementById('gen-grade').value);
          const count = Math.min(15, Math.max(1, Number(document.getElementById('gen-count').value) || 5));

          const generated = IM.questionGenerator.generateSet({ topic, difficulty, grade }, count);
          await IM.state.updateDB((d) => {
            d.assignments.unshift(...generated);
          });
          IM.modal.close();
          IM.notifications.showToast(`${generated.length} ta matematik savol yaratildi!`, 'success');
          IM.router.navigate('assignments');
        });
      }
    });
  }

  IM.teacherAssignments = { renderAssignments };
})(window);
