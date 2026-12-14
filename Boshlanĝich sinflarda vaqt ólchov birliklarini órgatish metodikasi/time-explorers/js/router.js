/**
 * Hash-asosli SPA Router
 */
export const routes = new Map();

export function registerRoute(name, handler) {
  routes.set(name, handler);
}

export function navigateTo(hash) {
  const clean = hash.startsWith('#') ? hash : `#${hash}`;
  if (window.location.hash === clean) {
    handleRouteChange();
  } else {
    window.location.hash = clean;
  }
}

export function parseHash() {
  const raw = (window.location.hash || '#home').replace(/^#/, '');
  const [routeName, ...rest] = raw.split('/');
  return {
    name: routeName || 'home',
    param: rest.join('/')
  };
}

export function handleRouteChange() {
  const { name, param } = parseHash();
  const handler = routes.get(name) || routes.get('home');
  if (handler) {
    handler(param);
  }
  updateActiveNav(name);
}

function updateActiveNav(routeName) {
  document.querySelectorAll('.bottom-nav__item').forEach((btn) => {
    const r = btn.dataset.route;
    const isActive =
      r === routeName ||
      (r === 'map' && routeName === 'play') ||
      (r === 'mini-games' && routeName === 'mini-game');
    btn.classList.toggle('active', isActive);
  });
}

export function initRouter() {
  window.addEventListener('hashchange', handleRouteChange);
  handleRouteChange();
}
