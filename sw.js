// Bump this version whenever a file is changed (e.g. sections.js)
// so installed copies pick up the update.
const CACHE = "mls-lcus-v2";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./sections.js",
  "./app.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Network first, fall back to cache — so edits show up right away when online,
// and the app still works offline.
// Only the app's own files are handled here. Everything else, including
// Vercel Analytics requests, goes straight to the network and is never cached.
const APP_PATHS = new Set(ASSETS.map((a) => new URL(a, self.registration.scope).pathname));

function isAppFile(request) {
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return false;
  if (request.mode === "navigate") return true;
  return APP_PATHS.has(url.pathname) || /\/images\//.test(url.pathname);
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET" || !isAppFile(event.request)) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(event.request, copy));
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
