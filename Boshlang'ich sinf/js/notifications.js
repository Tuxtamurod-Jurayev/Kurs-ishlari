(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  function showToast(message, type = 'info', duration = 3400) {
    const root = document.getElementById('toast-root');
    if (!root) return;
    const iconMap = {
      success: 'fa-circle-check',
      error: 'fa-circle-xmark',
      warning: 'fa-triangle-exclamation',
      info: 'fa-circle-info'
    };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${iconMap[type] || iconMap.info}"></i>
      <span>${IM.helpers.escapeHtml(message)}</span>
    `;
    root.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 200ms ease';
      setTimeout(() => toast.remove(), 220);
    }, duration);
  }

  function addNotification(text) {
    const current = IM.state.get().notifications || [];
    IM.state.set({
      notifications: [{ id: IM.helpers.uid('notif'), text, time: 'Hozir', read: false }, ...current].slice(0, 15)
    });
  }

  IM.notifications = { showToast, addNotification };
})(window);
