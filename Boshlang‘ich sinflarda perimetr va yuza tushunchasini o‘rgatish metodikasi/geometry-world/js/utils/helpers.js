window.GW = window.GW || {};

GW.helpers = {
  $(selector, root = document) {
    return root.querySelector(selector);
  },

  $$(selector, root = document) {
    return Array.from(root.querySelectorAll(selector));
  },

  el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, val]) => {
      if (key === 'className') node.className = val;
      else if (key === 'html') node.innerHTML = val;
      else if (key === 'text') node.textContent = val;
      else if (key.startsWith('on') && typeof val === 'function') {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        node.setAttribute(key, val);
      }
    });
    children.forEach((child) => {
      if (typeof child === 'string') node.appendChild(document.createTextNode(child));
      else if (child instanceof Node) node.appendChild(child);
    });
    return node;
  },

  toast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const icon = type === 'success' ? 'fa-circle-check'
      : type === 'reward' ? 'fa-trophy'
      : type === 'warn' ? 'fa-triangle-exclamation'
      : 'fa-circle-info';
    const toast = this.el('div', {
      className: `toast toast--${type}`,
      html: `<i class="fa-solid ${icon}"></i><span>${message}</span>`
    });
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 250);
    }, 3000);
  }
};
