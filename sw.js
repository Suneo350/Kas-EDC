// KAS EDC service worker. Naikkan nomor VERSI setiap kali file ikon atau manifest diganti.
const VERSI = 'kasedc-v1';
const INTI = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const simpan = (req, res) => { const salin = res.clone(); caches.open(VERSI).then(c => c.put(req, salin)); return res; };

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  // Halaman utama: ambil versi terbaru dari jaringan, cadangan dari cache saat offline.
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(res => simpan('./index.html', res)).catch(() => caches.match('./index.html')));
    return;
  }
  // File aplikasi dan font: cache dulu, jaringan sebagai cadangan.
  if (u.origin === location.origin || u.host === 'fonts.googleapis.com' || u.host === 'fonts.gstatic.com') {
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => simpan(r, res))));
  }
});
