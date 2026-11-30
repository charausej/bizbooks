const C='bizbooks-v10',A=['./','index.html','manifest.json','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
 if(e.request.method!='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!=location.origin&&u.hostname!='cdnjs.cloudflare.com')return; // let Google/Drive calls go straight to the network
 e.respondWith(fetch(e.request).then(r=>{const x=r.clone();caches.open(C).then(c=>c.put(e.request,x));return r})
  .catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
