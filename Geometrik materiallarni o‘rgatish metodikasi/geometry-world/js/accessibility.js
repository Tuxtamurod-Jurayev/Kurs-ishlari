/**
 * Kirish qulayligi (Accessibility) yordamchilari
 */

export function applyMotionPreference(reduced) {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('reduce-motion', Boolean(reduced));
}

export function showToast(message, duration = 2600) {
  if (typeof document === 'undefined') return;
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast anim-pop-in';
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => el.remove(), duration);
}

export function openModal({ title, icon = 'fa-circle-info', bodyHtml, buttons = [] }) {
  const root = document.getElementById('modal-root');
  if (!root) return;

  root.innerHTML = `
    <div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title-text">
      <div class="modal-header">
        <h2 id="modal-title-text" class="modal-title">
          <i class="fa-solid ${icon}" aria-hidden="true"></i>
          <span>${title}</span>
        </h2>
        <button type="button" class="icon-btn" id="modal-close-x" aria-label="Oynani yopish">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>
      <div class="modal-body">${bodyHtml}</div>
      <div class="modal-footer" id="modal-footer-btns"></div>
    </div>
  `;

  const footer = root.querySelector('#modal-footer-btns');
  buttons.forEach((btnCfg) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn ${btnCfg.variant || 'btn-primary'}`;
    btn.innerHTML = btnCfg.icon
      ? `<i class="fa-solid ${btnCfg.icon}" aria-hidden="true"></i><span>${btnCfg.label}</span>`
      : `<span>${btnCfg.label}</span>`;
    btn.addEventListener('click', () => {
      if (btnCfg.onClick) btnCfg.onClick();
      if (btnCfg.closeOnClick !== false) closeModal();
    });
    footer.appendChild(btn);
  });

  root.querySelector('#modal-close-x')?.addEventListener('click', closeModal);
  root.classList.add('is-open');
  root.setAttribute('aria-hidden', 'false');
}

export function closeModal() {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.classList.remove('is-open');
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '';
}
