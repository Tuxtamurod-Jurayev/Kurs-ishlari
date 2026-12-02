const CACHE_NAME = 'miqdorlar-olami-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/images/icon.svg',
  './css/style.css',
  './css/components.css',
  './css/game.css',
  './css/animations.css',
  './css/responsive.css',
  './vendor/fontawesome/css/all.min.css',
  './vendor/fontawesome/webfonts/fa-solid-900.woff2',
  './vendor/fontawesome/webfonts/fa-regular-400.woff2',
  './js/storage.js',
  './js/audio.js',
  './js/validator.js',
  './js/scoring.js',
  './js/levels.js',
  './js/questions.js',
  './js/generator.js',
  './js/modules/mass.js',
  './js/modules/capacity.js',
  './js/modules/length.js',
  './js/modules/distance.js',
  './js/modules/time.js',
  './js/modules/area.js',
  './js/navigation.js',
  './js/game.js',
  './js/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request))
  );
});
