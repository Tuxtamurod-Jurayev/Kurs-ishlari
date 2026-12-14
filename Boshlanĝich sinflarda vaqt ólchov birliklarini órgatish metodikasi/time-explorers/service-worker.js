const CACHE_NAME = 'vaqt-sayohatchilari-v1';

const PRECACHE_URLS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icons/icon.svg',
  './css/variables.css',
  './css/reset.css',
  './css/main.css',
  './css/layout.css',
  './css/home.css',
  './css/world-map.css',
  './css/gameplay.css',
  './css/clock.css',
  './css/calendar.css',
  './css/timeline.css',
  './css/mini-games.css',
  './css/rewards.css',
  './css/animations.css',
  './css/responsive.css',
  './js/app.js',
  './js/router.js',
  './js/state.js',
  './js/game-engine.js',
  './js/question-generator.js',
  './js/answer-validator.js',
  './js/scoring.js',
  './js/progress.js',
  './js/storage.js',
  './js/database.js',
  './js/achievements.js',
  './js/help-system.js',
  './js/audio.js',
  './js/time-engine.js',
  './modules/basic-time.js',
  './modules/analog-clock.js',
  './modules/digital-clock.js',
  './modules/minutes.js',
  './modules/seconds.js',
  './modules/day-night.js',
  './modules/calendar.js',
  './modules/months-years.js',
  './modules/time-conversion.js',
  './modules/time-interval.js',
  './games/clock-master.js',
  './games/stopwatch-race.js',
  './games/day-night.js',
  './games/calendar-detective.js',
  './games/months-caravan.js',
  './games/time-converter.js',
  './games/timeline.js',
  './games/daily-schedule.js',
  './games/time-interval.js',
  './games/time-machine.js',
  './data/worlds.json',
  './data/questions.json',
  './data/calendar.json',
  './data/rewards.json',
  './data/curriculum.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS))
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
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
