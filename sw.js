// LoveChain v8 PWA Service Worker (network-first để luôn nhận code mới nhất)
const CACHE_NAME = "lovechain-v8.24-shell";
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./noitu.html",
  "./rutgo.html",
  "./bom.html",
  "./phom.html",
  "./trieuphu.html",
  "./bia.html",
  "./images/bia-table.png",
  "./data.js",
  "./jenga3d.js",
  "./manifest.json",
  "./images/icon-192.png",
  "./images/icon-512.png",
  "./images/avt-boy1.png",
  "./images/avt-girl1.png",
  "./images/avt-boy2.png",
  "./images/avt-girl2.png",
  "./images/avt-boy3.png",
  "./images/avt-girl3.png",
  "./images/avt-cat.png",
  "./images/avt-bear.png",
  "./images/avt-fox.png",
  "./images/avt-dog.png",
  "./images/avt-bot.png",
  "./images/avt-star.png"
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
