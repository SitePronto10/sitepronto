// Gerado no build. Versão 18abd96401
const CACHE = 'ensaio-18abd96401';
const FILES = ["./","./assets/chart-editor-vWcmDo1f.js","./assets/cloud-DLY2NvtL.js","./assets/dist-BLm7Vzq0.js","./assets/home-DNZt_Ryh.js","./assets/index-BGLvVrZz.js","./assets/index-BtY_RKBB.css","./assets/join-C0uu1-zF.js","./assets/library-CggBae-r.js","./assets/library-sync-BPnmngm6.js","./assets/player-jqiYJsTB.js","./assets/playlist-5w9dwUPK.js","./assets/playlists-BXMrILMV.js","./assets/playlists-DecoW9fZ.js","./assets/settings-cR8GYMGx.js","./assets/updater-CQSLy0OM.js","./assets/worker-BF3D7FRn.js","./fonts/gambarino-400.woff2","./fonts/general-sans-400.woff2","./fonts/general-sans-500.woff2","./fonts/general-sans-600.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
