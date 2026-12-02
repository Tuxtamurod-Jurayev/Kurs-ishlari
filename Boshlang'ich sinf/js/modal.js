(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function open({ title, bodyHtml, footerHtml = '', large = false, onMount = null }) {
    const root = document.getElementById('modal-root');
    if (!root) return;

    root.innerHTML = `
      <div class="modal-backdrop" id="im-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="im-modal-title">
        <div class="modal-dialog ${large ? 'modal-lg' : ''}">
          <div class="modal-header">
            <h3 id="im-modal-title" style="margin:0;">${IM.helpers.escapeHtml(title)}</h3>
            <button type="button" class="btn btn-ghost btn-icon" id="im-modal-close" aria-label="Yopish">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div class="modal-body">${bodyHtml}</div>
          ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
        </div>
      </div>
    `;

    const closeBtn = document.getElementById('im-modal-close');
    const backdrop = document.getElementById('im-modal-backdrop');
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (backdrop) {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) close();
      });
    }
    if (onMount) onMount(root);
  }

  function close() {
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  IM.modal = { open, close };
})(window);
