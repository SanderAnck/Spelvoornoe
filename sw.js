/* ==========================================================
   Service worker: bewaart alle bestanden op het toestel zodat
   de app volledig offline werkt. Verhoog VERSIE na een update.
   ========================================================== */
const VERSIE = 'noe-speelt-v1';
const BESTANDEN = [
  './',
  'index.html',
  'manifest.json',
  'css/style.css',
  'css/spellen.css',
  'js/kern.js',
  'js/geluid.js',
  'js/effecten.js',
  'js/ouderslot.js',
  'js/app.js',
  'games/ijspaleis.js',
  'games/prinsessenkasteel.js',
  'games/zangpodium.js',
  'games/knuffelbos.js',
  'games/vormenland.js',
  'games/hondenpark.js',
  'icons/icon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSIE).then((c) => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});

// Oude versies opruimen
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((sleutels) => Promise.all(sleutels.filter((k) => k !== VERSIE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Eerst uit de cache, anders van het netwerk (alleen eigen bestanden)
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((gevonden) => {
      if (gevonden) return gevonden;
      return fetch(req).then((antwoord) => {
        if (antwoord && antwoord.ok) {
          const kopie = antwoord.clone();
          caches.open(VERSIE).then((c) => c.put(req, kopie));
        }
        return antwoord;
      }).catch(() => (req.mode === 'navigate' ? caches.match('index.html') : undefined));
    })
  );
});
