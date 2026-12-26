const CACHE_NAME = 'kalkulator-ipw-v8-infaq-v2-fulllock1';
const ASSETS = [
  './qr-infaq-duitnow.jpg',
  './',
  './kitab-lock.js',
  './index.html',
  './infografik-ipw.png',
  './icon-ipw.svg',
  './manifest.json',
  './audio/lau-kana-bainana-al-habib.mp3',
  './audio/ya-habibal-qalbi-flute.mp3'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then((resp) => {
      if (resp && resp.status === 200 && resp.type === 'basic') {
        const clone = resp.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
      }
      return resp;
    }).catch(() => caches.match(event.request, { ignoreSearch: true }))
  );
});
