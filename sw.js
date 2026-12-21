const CACHE = "genesis-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  const r = e.request;
  const local = new URL(r.url).origin === location.origin;
  if (r.method !== "GET" || !(local || r.destination === "image")) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok || res.type === "opaque") {
        const copie = res.clone();
        caches.open(CACHE).then(c => c.put(r, copie));
      }
      return res;
    }).catch(() => caches.match(r, {ignoreSearch: true}))
  );
});
