/* Admin-only service worker: passthrough fetch (tidak ada cache data admin). */
self.addEventListener("install", () => {});
self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", () => {});
