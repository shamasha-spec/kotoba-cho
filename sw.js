/* Kotoba-chō service worker: makes the app installable and lets it open offline.
   Dec 2: opens from the saved copy first, so the app starts at once. It checks GitHub in the background and saves
   any new version. When index.html changed, the open app is told, and shows "New version ready · Refresh".
   Ctrl + Shift + R still loads straight from GitHub. Requests to your Apps Script and Google are never touched. */
const CACHE = 'kotoba-cho-v2';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function isPage(req) {
  if (req.mode === 'navigate') return true;
  const p = new URL(req.url).pathname;
  return p.endsWith('/') || p.endsWith('/index.html');
}
function stamp(res) { return res ? (res.headers.get('etag') || res.headers.get('last-modified') || '') : ''; }
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const page = isPage(req);
  const key = page ? './' : req;
  e.respondWith(caches.open(CACHE).then(async c => {
    const saved = await c.match(key, { ignoreSearch: page });
    const fresh = fetch(req, { cache: 'no-cache' }).then(async res => {
      if (res && res.ok) {
        await c.put(key, res.clone());
        if (page && saved && stamp(saved) && stamp(saved) !== stamp(res)) {
          const all = await self.clients.matchAll({ type: 'window' });
          all.forEach(w => w.postMessage({ kc: 'update' }));
        }
      }
      return res;
    }).catch(() => null);
    if (saved) { e.waitUntil(fresh); return saved; }
    const res = await fresh;
    return res || (await c.match('./')) || Response.error();
  }));
});
