// MBI Safety Recognition launcher service worker.
// Exists only so Android Chrome treats the launcher as installable. It caches nothing and passes every
// request straight to the network, so the form is always the live version.
self.addEventListener("install", function () { self.skipWaiting(); });
self.addEventListener("activate", function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function (e) { e.respondWith(fetch(e.request)); });
