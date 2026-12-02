/**
 * router.js — Sahifalararo navigatsiya (SPA router).
 */
(function (RS) {
  'use strict';

  let currentRoute = 'home';
  let onRouteChange = null;

  function init(callback) {
    onRouteChange = callback;
    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      navigate(hash, false);
    });
    const initial = window.location.hash.replace('#', '') || 'home';
    navigate(initial, false);
  }

  function navigate(route, updateHash = true) {
    const allowed = ['home', 'levels', 'learn', 'results', 'settings'];
    currentRoute = allowed.includes(route) ? route : 'home';
    if (updateHash) {
      window.location.hash = currentRoute;
    }
    updateActiveNav();
    if (typeof onRouteChange === 'function') {
      onRouteChange(currentRoute);
    }
  }

  function updateActiveNav() {
    document.querySelectorAll('[data-route]').forEach((el) => {
      el.classList.toggle('active', el.dataset.route === currentRoute);
    });
  }

  function getCurrentRoute() {
    return currentRoute;
  }

  RS.Router = { init, navigate, getCurrentRoute };
})(window.RS = window.RS || {});
