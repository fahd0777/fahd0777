// Service worker — فهد إبراهيم portfolio
const VERSION = 'v2';
const CACHE = 'fahd-' + VERSION;
const PAGES = ['./', 'services.html', 'projects.html', 'training.html', 'about.html', 'contact.html'];
const SHELL = [...PAGES, 'style.css', 'fonts.css', 'app.js', 'pwa.js', 'img/mark.png', 'logo.png', 'icon-192.png', 'icon-512.png', 'manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('fahd-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Leave the NOVA app (own service worker) and Google verification files alone
  if (url.origin === location.origin && (url.pathname.includes('/nova/') || url.pathname.includes('/google'))) return;

  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !isFont) return;

  // Pages: network first so updates show immediately; each page is cached under its own address for offline use
  if (req.mode === 'navigate') {
    const key = url.origin + url.pathname;
    e.respondWith(
      fetch(req)
        .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); } return res; })
        .catch(() => caches.match(key).then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // Code and styles: network first too, so a page never runs with an older script
  if (/\.(js|css)$/.test(url.pathname)) {
    e.respondWith(
      fetch(req)
        .then((res) => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); } return res; })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Assets & fonts: stale-while-revalidate
  e.respondWith(
    caches.match(req).then((hit) => {
      const net = fetch(req).then((res) => {
        if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
