const CACHE_NAME = 'masalalar-detektivi-v1';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/detective-badge.svg',
  './css/variables.css',
  './css/reset.css',
  './css/main.css',
  './css/layout.css',
  './css/menu.css',
  './css/world-map.css',
  './css/gameplay.css',
  './css/problem-card.css',
  './css/table-builder.css',
  './css/equation-builder.css',
  './css/mini-games.css',
  './css/rewards.css',
  './css/animations.css',
  './css/responsive.css',
  './js/app.js',
  './js/router.js',
  './js/state.js',
  './js/storage.js',
  './js/database.js',
  './js/game-engine.js',
  './js/progress.js',
  './js/scoring.js',
  './js/audio.js',
  './js/achievements.js',
  './js/question-generator.js',
  './js/answer-validator.js',
  './js/help-system.js',
  './js/math-parser.js',
  './js/table-validator.js',
  './js/equation-validator.js',
  './js/notifications.js',
  './js/timer.js',
  './js/modules/problem-analysis.js',
  './js/modules/data-selection.js',
  './js/modules/table-method.js',
  './js/modules/equation-method.js',
  './js/modules/solution-method.js',
  './js/modules/answer-check.js',
  './js/games/mystery-numbers.js',
  './js/games/table-builder.js',
  './js/games/equation-builder.js',
  './js/games/math-maze.js',
  './js/games/matching-cards.js',
  './js/games/find-error.js',
  './js/games/math-race.js',
  './js/games/mystery-treasure.js',
  './js/utils/helpers.js',
  './js/utils/random.js',
  './js/utils/math.js',
  './js/utils/validation.js',
  './data/worlds.json',
  './data/problems.json',
  './data/tables.json',
  './data/equations.json',
  './data/hints.json',
  './data/rewards.json',
  './data/curriculum.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
