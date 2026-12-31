/* Menyimpan aplikasi supaya tetap jalan tanpa internet. Naikkan nomor versi di setiap pembaruan. */
const P='pelita:'+new URL('./',location).pathname+':',V=P+'23',R=P+'suara',FILES=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n!==R&&(n.startsWith(P)||n.startsWith('gembala-')&&P.includes('jejak-gembala'))).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
/* rekaman suara disimpan sendiri oleh aplikasi (muatSuara), cukup diunduh sekali */
if(/\/suara-\w+\.mp3$/.test(new URL(e.request.url).pathname))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(V).then(x=>x.put(e.request,c)));return r}/* alamat dipindah atau server bermasalah: pakai simpanan */return caches.match(e.request,{ignoreSearch:true}).then(m=>m||r)}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
