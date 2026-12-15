// Gerado no build. Versão 112fb13c95
const CACHE = 'ensaio-112fb13c95';
const FILES = ["./","./assets/chart-editor-TF8jQshi.js","./assets/cloud-gWxT9-ri.js","./assets/dist-BLm7Vzq0.js","./assets/home-C3CKKMNL.js","./assets/index-BWmcs4R7.css","./assets/index-IWZwMRB9.js","./assets/join-CLneaE3j.js","./assets/library-DGSFFKr4.js","./assets/library-sync-WRE07KhO.js","./assets/lyrics-CcsdG_GX.js","./assets/player-DkH5hYj-.js","./assets/playlist-kK4d3e2v.js","./assets/playlists-BlrOPnvK.js","./assets/playlists-BN28vtvz.js","./assets/settings-B6BDv3Mj.js","./assets/solo-C4WFI0Z8.js","./assets/updater-QSd4jWyc.js","./assets/view-oWUvsWQw.js","./assets/worker-Ku0rLKJJ.js","./fonts/gambarino-400.woff2","./fonts/general-sans-400.woff2","./fonts/general-sans-500.woff2","./fonts/general-sans-600.woff2","./icons/apple-touch-icon.png","./icons/icon-192.png","./icons/icon-512.png","./icons/icon-maskable-512.png","./icons/icon.svg","./index.html","./manifest.webmanifest"];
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
