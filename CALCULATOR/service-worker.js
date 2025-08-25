self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open("calc-cache").then((cache) => {
      return cache.addAll([
        "my_calculator.html",
        "manifest.json",
        "sw.js"
      ]);
    })
  );
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request);
    })
  );
});
