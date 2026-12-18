const prefix = 'starlight-momo-' + self.registration.scope + ':';
const cacheName = prefix + '3c1c26917ff3';
const entry = self.registration.scope;
const assets = ['', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].map(p=>entry+p);
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName)
    .then(cache => cache.addAll(assets.map(url=>new Request(url, {cache:'reload'}))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k=>k.startsWith(prefix) && k!==cacheName).map(k=>caches.delete(k)))
  ).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === entry + 'index.html' ? entry : url.href;
  if (!assets.includes(key)) return;
  event.respondWith(caches.open(cacheName).then(cache => cache.match(key)).then(hit => hit || fetch(event.request)));
});