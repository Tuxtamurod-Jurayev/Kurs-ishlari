const CACHE_NAME = 'raqamlar-saltanati-v1';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './manifest.json',
  './css/style.css',
  './css/game.css',
  './css/animations.css',
  './css/responsive.css',
  './js/storage.js',
  './js/audio.js',
  './js/animations.js',
  './js/scoring.js',
  './js/validator.js',
  './js/generator.js',
  './js/levels.js',
  './js/questions.js',
  './js/game.js',
  './js/router.js',
  './js/app.js',
  './data/levels.json',
  './data/lessons.json',
  './data/questions.json',
  './assets/images/logo.svg',
  './assets/characters/hero.svg',
  './assets/images/chest-closed.svg',
  './assets/images/chest-open.svg',
  './vendor/fontawesome/css/all.min.css',
  './vendor/fontawesome/webfonts/fa-solid-900.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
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
      return cached || fetch(event.request).catch(() => caches.match('./index.html'));
    })
  );
});
