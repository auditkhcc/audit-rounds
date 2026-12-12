/* عامل الخدمة: يجعل الصفحة قابلة للتثبيت كتطبيق. يجلب أحدث نسخة من الشبكة دائمًا، ويستخدم النسخة المحفوظة فقط عند انقطاع الاتصال. */
const C='audit-rounds-v1';
const SHELL=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==self.location.origin)return;
  const nav=r.mode==='navigate';
  e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(nav?'./':r,cp))}return res})
    .catch(()=>caches.match(nav?'./':r).then(m=>m||caches.match('./'))));
});
