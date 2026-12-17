// ARVEST Logística · guarda la pantalla de la app para que abra rápido. Los datos siempre se piden a la planilla.
var CACHE = 'arvest-logistica-v3';
var ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png', 'icono-180.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARCHIVOS); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;            // las llamadas a la planilla no pasan por aquí
  // Primero la red (para recibir las versiones nuevas); si no hay internet, lo guardado
  e.respondWith(fetch(e.request).then(function (r) { var copia = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copia); }); return r; }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('index.html'); }); }));
});
