// brunna service worker: network-first for the app shell (so updates land fast), cache fallback offline.
const CACHE = "brunna-v2";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./fonts/inter-400.woff", "./fonts/inter-500.woff", "./fonts/inter-600.woff", "./fonts/display-500.woff", "./fonts/display-600.woff", "./fonts/display-700.woff"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => {
    const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{}); return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match("./index.html"))));
});
