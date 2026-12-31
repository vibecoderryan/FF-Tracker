const CACHE='einsatzlog-v1-12-7';
const ASSETS=['./','./index.html','./styles-1127.css','./main-1127.js','./function-pay-1127.js','./function-pay-ui-1127.js','./analysis-1127.js','./analysis-ui-1127.js','./meal-analysis-1127.js','./meal-analysis-ui-1127.js','./insights-1127.js','./insights-ui-1127.js','./stats-profiles-1127.js','./stats-profiles-ui-1127.js','./theme-1127.js','./activity-1127.js','./quality-1127.js','./reminders-1127.js','./onboarding-1127.js','./guided-tour-1127.js','./widgets-1127.js','./session-1127.js','./calendar-icons-1127.js','./local-accounts-1127.js','./workspace-1127.js','./store-1127.js','./reimbursements-1127.js','./boot-1127.js','./account-gate-1127.js','./logic-1127.js','./judging-1127.js','./pdf-1127.js','./compensation-1127.js','./asue-1127.js','./date-utils-1127.js','./records-1127.js','./manifest.webmanifest?v=1127','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 // A new release must be complete before it can take control. Force revalidation
 // instead of mixing HTTP-cache content with the new release.
 const c=await caches.open(CACHE);
 try{await c.addAll(ASSETS.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))}
 catch(error){await caches.delete(CACHE);throw error}
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('einsatzlog-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.status>=500)throw Error("Server nicht verfügbar");return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))).then(r=>r||new Response('FF-Tracker ist offline. Bitte einmal online öffnen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));return;}
 const known=ASSETS.some(path=>new URL(path,self.registration.scope).href===url.href);if(!known)return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
