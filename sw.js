const CACHE = 'jiangnan-v3';
const ASSETS = ['./','./index.html','./app.css','./app.css?v=top1','./app.js','./app.js?v=top1','./manifest.webmanifest','./icon-192.png','./icon-512.png','./jiangnan-spring-layering.webp','./photo-0.jpg','./photo-1.jpg','./photo-2.jpg','./photo-3.jpg','./photo-4.jpg','./photo-5.jpg','./photo-6.jpg','./photo-7.jpg','./photo-8.jpg','./photo-9.jpg','./photo-10.jpg','./photo-11.jpg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request, {ignoreSearch:true}).then(m => m || caches.match('./index.html'))));
});
