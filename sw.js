const V='apps-v3';
const FILES=['./','index.html','style.css','pwa.js','manifest.json','apps/timer/index.html','apps/timer/manifest.json','apps/workout/index.html','apps/workout/manifest.json','apps/habits/index.html','apps/habits/manifest.json',
 'icons/launcher-192.png','icons/launcher-512.png','icons/timer-192.png','icons/timer-512.png','icons/workout-192.png','icons/workout-512.png','icons/habits-192.png','icons/habits-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
  .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
});
