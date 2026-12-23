/* Offline support. Same-site files only: always try the network first (so updates show at once),
   and fall back to the last saved copy when there is no internet. Google Sheet calls are never cached. */
const CACHE = 'ct-v15';
const SHELL = ['./', 'index.html', 'app.js', 'mod-teacher.js', 'mod-science.js', 'mod-lesson.js', 'lessons/catalog.js', 'hindi-kit-data.js', 'styles.css', 'config.js', 'img/logo.jpg', 'img/chetana.jpg', 'img/icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
