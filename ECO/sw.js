const CACHE_NAME = "eco-v1";
const FILES_TO_CACHE = [
  "/",
  "/login.html",
  "/index.html",
  "/css/styles.css",
  "/js/app.js",
  "/js/data.js",
  "/frases.json",
  "/assets/logo1.png",
  "/assets/icon-192.png",
  "/assets/icon-512.png",
  "/manifest.json"
];

self.addEventListener("install", e => {
  e.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE))
      .then(() => self.skipWaiting())
  );
  console.log("Service Worker instalado");
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(key => key !== CACHE_NAME && caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => {
      return response || fetch(e.request).catch(() => caches.match('/index.html')); // Fallback a index
    })
  );
});