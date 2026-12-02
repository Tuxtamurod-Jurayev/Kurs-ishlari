(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const { db } = IM.state.get();
    const bbb = db.methodBoards.bbb;

    const cols = [
      { key: 'know', title: 'Bilaman (B)', bg: 'var(--primary-light)', color: 'var(--primary)', placeholder: 'Avvaldan bilganingiz...' },
      { key: 'want', title: 'Bilishni xohlayman (B)', bg: 'var(--warning-light)', color: '#B45309', placeholder: 'Savolingizni yozing...' },
      { key: 'learned', title: 'Bilib oldim (B)', bg: 'var(--success-light)', color: 'var(--success)', placeholder: 'Darsda o‘rganganingiz...' }
    ];

    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-success">3-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-table-cells" style="color:var(--success);"></i> BBB Jadvali</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <strong>Mavzu:</strong>
          <input id="bbb-topic-input" class="form-control" type="text" value="${IM.helpers.escapeHtml(bbb.topic)}" style="flex:1;min-width:220px;">
          <button type="button" class="btn btn-primary btn-sm" id="bbb-save-topic"><i class="fa-solid fa-floppy-disk"></i> Saqlash</button>
        </div>
      </div>

      <div class="bbb-grid">
        ${cols
          .map(
            (col) => `
          <div class="bbb-col">
            <div class="bbb-col-header" style="background:${col.bg};color:${col.color};">${col.title}</div>
            <div style="display:flex;gap:6px;">
              <input id="bbb-input-${col.key}" class="form-control" type="text" placeholder="${col.placeholder}">
              <button type="button" class="btn btn-primary btn-icon bbb-add-btn" data-col="${col.key}" aria-label="Qo'shish">
                <i class="fa-solid fa-plus"></i>
              </button>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${(bbb[col.key] || [])
                .map(
                  (item, idx) => `
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 12px;background:var(--bg);border-radius:var(--radius-sm);border:1px solid var(--border);">
                  <span>${IM.helpers.escapeHtml(item)}</span>
                  <button type="button" class="btn btn-ghost btn-sm bbb-del-btn" data-col="${col.key}" data-idx="${idx}" aria-label="O'chirish" style="color:var(--danger);min-height:30px;padding:4px 8px;">
                    <i class="fa-solid fa-trash"></i>
                  </button>
                </div>
              `
                )
                .join('')}
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));
    document.getElementById('bbb-save-topic').addEventListener('click', async () => {
      const topic = document.getElementById('bbb-topic-input').value.trim();
      if (!topic) return;
      await IM.state.updateDB((d) => {
        d.methodBoards.bbb.topic = topic;
      });
      IM.notifications.showToast("BBB mavzusi saqlandi!", 'success');
    });

    container.querySelectorAll('.bbb-add-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const col = btn.dataset.col;
        const input = document.getElementById(`bbb-input-${col}`);
        const val = input.value.trim();
        if (!val) return;
        await IM.state.updateDB((d) => {
          d.methodBoards.bbb[col].push(val);
        });
        render(container);
      });
    });

    container.querySelectorAll('.bbb-del-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const col = btn.dataset.col;
        const idx = Number(btn.dataset.idx);
        await IM.state.updateDB((d) => {
          d.methodBoards.bbb[col].splice(idx, 1);
        });
        render(container);
      });
    });
  }

  IM.methodBBB = { render };
})(window);
