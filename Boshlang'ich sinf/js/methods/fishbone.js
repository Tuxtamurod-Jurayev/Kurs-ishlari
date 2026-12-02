(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const { db } = IM.state.get();
    const fb = db.methodBoards.fishbone;

    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-danger">5-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-fish" style="color:var(--danger);"></i> Baliq skeleti (Ishikawa)</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <strong>Asosiy muammo:</strong>
          <input id="fb-problem-input" class="form-control" type="text" value="${IM.helpers.escapeHtml(fb.problem)}" style="flex:1;min-width:220px;">
          <button type="button" class="btn btn-primary btn-sm" id="fb-save-problem"><i class="fa-solid fa-floppy-disk"></i> Saqlash</button>
        </div>
      </div>

      <div class="fishbone-board">
        <div class="fishbone-grid">
          <div>
            <h3 style="color:var(--danger);margin-bottom:10px;">Sabablar</h3>
            ${fb.causes
              .map(
                (c, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--danger-light);border-radius:var(--radius-sm);margin-bottom:8px;">
                <span>${IM.helpers.escapeHtml(c)}</span>
                <button type="button" class="btn btn-ghost btn-sm fb-del-cause" data-idx="${i}" style="color:var(--danger);min-height:28px;padding:2px 6px;"><i class="fa-solid fa-xmark"></i></button>
              </div>
            `
              )
              .join('')}
            <div style="display:flex;gap:6px;margin-top:8px;">
              <input id="fb-new-cause" class="form-control" type="text" placeholder="Yangi sabab...">
              <button type="button" class="btn btn-danger btn-sm" id="fb-add-cause"><i class="fa-solid fa-plus"></i></button>
            </div>
          </div>

          <div>
            <h3 style="color:var(--success);margin-bottom:10px;">Yechimlar</h3>
            ${fb.solutions
              .map(
                (s, i) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;background:var(--success-light);border-radius:var(--radius-sm);margin-bottom:8px;">
                <span>${IM.helpers.escapeHtml(s)}</span>
                <button type="button" class="btn btn-ghost btn-sm fb-del-sol" data-idx="${i}" style="color:var(--danger);min-height:28px;padding:2px 6px;"><i class="fa-solid fa-xmark"></i></button>
              </div>
            `
              )
              .join('')}
            <div style="display:flex;gap:6px;margin-top:8px;">
              <input id="fb-new-sol" class="form-control" type="text" placeholder="Yangi yechim...">
              <button type="button" class="btn btn-success btn-sm" id="fb-add-sol"><i class="fa-solid fa-plus"></i></button>
            </div>
          </div>

          <div>
            <div class="fishbone-head">
              <div style="font-size:0.75rem;opacity:0.85;margin-bottom:4px;">MUAMMO</div>
              ${IM.helpers.escapeHtml(fb.problem)}
            </div>
          </div>
        </div>
        <div class="fishbone-spine"></div>
      </div>
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    document.getElementById('fb-save-problem').addEventListener('click', async () => {
      const val = document.getElementById('fb-problem-input').value.trim();
      if (!val) return;
      await IM.state.updateDB((d) => { d.methodBoards.fishbone.problem = val; });
      IM.notifications.showToast("Muammo saqlandi!", 'success');
      render(container);
    });

    document.getElementById('fb-add-cause').addEventListener('click', async () => {
      const val = document.getElementById('fb-new-cause').value.trim();
      if (!val) return;
      await IM.state.updateDB((d) => { d.methodBoards.fishbone.causes.push(val); });
      render(container);
    });

    document.getElementById('fb-add-sol').addEventListener('click', async () => {
      const val = document.getElementById('fb-new-sol').value.trim();
      if (!val) return;
      await IM.state.updateDB((d) => { d.methodBoards.fishbone.solutions.push(val); });
      render(container);
    });

    container.querySelectorAll('.fb-del-cause').forEach((b) => {
      b.addEventListener('click', async () => {
        const idx = Number(b.dataset.idx);
        await IM.state.updateDB((d) => { d.methodBoards.fishbone.causes.splice(idx, 1); });
        render(container);
      });
    });

    container.querySelectorAll('.fb-del-sol').forEach((b) => {
      b.addEventListener('click', async () => {
        const idx = Number(b.dataset.idx);
        await IM.state.updateDB((d) => { d.methodBoards.fishbone.solutions.splice(idx, 1); });
        render(container);
      });
    });
  }

  IM.methodFishbone = { render };
})(window);
