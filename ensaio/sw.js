// Gerado no build. Versão a9bd93d56c
const CACHE = 'ensaio-a9bd93d56c';
const FILES = ["./","./assets/chart-editor-CY4TYDim.js","./assets/cloud-Ce9i6jpU.js","./assets/dist-BLm7Vzq0.js","./assets/home-Dag7QEWE.js","./assets/index-BNWGToXq.js","./assets/index-BWmcs4R7.css","./assets/join-KipF4K-m.js","./assets/library-C-SFrnGc.js","./assets/library-sync-CRGcAKHD.js","./assets/lyrics-Ck1c926l.js","./assets/player-BPv94YbG.js","./assets/playlist-DBZthaPr.js","./assets/playlists-CLWOD3s8.js","./assets/playlists-WFb9e_BI.js","./assets/settings-DRnfv5gn.js","./assets/solo-CR8ee_G_.js","./assets/updater-C-qWn3vh.js","./assets/view-BnMFZ9k3.js","./assets/worker-Ku0rLKJJ.js","./fonts/gambarino-400.woff2","./fonts/general-sans-400.woff2","./fonts/general-sans-500.woff2","./fonts/general-sans-600.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('ensaio-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // nuvem e modelos de voz: direto na rede
  // transcrição de solo: guarda depois do primeiro uso (funciona offline daí em diante)
  if (//models/|notes.worker/.test(url.pathname)) {
    e.respondWith(caches.open('solo-cache').then((c) => c.match(req).then((hit) => hit || fetch(req).then((r) => { if (r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('./index.html').then((r) => r || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req)));
});
