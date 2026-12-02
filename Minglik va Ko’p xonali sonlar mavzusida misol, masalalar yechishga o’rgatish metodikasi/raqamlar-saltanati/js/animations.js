/**
 * animations.js — UI animatsiyalar va bildirishnomalar (toast).
 * prefers-reduced-motion va foydalanuvchi sozlamalarini hisobga oladi.
 */
(function (RS) {
  'use strict';

  let animationsEnabled = true;

  function setEnabled(val) {
    animationsEnabled = Boolean(val);
    document.body.classList.toggle('no-animations', !animationsEnabled);
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function trigger(el, className, durationMs = 450) {
    if (!el || !animationsEnabled || prefersReducedMotion()) return;
    el.classList.remove(className);
    void el.offsetWidth; // reflow
    el.classList.add(className);
    window.setTimeout(() => el.classList.remove(className), durationMs);
  }

  function showToast(message, type = 'info', iconClass = 'fa-solid fa-circle-info') {
    const root = document.getElementById('toast-root');
    if (!root) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type} anim-pop`;
    toast.innerHTML = `<i class="${iconClass}"></i><span></span>`;
    toast.querySelector('span').textContent = message;

    root.appendChild(toast);
    window.setTimeout(() => {
      toast.remove();
    }, 2800);
  }

  RS.Animations = { setEnabled, trigger, showToast };
})(window.RS = window.RS || {});
