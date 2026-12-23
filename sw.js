const V='mapa-py-ed9e2bdf',F=['./','manifest.webmanifest','assets/icon-180.png','assets/icon-192.png','assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mapa-py-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// abre al instante desde el movil; la version nueva se descarga detras y entra en la siguiente apertura
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const k=e.request.mode==='navigate'?'./':e.request;e.respondWith(caches.match(k).then(r=>r||fetch(e.request)))});
