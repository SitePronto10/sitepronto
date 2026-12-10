// Gerado no build. Versão 79b8d8d42c
const CACHE = 'ensaio-79b8d8d42c';
const FILES = ["./","./assets/chart-editor-BkM5sshG.js","./assets/cloud-Cc2eYm5-.js","./assets/dist-BLm7Vzq0.js","./assets/home-3JNB2q2Y.js","./assets/index-BtY_RKBB.css","./assets/index-NDUOqHuT.js","./assets/join-CjSgpaNb.js","./assets/library-B-69NqPN.js","./assets/library-sync-mHW0-Rfv.js","./assets/player-Craz4aOB.js","./assets/playlist-DTJ_efaY.js","./assets/playlists-BsMmTZoY.js","./assets/playlists-DTLYFTsj.js","./assets/settings-CC1qwz8v.js","./assets/updater-COwQDpsq.js","./assets/worker-BF3D7FRn.js","./fonts/gambarino-400.woff2","./fonts/general-sans-400.woff2","./fonts/general-sans-500.woff2","./fonts/general-sans-600.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
