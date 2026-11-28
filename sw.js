// Service worker: aplikacja działa bez internetu po pierwszym otwarciu.
// Strategia: najpierw sieć (żeby od razu dostać nową wersję), a przy braku
// zasięgu lub słabym sygnale (> 3 s) — wersja z pamięci telefonu.
// Twoje dane (plany, treningi) NIE są tutaj — leżą w pamięci przeglądarki.
const CACHE = 'trening-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const fromCache = () => caches.match(req, { ignoreSearch: true })
    .then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : undefined));
  const fromNet = fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  const timeout = new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 3000));
  e.respondWith(
    Promise.race([fromNet, timeout])
      .catch(() => fromCache().then(r => r || fromNet)),
  );
});
