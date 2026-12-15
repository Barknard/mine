// Keeps MINE! playable offline once it has been opened from the website.
const CACHE = 'mine-v1';
const SRC = ['audio', 'coach', 'daylight', 'fullscreen', 'game', 'goodnight', 'grid', 'gulls', 'hud', 'kid', 'levels', 'main', 'models', 'parent', 'poop', 'rotate', 'toon', 'world'];
const SFX = ['squawk-1', 'squawk-2', 'squawk-3', 'squawk-4', 'squawk-5', 'squawk-6', 'squawk-7', 'step-sand-1', 'step-sand-2', 'step-sand-3', 'step-sand-4', 'step-sand-5',
  'step-wood-1', 'step-wood-2', 'step-wood-3', 'step-wood-4', 'step-wood-5', 'waves', 'catch', 'beach-won', 'beach-lost', 'item-pop', 'tap',
  'umbrella-open', 'umbrella-fold', 'gate', 'bridge-thump'];
const FILES = ['./', './index.html', './manifest.webmanifest', './vendor/three.min.js', ...SRC.map((s) => `./src/${s}.js`), ...SFX.map((s) => `./sfx/${s}.mp3`),
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  e.respondWith(fetch(e.request).then((r) => {
    const copy = r.clone();
    if (r.ok && new URL(e.request.url).origin === location.origin) caches.open(CACHE).then((c) => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
