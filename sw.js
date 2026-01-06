const CACHE_NAME = 'noway-v52';
const ASSETS = [
    './',
    './index.html',
    './icon.png',
    './manifest.json',
    './muzik.mp3'
];

// Uygulama yüklenirken dosyaları hafızaya al
self.addEventListener('install', (e) => {
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS);
        })
    );
});

// İnternet yoksa hafızadan çalıştır
self.addEventListener('fetch', (e) => {
    e.respondWith(
        caches.match(e.request).then((response) => {
            return response || fetch(e.request);
        })
    );
});