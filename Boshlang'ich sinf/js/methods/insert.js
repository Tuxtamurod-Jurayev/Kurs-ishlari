(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function render(container) {
    const { db } = IM.state.get();
    const ins = db.methodBoards.insert;

    const counts = { V: 0, '+': 0, '-': 0, '?': 0 };
    ins.segments.forEach((s) => {
      if (counts[s.mark] !== undefined) counts[s.mark] += 1;
    });

    container.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <span class="badge badge-warning">4-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-highlighter" style="color:var(--warning);"></i> INSERT metodi</h2>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <span class="badge badge-success">V — Bilaman (${counts.V})</span>
          <span class="badge badge-primary">+ — Yangi ma’lumot (${counts['+']})</span>
          <span class="badge badge-danger">− — Avvalgi bilimimga zid (${counts['-']})</span>
          <span class="badge badge-warning">? — Savolim bor (${counts['?']})</span>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <h3 style="margin-bottom:14px;">${IM.helpers.escapeHtml(ins.title)}</h3>
        ${ins.segments
          .map(
            (seg) => `
          <div class="insert-segment">
            <span style="font-size:1rem;">${IM.helpers.escapeHtml(seg.text)}</span>
            <div class="insert-marks">
              <button type="button" class="insert-mark-btn ${seg.mark === 'V' ? 'active-V' : ''}" data-id="${seg.id}" data-mark="V" title="Bilaman">V</button>
              <button type="button" class="insert-mark-btn ${seg.mark === '+' ? 'active-plus' : ''}" data-id="${seg.id}" data-mark="+" title="Yangi ma'lumot">+</button>
              <button type="button" class="insert-mark-btn ${seg.mark === '-' ? 'active-minus' : ''}" data-id="${seg.id}" data-mark="-" title="Zid">−</button>
              <button type="button" class="insert-mark-btn ${seg.mark === '?' ? 'active-q' : ''}" data-id="${seg.id}" data-mark="?" title="Savol">?</button>
            </div>
          </div>
        `
          )
          .join('')}

        <form id="insert-add-form" style="display:flex;gap:10px;margin-top:16px;">
          <input id="insert-new-seg" class="form-control" type="text" placeholder="Yangi matematik qoida yoki jumla qo‘shish..." required>
          <button type="submit" class="btn btn-primary"><i class="fa-solid fa-plus"></i> Qo‘shish</button>
        </form>
      </div>
    `;

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    container.querySelectorAll('.insert-mark-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.id;
        const mark = btn.dataset.mark;
        await IM.state.updateDB((d) => {
          const target = d.methodBoards.insert.segments.find((s) => s.id === id);
          if (target) target.mark = mark;
        });
        render(container);
      });
    });

    document.getElementById('insert-add-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const text = document.getElementById('insert-new-seg').value.trim();
      if (!text) return;
      await IM.state.updateDB((d) => {
        d.methodBoards.insert.segments.push({ id: IM.helpers.uid('ins'), text, mark: '+' });
      });
      render(container);
    });
  }

  IM.methodInsert = { render };
})(window);
