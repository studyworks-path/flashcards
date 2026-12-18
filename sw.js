// Keeps a copy of the app on the device so it opens without internet.
// The newest copy from GitHub is used whenever there's a connection. Change VERSION if you add or rename files.
const VERSION = "my-flash-cards-v4";
const FILES = ["./", "./index.html", "./style.css", "./art.js", "./core.js", "./app.js", "./make.js", "./play.js", "./share.js", "./deckfiles.js", "./deckfiles-libs.js", "./libs.js", "./station-kit.js", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./lexend-400.woff2", "./lexend-700.woff2", "./opendyslexic-400.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("my-flash-cards-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const rq = e.request, u = new URL(rq.url), here = new URL(self.registration.scope);
  if (rq.method !== "GET" || rq.headers.has("range")) return;
  const mine = u.origin === here.origin && u.pathname.startsWith(here.pathname);
  if (!mine && !/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return;
  const keep = r => { if (r && (r.ok || r.type === "opaque")) { const c = r.clone(); caches.open(VERSION).then(x => x.put(rq.mode === "navigate" ? "./index.html" : rq, c)); } return r; };
  const saved = () => caches.match(rq.mode === "navigate" ? "./index.html" : rq, { ignoreSearch: mine });
  if (mine && /(\/|\.html|\.css|\.js|\.webmanifest)$/.test(u.pathname) && !/deckfiles-libs\.js$/.test(u.pathname)) e.respondWith(fetch(rq, { cache: "no-cache" }).then(keep).catch(() => saved()));
  else e.respondWith(saved().then(hit => hit || fetch(rq).then(keep)));
});
