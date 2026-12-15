// Offline cache for the Elayk colours app. The version and file list are filled in by scripts/build.mjs.
const CACHE = 'elayk-54c012a801';
const FILES = ["./","apple-touch-icon.png","favicon-64.png","favicon.ico","icon-192.png","icon-512.png","icon-maskable-512.png","index.html","manifest.webmanifest","img/logo.png","img/src-1.png","img/src-2.png","img/src-3.png","img/src-4.png","fonts/qomra-400.woff2","fonts/qomra-500.woff2","fonts/qomra-700.woff2","fonts/qomra-800.woff2"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    // Page: network first so updates show at once, cache when offline.
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./', copy)); return r; })
      .catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
