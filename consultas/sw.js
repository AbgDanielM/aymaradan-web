// No guarda consultas ni respuestas: solo la pagina de aviso sin internet
const C='bolsillo-1',F=['/consultas/sin-conexion.html','/consultas/icono-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('bolsillo-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(F[0])));else if(new URL(e.request.url).pathname===F[1])e.respondWith(fetch(e.request).catch(()=>caches.match(F[1])))});
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Ya hay respuesta a su consulta',{body:'Ábrala en Mis consultas.',icon:'/consultas/icono-192.png',badge:'/consultas/insignia.png',tag:'respuesta',renotify:true,lang:'es-CL'})));
self.addEventListener('notificationclick',e=>{e.notification.close();const u='/consultas/?aviso='+Date.now()+'#mis-consultas';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>new URL(x.url).pathname==='/consultas/');return c?c.focus().then(x=>x.navigate(u)):self.clients.openWindow(u)}))});
