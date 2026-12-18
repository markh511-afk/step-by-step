// Opens from the saved copy at once (schools may have no wifi), then fetches any update for next time.
const C='school-visit-log-1',F=['./','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('school-visit-log-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await caches.open(C)).put(key,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net))});
