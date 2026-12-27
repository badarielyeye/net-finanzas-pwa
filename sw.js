const CACHE_NAME = 'net-pwa-v1';
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (e) => {
  // Network-first: siempre prioriza datos frescos de Apps Script
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
