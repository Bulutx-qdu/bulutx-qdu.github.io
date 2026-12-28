/* BulutX ilovasi: internet bo'lmaganda tushunarli sahifa ko'rsatadi. Shaxsiy havolalar (?s=...) saqlanmaydi. */
var KESH = "bulutx-logo2";
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(KESH).then(function (c) { return c.addAll(["/oflayn.html", "/logo2-192.png"]); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (L) { return Promise.all(L.filter(function (k) { return k !== KESH; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (u.pathname === "/logo2-192.png") { e.respondWith(fetch(e.request).catch(function () { return caches.match("/logo2-192.png"); })); return; }
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(u.href, { cache: "no-cache", credentials: "same-origin" }).catch(function () { return caches.match("/oflayn.html"); }));
});
