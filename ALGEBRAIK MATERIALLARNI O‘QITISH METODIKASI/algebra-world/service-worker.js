const CACHE_NAME = 'algebra-world-v1.0.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/icon-192.svg',
  './assets/icons/icon-512.svg',
  './css/variables.css',
  './css/reset.css',
  './css/layout.css',
  './css/components.css',
  './css/animations.css',
  './css/menu.css',
  './css/map.css',
  './css/gameplay.css',
  './css/profile.css',
  './css/statistics.css',
  './css/teacher.css',
  './css/main.css',
  './css/responsive.css',
  './data/worlds.json',
  './data/curriculum.json',
  './data/questions.json',
  './data/equations.json',
  './data/expressions.json',
  './data/achievements.json',
  './js/utils/helpers.js',
  './js/utils/validation.js',
  './js/utils/random.js',
  './js/utils/math.js',
  './js/storage.js',
  './js/database.js',
  './js/state.js',
  './js/audio.js',
  './js/timer.js',
  './js/scoring.js',
  './js/progress.js',
  './js/achievements.js',
  './js/notifications.js',
  './js/question-generator.js',
  './js/answer-validator.js',
  './js/modules/expressions.js',
  './js/modules/variables.js',
  './js/modules/equality.js',
  './js/modules/inequalities.js',
  './js/modules/unknown-number.js',
  './js/modules/equations.js',
  './js/modules/patterns.js',
  './js/games/balance-scale.js',
  './js/games/mystery-box.js',
  './js/games/math-maze.js',
  './js/games/domino.js',
  './js/games/find-error.js',
  './js/games/math-race.js',
  './js/games/expression-builder.js',
  './js/games/equation-detective.js',
  './js/teacher/dashboard.js',
  './js/teacher/classes.js',
  './js/teacher/students.js',
  './js/teacher/reports.js',
  './js/game-engine.js',
  './js/router.js',
  './js/app.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn('[SW] Some assets failed to pre-cache:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) {
    // External CDN assets (fonts, Font Awesome): network-first with cache fallback
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Local app assets: cache-first with network fallback
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200) return response;
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      });
    })
  );
});
