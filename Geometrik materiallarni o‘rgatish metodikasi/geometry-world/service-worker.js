const CACHE_NAME = 'geometrik-olam-v1';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/variables.css',
  './css/reset.css',
  './css/main.css',
  './css/layout.css',
  './css/home.css',
  './css/world-map.css',
  './css/gameplay.css',
  './css/geometry.css',
  './css/constructor.css',
  './css/mini-games.css',
  './css/rewards.css',
  './css/animations.css',
  './css/responsive.css',
  './js/app.js',
  './js/router.js',
  './js/state.js',
  './js/storage.js',
  './js/database.js',
  './js/audio.js',
  './js/scoring.js',
  './js/achievements.js',
  './js/help-system.js',
  './js/accessibility.js',
  './js/question-generator.js',
  './js/answer-validator.js',
  './js/progress.js',
  './js/game-engine.js',
  './data/worlds.json',
  './data/shapes.json',
  './data/rewards.json',
  './data/curriculum.json',
  './data/questions.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
