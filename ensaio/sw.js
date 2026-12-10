// Gerado no build. Versão bf8792eb93
const CACHE = 'ensaio-bf8792eb93';
const FILES = ["./","./assets/chart-editor-B7wdn1IS.js","./assets/cloud-zXc4qaRs.js","./assets/dist-BLm7Vzq0.js","./assets/home-CHVFK1Oy.js","./assets/index-BtY_RKBB.css","./assets/index-COzG3lKA.js","./assets/join-BaIlIirG.js","./assets/library-DoMnctAP.js","./assets/library-sync-BJJA1ge-.js","./assets/player-8fh1Wa--.js","./assets/playlist-CX5H5m5w.js","./assets/playlists-CaipmTp9.js","./assets/playlists-DKmzesR0.js","./assets/settings-dJLHU29c.js","./assets/updater-D0iS-Giv.js","./assets/worker-BF3D7FRn.js","./fonts/gambarino-400.woff2","./fonts/general-sans-400.woff2","./fonts/general-sans-500.woff2","./fonts/general-sans-600.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
