const CACHE_NAME = "stopwatch-cache-v2"; // v2 tak update kiya (old cache clear karne ke liye)

const urlsToCache = [
  "/", 
  "/INDEX.HTML",
  "/manifest.json",
  "/SCRIPT.JS",                     // 👈 Stopwatch logic
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "https://cdn.tailwindcss.com",    // Tailwind
  "https://fonts.googleapis.com/css2?family=Orbitron:wght@500;700&display=swap"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

// Purana cache remove karne ka system (version update ke liye)
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) =>
      Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            return caches.delete(name);
          }
        })
      )
    )
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then(
      (response) => response || fetch(event.request)
    )
  );
});
