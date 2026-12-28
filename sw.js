const CACHE_NAME = 'net-v9';
self.addEventListener('install', (e) => {
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (
    e.request.method !== 'GET' ||
    url.origin !== self.location.origin ||
    url.pathname.endsWith('/exec') ||
    e.request.cache === 'no-store' ||
    e.request.mode === 'no-cors'
  ) {
    return;
  }
  e.respondWith(
    fetch(e.request).catch(async () => (await caches.match(e.request)) || Response.error())
  );
});
