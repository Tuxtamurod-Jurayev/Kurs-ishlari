(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});

  async function init() {
    const db = await IM.database.init();
    const session = IM.storage.getSession();
    IM.state.set({ db, session });

    const backdrop = document.getElementById('sidebar-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', IM.router.closeMobileSidebar);
    }

    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
      navigator.serviceWorker.register('./service-worker.js').catch(() => {});
    }

    if (session) {
      showShell();
    } else {
      showAuth();
    }
  }

  function showAuth() {
    document.getElementById('app-shell')?.classList.add('hidden');
    const authEl = document.getElementById('auth-view');
    if (authEl) {
      authEl.classList.remove('hidden');
      IM.auth.renderAuthView();
    }
  }

  function showShell() {
    document.getElementById('auth-view')?.classList.add('hidden');
    document.getElementById('app-shell')?.classList.remove('hidden');
    IM.router.navigate(IM.state.get().currentRoute || 'dashboard');
  }

  IM.app = { init, showAuth, showShell };

  document.addEventListener('DOMContentLoaded', init);
})(window);
