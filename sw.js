/* Luôn lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu */
const K='tuean-v9',F=['./','index.html','ve.html','tieng-anh.html','kham-pha.html','ket-qua.html','nhatky.js','do.js','bai.js','vui-choi.html','art.js','chung.js','chung.css','khung.js','khung.css','manifest.json','icon.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==K).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(/^fonts\./.test(u.hostname))return e.respondWith(caches.open(K).then(async c=>await c.match(e.request)||fetch(e.request).then(r=>{c.put(e.request,r.clone());return r})));
  if(u.origin!==location.origin)return;const s=u.origin+u.pathname;
  e.respondWith((async()=>{const c=await caches.open(K),cu=await c.match(s);const moi=fetch(s,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(s,r.clone());return r});if(!cu)return moi;return Promise.race([moi.catch(()=>cu),new Promise(k=>setTimeout(()=>k(cu),3500))])})())});
