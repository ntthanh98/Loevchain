// LoveChain v8 PWA Service Worker (network-first để luôn nhận code mới nhất)
const CACHE_NAME = "lovechain-v8.5-shell";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./noitu.html",
  "./rutgo.html",
  "./bom.html",
  "./phom.html",
  "./data.js",
  "./jenga3d.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./avt-boy1.png",
  "./avt-girl1.png",
  "./avt-boy2.png",
  "./avt-girl2.png",
  "./avt-boy3.png",
  "./avt-girl3.png",
  "./avt-cat.png",
  "./avt-bear.png",
  "./avt-fox.png",
  "./avt-dog.png",
  "./avt-bot.png",
  "./avt-star.png"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_ASSETS).catch(() => {}))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  if ((req.url || "").includes("supabase.co")) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.status === 200 && req.url.startsWith(self.location.origin)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});
