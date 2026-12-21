const C='ukweza-v5';
const FILES=['./','index.html','manifest.webmanifest','icon-180.png','favicon.ico','favicon-32.png','icon-192.png','icon-512.png','img/hero.jpg','img/mark.png','img/logo.jpg','img/b-zebra.jpg','img/b-patio.jpg','img/b-fire.jpg','img/t-room1.jpg','img/t-patio.jpg','img/t-fire.jpg','img/t-zebra.jpg','img/t-room2.jpg','img/t-pool.jpg','img/t-front.jpg','img/t-room3.jpg','img/t-kudu.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Network first (so updates arrive), cache when offline
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
