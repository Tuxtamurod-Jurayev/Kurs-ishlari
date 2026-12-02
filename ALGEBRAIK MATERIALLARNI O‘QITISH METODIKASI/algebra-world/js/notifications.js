window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Notifications = {
  show(message, type = 'info', duration = 3500) {
    const root = document.getElementById('toast-root');
    if (!root) return;

    const iconMap = {
      info: 'fa-circle-info',
      success: 'fa-circle-check',
      warning: 'fa-triangle-exclamation',
      error: 'fa-circle-xmark',
      achievement: 'fa-trophy'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
      <i class="fa-solid ${iconMap[type] || iconMap.info}"></i>
      <span>${window.AlgebraWorld.Helpers.escapeHTML(message)}</span>
    `;
    root.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(20px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, duration);
  }
};
