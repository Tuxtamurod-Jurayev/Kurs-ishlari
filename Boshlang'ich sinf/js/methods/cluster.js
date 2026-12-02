(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});
  let linkSourceId = null;

  function render(container) {
    const { db } = IM.state.get();
    const cluster = db.methodBoards.cluster;

    container.innerHTML = `
      <div class="card" style="margin-bottom:16px;">
        <div class="card-header">
          <div>
            <span class="badge badge-purple">2-metod</span>
            <h2 style="margin:6px 0 0;"><i class="fa-solid fa-diagram-project" style="color:var(--purple);"></i> Klaster konstruktori</h2>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-success btn-sm" id="cl-export-png"><i class="fa-solid fa-file-export"></i> PNG eksport</button>
            <button type="button" class="btn btn-outline btn-sm" id="method-back-btn"><i class="fa-solid fa-arrow-left"></i> Metodlar</button>
          </div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <input id="cl-new-label" class="form-control" type="text" placeholder="Yangi tushuncha nomi (masalan: Romb)" style="flex:1;min-width:180px;">
          <input id="cl-new-color" type="color" value="#4361EE" title="Blok rangi" style="width:48px;height:44px;border:1px solid var(--border);border-radius:var(--radius-sm);cursor:pointer;">
          <button type="button" class="btn btn-primary btn-sm" id="cl-add-node"><i class="fa-solid fa-plus"></i> Blok qo‘shish</button>
          <span style="font-size:0.82rem;color:var(--text-muted);">
            <i class="fa-solid fa-circle-info"></i> Bloklarni sudrab joylashtiring. Bog‘lash uchun "Bog‘lash" tugmasini bosing.
          </span>
        </div>
      </div>

      <div class="cluster-canvas-wrap" id="cluster-canvas">
        <svg class="cluster-svg-lines" id="cluster-svg"></svg>
        ${cluster.nodes
          .map(
            (n) => `
          <div class="cluster-node ${n.isCenter ? 'center-node' : ''} ${linkSourceId === n.id ? 'selected-for-link' : ''}"
               data-id="${n.id}"
               style="left:${n.x}px;top:${n.y}px;${!n.isCenter ? `border-color:${n.color};` : ''}">
            <div style="margin-bottom:6px;">${IM.helpers.escapeHtml(n.label)}</div>
            <div style="display:flex;justify-content:center;gap:4px;">
              <button type="button" class="btn btn-ghost btn-sm cl-link-btn" data-id="${n.id}" title="Bog'lash" style="min-height:28px;padding:2px 6px;font-size:0.75rem;${n.isCenter ? 'color:#fff;' : ''}">
                <i class="fa-solid fa-link"></i>
              </button>
              ${
                !n.isCenter
                  ? `<button type="button" class="btn btn-ghost btn-sm cl-del-btn" data-id="${n.id}" title="O'chirish" style="min-height:28px;padding:2px 6px;font-size:0.75rem;color:var(--danger);">
                      <i class="fa-solid fa-trash"></i>
                    </button>`
                  : ''
              }
            </div>
          </div>
        `
          )
          .join('')}
      </div>
    `;

    drawLines();

    document.getElementById('method-back-btn').addEventListener('click', () => IM.methodsHub.renderHub(container));

    document.getElementById('cl-add-node').addEventListener('click', async () => {
      const label = document.getElementById('cl-new-label').value.trim();
      const color = document.getElementById('cl-new-color').value;
      if (!label) return;
      await IM.state.updateDB((d) => {
        const id = IM.helpers.uid('c');
        d.methodBoards.cluster.nodes.push({
          id,
          label,
          x: 120 + Math.floor(Math.random() * 280),
          y: 80 + Math.floor(Math.random() * 260),
          color,
          isCenter: false
        });
        d.methodBoards.cluster.links.push({ from: 'c_center', to: id });
      });
      render(container);
    });

    container.querySelectorAll('.cl-link-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        if (!linkSourceId) {
          linkSourceId = id;
          IM.notifications.showToast("Endi bog'lanadigan ikkinchi blokni tanlang.", 'info');
          render(container);
        } else if (linkSourceId === id) {
          linkSourceId = null;
          render(container);
        } else {
          const from = linkSourceId;
          linkSourceId = null;
          await IM.state.updateDB((d) => {
            const exists = d.methodBoards.cluster.links.some(
              (l) => (l.from === from && l.to === id) || (l.from === id && l.to === from)
            );
            if (!exists) d.methodBoards.cluster.links.push({ from, to: id });
          });
          render(container);
        }
      });
    });

    container.querySelectorAll('.cl-del-btn').forEach((btn) => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        const id = btn.dataset.id;
        await IM.state.updateDB((d) => {
          d.methodBoards.cluster.nodes = d.methodBoards.cluster.nodes.filter((n) => n.id !== id);
          d.methodBoards.cluster.links = d.methodBoards.cluster.links.filter((l) => l.from !== id && l.to !== id);
        });
        render(container);
      });
    });

    // Drag & drop (Pointer Events for Mouse + Touch)
    const canvas = document.getElementById('cluster-canvas');
    canvas.querySelectorAll('.cluster-node').forEach((nodeEl) => {
      let dragging = false;
      let startX = 0, startY = 0, origX = 0, origY = 0;

      nodeEl.addEventListener('pointerdown', (e) => {
        if (e.target.closest('button')) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        origX = parseFloat(nodeEl.style.left) || 0;
        origY = parseFloat(nodeEl.style.top) || 0;
        nodeEl.setPointerCapture(e.pointerId);
      });

      nodeEl.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const rect = canvas.getBoundingClientRect();
        const nx = Math.max(8, Math.min(rect.width - nodeEl.offsetWidth - 8, origX + (e.clientX - startX)));
        const ny = Math.max(8, Math.min(rect.height - nodeEl.offsetHeight - 8, origY + (e.clientY - startY)));
        nodeEl.style.left = `${nx}px`;
        nodeEl.style.top = `${ny}px`;
        const nodeObj = cluster.nodes.find((n) => n.id === nodeEl.dataset.id);
        if (nodeObj) {
          nodeObj.x = nx;
          nodeObj.y = ny;
        }
        drawLines();
      });

      nodeEl.addEventListener('pointerup', async () => {
        if (!dragging) return;
        dragging = false;
        const nx = parseFloat(nodeEl.style.left) || 0;
        const ny = parseFloat(nodeEl.style.top) || 0;
        await IM.state.updateDB((d) => {
          const target = d.methodBoards.cluster.nodes.find((n) => n.id === nodeEl.dataset.id);
          if (target) {
            target.x = nx;
            target.y = ny;
          }
        });
      });
    });

    document.getElementById('cl-export-png').addEventListener('click', () => exportClusterPNG(cluster));
  }

  function drawLines() {
    const svg = document.getElementById('cluster-svg');
    const canvas = document.getElementById('cluster-canvas');
    if (!svg || !canvas) return;
    const { cluster } = IM.state.get().db.methodBoards;
    const linesHtml = cluster.links
      .map((l) => {
        const aEl = canvas.querySelector(`[data-id="${l.from}"]`);
        const bEl = canvas.querySelector(`[data-id="${l.to}"]`);
        if (!aEl || !bEl) return '';
        const x1 = (parseFloat(aEl.style.left) || 0) + aEl.offsetWidth / 2;
        const y1 = (parseFloat(aEl.style.top) || 0) + aEl.offsetHeight / 2;
        const x2 = (parseFloat(bEl.style.left) || 0) + bEl.offsetWidth / 2;
        const y2 = (parseFloat(bEl.style.top) || 0) + bEl.offsetHeight / 2;
        return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="5,4" />`;
      })
      .join('');
    svg.innerHTML = linesHtml;
  }

  function exportClusterPNG(cluster) {
    const c = document.createElement('canvas');
    c.width = 900;
    c.height = 560;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 2.5;
    cluster.links.forEach((l) => {
      const a = cluster.nodes.find((n) => n.id === l.from);
      const b = cluster.nodes.find((n) => n.id === l.to);
      if (a && b) {
        ctx.beginPath();
        ctx.moveTo(a.x + 75, a.y + 25);
        ctx.lineTo(b.x + 75, b.y + 25);
        ctx.stroke();
      }
    });

    cluster.nodes.forEach((n) => {
      ctx.fillStyle = n.isCenter ? '#4361EE' : '#FFFFFF';
      ctx.strokeStyle = n.color || '#4361EE';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(n.x, n.y, 160, 52, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = n.isCenter ? '#FFFFFF' : '#172033';
      ctx.font = 'bold 14px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(n.label, n.x + 80, n.y + 31);
    });

    const link = document.createElement('a');
    link.download = `klaster-${new Date().toISOString().slice(0, 10)}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
    IM.notifications.showToast("Klaster PNG formatida yuklab olindi!", 'success');
  }

  IM.methodCluster = { render };
})(window);
