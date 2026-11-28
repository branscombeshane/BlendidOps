// Blendid Operations (own site since 28 Nov 2026). No offline copy: always the live page from the network.
// Replaces the service worker of the old shared Daily Fruit / Blendid site at this address and deletes its saved copy.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', () => { /* network as normal */ });
