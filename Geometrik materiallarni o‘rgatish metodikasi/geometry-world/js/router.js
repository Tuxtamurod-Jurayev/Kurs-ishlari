/**
 * Sahifalar yo‘naltiruvchisi (Router)
 */

import { setState, getState } from './state.js';

const routeHandlers = new Map();

export function registerRoute(name, handler) {
  routeHandlers.set(name, handler);
}

export function navigate(route, params = {}) {
  const state = getState();
  const patch = { route };
  if (params.worldId) patch.activeWorldId = params.worldId;
  if (params.miniGameId !== undefined) patch.activeMiniGameId = params.miniGameId;
  setState(patch);

  updateNavHighlight(route);

  const container = document.getElementById('app-view');
  if (!container) return;

  const handler = routeHandlers.get(route) || routeHandlers.get('home');
  if (handler) {
    handler(container, getState(), params);
    container.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

export function updateNavHighlight(route) {
  const navRoute = route === 'play-minigame' ? 'mini-games' : route === 'gameplay' ? 'world-map' : route;
  document.querySelectorAll('[data-route]').forEach((btn) => {
    const active = btn.dataset.route === navRoute && !btn.classList.contains('brand-btn');
    btn.classList.toggle('is-active', active);
    if (active) btn.setAttribute('aria-current', 'page');
    else btn.removeAttribute('aria-current');
  });
}
