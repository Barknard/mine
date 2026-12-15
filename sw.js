// Keeps MINE! playable offline once it has been opened from the website.
const CACHE = 'mine-v13';
const SFX = ['squawk-1', 'squawk-2', 'squawk-3', 'squawk-4', 'squawk-5', 'squawk-6', 'squawk-7', 'step-sand-1', 'step-sand-2', 'step-sand-3', 'step-sand-4', 'step-sand-5',
  'step-wood-1', 'step-wood-2', 'step-wood-3', 'step-wood-4', 'step-wood-5', 'waves', 'catch', 'beach-won', 'beach-lost', 'item-pop', 'tap',
  'umbrella-open', 'umbrella-fold', 'gate', 'bridge-thump'];
const FILES = ['./', './index.html', './manifest.webmanifest', './mine.js', './genworker.js', ...SFX.map((s) => `./sfx/${s}.mp3`),
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.headers.has('range')) return;
  // same-site files are always checked with the website first (a cheap "not changed" when nothing is new), so a new
  // build shows up on the next open instead of up to ten minutes later
  const mine = new URL(e.request.url).origin === location.origin;
  const req = mine ? new Request(e.request.url, { cache: 'no-cache', credentials: 'same-origin' }) : e.request;
  e.respondWith(fetch(req).then((r) => {
    const copy = r.clone();
    if (r.ok && mine) caches.open(CACHE).then((c) => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
