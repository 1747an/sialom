// Menyimpan pembungkusnya saja supaya layar "Tidak ada internet" bisa tampil.
// Data jemaat dan kas tidak pernah disimpan di sini. Naikkan nomor SIMPANAN setiap kali isi folder ini berubah.
const SIMPANAN = 'sialom-4';
const BERKAS = ['./', 'manifest.webmanifest', 'ikon-180.png', 'ikon-192.png', 'ikon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SIMPANAN).then(c => c.addAll(BERKAS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('sialom-') && n !== SIMPANAN).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
// Internet dulu, simpanan jika gagal. Hanya untuk berkas pembungkus; alamat lain tidak disentuh
const milik = new Set(BERKAS.map(b => new URL(b, self.registration.scope).href));
self.addEventListener('fetch', e => {
  const alamat = e.request.url.split(/[?#]/)[0];
  if (e.request.method === 'GET' && milik.has(alamat)) e.respondWith(fetch(e.request).catch(() => caches.match(alamat)));
});
