/* Service worker: makes the app work with no internet at all.
   Cache first, and nothing is ever sent anywhere. */
const CACHE = 'lab3-v1';
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'src/styles.css',
  'src/i18n.js',
  'src/store.js',
  'src/audio.js',
  'src/speech.js',
  'src/icons.js',
  'src/icons-words.js',
  'src/ui.js',
  'src/data/words.js',
  'src/data/animals.js',
  'src/data/songs.js',
  'src/data/stories.js',
  'src/sections/bubbles.js',
  'src/sections/animals.js',
  'src/sections/colors.js',
  'src/sections/songs.js',
  'src/sections/stories.js',
  'src/sections/words.js',
  'src/parent/parent.js',
  'src/app.js',
  'assets/icon-192.png',
  'assets/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('index.html'));
    })
  );
});
