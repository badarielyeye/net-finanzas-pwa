const CACHE_NAME = 'net-pwa-v2';
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (e) => {
  if (new URL(e.request.url).origin !== self.location.origin) return;
  // Network-first: siempre prioriza datos frescos
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
