self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (event) => {
  // simple network-first
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request)));
});

