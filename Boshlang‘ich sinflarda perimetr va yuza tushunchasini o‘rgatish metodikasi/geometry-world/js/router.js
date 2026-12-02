window.GW = window.GW || {};

GW.router = {
  go(route) {
    GW.state.route = route;
    GW.helpers.$$('.screen').forEach((s) => { s.hidden = true; });

    const target = document.getElementById(`screen-${route}`);
    if (target) target.hidden = false;

    const bottomNav = document.getElementById('bottom-nav');
    if (bottomNav) {
      bottomNav.hidden = (route === 'menu' || route === 'gameplay');
      GW.helpers.$$('.bottom-nav__item').forEach((btn) => {
        btn.classList.toggle('bottom-nav__item--active', btn.dataset.route === route);
      });
    }

    if (route === 'menu') GW.app.renderMenu();
    if (route === 'map') GW.app.renderWorldMap();
    if (route === 'practice') GW.app.renderPracticeHub();
    if (route === 'achievements') GW.achievements.renderScreen();
  },

  openModal(modalId) {
    const backdrop = document.getElementById('modal-backdrop');
    const modal = document.getElementById(modalId);
    if (backdrop) backdrop.hidden = false;
    if (modal) modal.hidden = false;
  },

  closeAllModals() {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.hidden = true;
    GW.helpers.$$('.modal').forEach((m) => { m.hidden = true; });
  }
};
