// Offline helper ("service worker"): keeps a copy of the app's own files on the device.
// The music itself is stored separately (IndexedDB), by the page.
const VERSION = 'app-v6.12';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'alphatab/alphaTab.js', 'alphatab/font/Bravura.woff2', 'alphatab/font/Bravura.woff', 'alphatab/soundfont/sonivox.sf2'];

// cache: 'reload' fetches each file fresh from the web, not from the browser's own short-term copy, so a new version is really new
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION)
  .then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;   // Google sign-in and Drive go straight to the network
  const save = r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; };
  if (req.mode === 'navigate' || url.pathname.endsWith('config.js')) { // page + settings: newest when online, saved copy when offline
    e.respondWith(fetch(req).then(save).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
  } else {                                                             // everything else: saved copy first
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(save)));
  }
});
