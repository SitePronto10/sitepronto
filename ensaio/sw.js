// Gerado no build. Versão eaa9fb52e0
const CACHE = 'ensaio-eaa9fb52e0';
const FILES = ["./","./assets/chart-editor-CpV94Uz4.js","./assets/cloud-DS8Vo3d-.js","./assets/dist-BLm7Vzq0.js","./assets/home-B0K9VC5u.js","./assets/index-Bbh-ywJ_.js","./assets/index-D7N8oZq0.css","./assets/join-Cw2HXiFD.js","./assets/library-BsRKjApV.js","./assets/library-sync-CriFRe6G.js","./assets/player-nqizZJZ7.js","./assets/playlist-DCIPFbVv.js","./assets/playlists-BjGxRDyZ.js","./assets/playlists-CZPNNIYE.js","./assets/settings-CfJKWKw0.js","./assets/worker-BF3D7FRn.js","./fonts/gambarino-400.woff2","./fonts/general-sans-400.woff2","./fonts/general-sans-500.woff2","./fonts/general-sans-600.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ensaio-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // nuvem e modelos de voz: direto na rede
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html').then((r) => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
