// Keeps the game's files on the device, so opening it from the home screen does not download everything again.
// tools/release.sh replaces the version with a hash of the build; a new build gets a fresh cache.
const CACHE = 'slackwater-405a13e56c0a-66d1b9';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('slackwater-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const save = async res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)).catch(() => {}); } return res; };
  if (r.mode === 'navigate') e.respondWith(fetch(r, { cache: 'no-cache' }).then(save).catch(() => caches.match(r, { ignoreSearch: true })));
  else e.respondWith(caches.open(CACHE).then(c => c.match(r)).then(hit => hit || fetch(r, { cache: 'no-cache' }).then(save)));
});
