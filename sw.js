/* Primero internet (versión nueva); si no hay señal o tarda, la última copia guardada. */
const CACHE = "e36-scanner", FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache:"reload" }))))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const key = e.request.mode === "navigate" ? new URL("./", self.registration.scope).href : u.origin + u.pathname;
  const net = fetch(u.href, { cache:"no-store" }).then(async r => { if (r.ok) await (await caches.open(CACHE)).put(key, r.clone()); return r; });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const old = await caches.match(key);
    if (!old) return net;
    const r = await Promise.race([net.catch(() => null), new Promise(ok => setTimeout(ok, 4000, null))]);
    return r && r.ok ? r : old;
  })());
});
