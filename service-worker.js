const CACHE_NAME = 'salabahter-cache-v1';
const urlsToCache = [
  '/',
  'index.html',
  'de/index.html', 'de/rjecnik.js', 'de/script.js', 'de/style.css',
  'en/index.html', 'en/rjecnik.js', 'en/script.js', 'en/style.css',
  'it/index.html', 'it/rjecnik.js', 'it/script.js', 'it/style.css',
  'es/index.html', 'es/rjecnik.js', 'es/script.js', 'es/style.css',
  'ru/index.html', 'ru/rjecnik.js', 'ru/script.js', 'ru/style.css',
  'la/index.html', 'la/rjecnik.js', 'la/script.js', 'la/style.css',
  'gr/index.html', 'gr/rjecnik.js', 'gr/script.js', 'gr/style.css',
  'tr/index.html', 'tr/rjecnik.js', 'tr/script.js', 'tr/style.css',
  'images/icon-192x192.png',
  'images/icon-512x512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});
