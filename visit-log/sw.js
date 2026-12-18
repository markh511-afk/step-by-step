// Opens the newest page when online. If the internet is missing or slow (3 seconds), opens the saved copy.
// Fetch the page by address, not with the navigation request itself: browsers refuse options on that, so updates never arrived.
const C='school-visit-log-2',F=['./','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('school-visit-log-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 const key=e.request.mode==='navigate'?self.registration.scope:e.request.url;
 const net=fetch(key,{cache:'no-cache'}).then(async r=>{if(!r.ok)throw new Error(r.status);await (await caches.open(C)).put(key,r.clone());return r});
 e.waitUntil(net.catch(()=>{}));
 const saved=()=>caches.open(C).then(c=>c.match(key));
 const slow=new Promise(f=>setTimeout(f,3000)).then(saved).then(r=>r||net);
 e.respondWith(Promise.race([net,slow]).catch(async()=>(await saved())||Response.error()))});
