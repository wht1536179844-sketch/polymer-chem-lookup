const nameV='polychem-20251107-v3',prefix='polychem-20251107-';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(nameV);
 await c.addAll(['./','index.html','data.js','icon.png','app.webmanifest'].map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const c=await caches.open(nameV);
 for(const k of await caches.keys()){
 if(!k.startsWith(prefix)||k===nameV)continue;
 const old=await caches.open(k);
 for(const req of await old.keys())if(req.url.startsWith(self.registration.scope+'pages/'))await c.put(req,await old.match(req));
 }
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(nameV);return (await c.match(r,{ignoreSearch:true}))||fetch(r)})())
})
