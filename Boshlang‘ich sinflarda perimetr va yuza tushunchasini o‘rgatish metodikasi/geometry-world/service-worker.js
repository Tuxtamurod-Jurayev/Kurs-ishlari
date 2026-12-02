const CACHE_NAME = 'geometry-world-v1.0.0';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/variables.css',
  './css/reset.css',
  './css/main.css',
  './css/layout.css',
  './css/menu.css',
  './css/world-map.css',
  './css/gameplay.css',
  './css/geometry.css',
  './css/grid.css',
  './css/ruler.css',
  './css/constructor.css',
  './css/mini-games.css',
  './css/rewards.css',
  './css/animations.css',
  './css/responsive.css',
  './js/utils/helpers.js',
  './js/utils/math.js',
  './js/utils/random.js',
  './js/utils/validation.js',
  './js/state.js',
  './js/storage.js',
  './js/database.js',
  './js/audio.js',
  './js/scoring.js',
  './js/achievements.js',
  './js/progress.js',
  './js/help-system.js',
  './js/timer.js',
  './js/geometry-engine.js',
  './js/grid-engine.js',
  './js/measurement-engine.js',
  './js/drawing-engine.js',
  './js/question-generator.js',
  './js/answer-validator.js',
  './js/modules/shapes.js',
  './js/modules/perimeter.js',
  './js/modules/area.js',
  './js/modules/measurement.js',
  './js/modules/rectangle.js',
  './js/modules/square.js',
  './js/modules/comparison.js',
  './js/modules/real-world.js',
  './js/games/fence-builder.js',
  './js/games/count-cells.js',
  './js/games/shape-maker.js',
  './js/games/matching.js',
  './js/games/ruler-master.js',
  './js/games/shape-comparison.js',
  './js/games/find-error.js',
  './js/games/geometry-maze.js',
  './js/games/builder.js',
  './js/games/geometry-race.js',
  './js/game-engine.js',
  './js/router.js',
  './js/app.js',
  './data/worlds.json',
  './data/shapes.json',
  './data/questions.json',
  './data/perimeter.json',
  './data/area.json',
  './data/measurement.json',
  './data/rewards.json',
  './data/curriculum.json',
  './assets/icons/icon-192.svg',
  './assets/icons/icon-512.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn('[SW] Some assets failed to cache during install:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (!response || response.status !== 200 || response.type === 'opaque') {
          return response;
        }
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, clone);
        });
        return response;
      }).catch(() => {
        if (event.request.destination === 'document') {
          return caches.match('./index.html');
        }
      });
    })
  );
});
