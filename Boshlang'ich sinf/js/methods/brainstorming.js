(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const { db, session } = IM.state.get();
    const board = db.methodBoards.brainstorming;
    const isTeacher = session?.role === 'teacher';

    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-primary">1-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-brain" style="color:var(--primary);"></i> Aqliy hujum</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>
        <div style="padding:16px;background:var(--primary-light);border-radius:var(--radius-md);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
          <div>
            <div style="font-size:0.8rem;color:var(--primary);font-weight:700;">MUAMMOLI SAVOL / MAVZU:</div>
            <h3 style="margin:2px 0 0;">${IM.helpers.escapeHtml(board.topic)}</h3>
          </div>
          ${isTeacher ? `<button type="button" class="btn btn-outline btn-sm" id="bs-edit-topic"><i class="fa-solid fa-pen-to-square"></i> Mavzuni o‘zgartirish</button>` : ''}
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <form id="bs-add-form" style="display:flex;gap:10px;flex-wrap:wrap;">
          <input id="bs-idea-input" class="form-control" type="text" placeholder="Fikringizni yozing (masalan: 600 + 400 = 1000)..." style="flex:1;min-width:220px;" required>
          <select id="bs-group-select" class="form-control" style="width:auto;">
            <option value="Qo‘shish">Qo‘shish</option>
            <option value="Ayirish">Ayirish</option>
            <option value="Ko‘paytirish">Ko‘paytirish</option>
            <option value="Boshqa">Boshqa usul</option>
          </select>
          <button type="submit" class="btn btn-primary"><i class="fa-solid fa-plus"></i> Fikr qo‘shish</button>
        </form>
      </div>

      <div class="idea-grid" style="margin-bottom:18px;">
        ${board.ideas
          .map(
            (idea) => `
          <div class="idea-card ${idea.approved ? 'approved' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-neutral">${IM.helpers.escapeHtml(idea.group)}</span>
              <span style="font-size:0.78rem;color:var(--text-muted);">${IM.helpers.escapeHtml(idea.author)}</span>
            </div>
            <div style="font-size:1.05rem;font-weight:700;">${IM.helpers.escapeHtml(idea.text)}</div>
            ${
              isTeacher
                ? `<div style="display:flex;gap:6px;margin-top:auto;">
                    <button type="button" class="btn btn-sm ${idea.approved ? 'btn-success' : 'btn-outline'} bs-approve" data-id="${idea.id}">
                      <i class="fa-solid fa-circle-check"></i> ${idea.approved ? 'Tasdiqlangan' : 'Tasdiqlash'}
                    </button>
                    <button type="button" class="btn btn-sm btn-outline bs-del" data-id="${idea.id}" aria-label="O'chirish">
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </div>`
                : ''
            }
          </div>
        `
          )
          .join('')}
      </div>

      <div class="card">
        <h3 class="card-title" style="margin-bottom:10px;"><i class="fa-solid fa-circle-check" style="color:var(--success);"></i> Umumiy xulosa</h3>
        ${
          isTeacher
            ? `<div style="display:flex;gap:10px;flex-wrap:wrap;">
                <input id="bs-conclusion-input" class="form-control" type="text" value="${IM.helpers.escapeHtml(board.conclusion || '')}" style="flex:1;">
                <button type="button" class="btn btn-success" id="bs-save-conclusion"><i class="fa-solid fa-floppy-disk"></i> Saqlash</button>
              </div>`
            : `<p style="margin:0;">${IM.helpers.escapeHtml(board.conclusion || 'Xulosa hali kiritilmagan.')}</p>`
        }
      </div>
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    document.getElementById('bs-add-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = document.getElementById('bs-idea-input').value.trim();
      const group = document.getElementById('bs-group-select').value;
      if (!text) return;
      await IM.state.updateDB((d) => {
        d.methodBoards.brainstorming.ideas.push({
          id: IM.helpers.uid('idea'),
          author: session?.name || 'O‘quvchi',
          text,
          group,
          approved: isTeacher
        });
      });
      IM.helpers.playSound('success');
      IM.notifications.showToast("Fikr qo'shildi!", 'success');
      render(container);
    });

    if (isTeacher) {
      document.getElementById('bs-edit-topic').addEventListener('click', () => {
        const next = prompt("Yangi mavzuni kiriting:", board.topic);
        if (next && next.trim()) {
          IM.state.updateDB((d) => {
            d.methodBoards.brainstorming.topic = next.trim();
          }).then(() => render(container));
        }
      });

      container.querySelectorAll('.bs-approve').forEach((btn) => {
        btn.addEventListener('click', async () => {
          await IM.state.updateDB((d) => {
            const target = d.methodBoards.brainstorming.ideas.find((i) => i.id === btn.dataset.id);
            if (target) target.approved = !target.approved;
          });
          render(container);
        });
      });

      container.querySelectorAll('.bs-del').forEach((btn) => {
        btn.addEventListener('click', async () => {
          await IM.state.updateDB((d) => {
            d.methodBoards.brainstorming.ideas = d.methodBoards.brainstorming.ideas.filter((i) => i.id !== btn.dataset.id);
          });
          render(container);
        });
      });

      document.getElementById('bs-save-conclusion').addEventListener('click', async () => {
        const val = document.getElementById('bs-conclusion-input').value.trim();
        await IM.state.updateDB((d) => {
          d.methodBoards.brainstorming.conclusion = val;
        });
        IM.notifications.showToast("Xulosa saqlandi!", 'success');
      });
    }
  }

  IM.methodBrainstorming = { render };
})(window);
