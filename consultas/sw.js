// No guarda consultas ni respuestas: solo la pagina de aviso sin internet
const C='bolsillo-1',F=['/consultas/sin-conexion.html','/consultas/icono-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('bolsillo-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match(F[0])));else if(new URL(e.request.url).pathname===F[1])e.respondWith(fetch(e.request).catch(()=>caches.match(F[1])))});
