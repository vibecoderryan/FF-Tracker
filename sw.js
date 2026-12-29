const CACHE='einsatzlog-v1-12-6';
const ASSETS=['./','./index.html','./styles-1126.css','./main-1126.js','./function-pay-1126.js','./function-pay-ui-1126.js','./analysis-1126.js','./analysis-ui-1126.js','./meal-analysis-1126.js','./meal-analysis-ui-1126.js','./insights-1126.js','./insights-ui-1126.js','./stats-profiles-1126.js','./stats-profiles-ui-1126.js','./theme-1126.js','./activity-1126.js','./quality-1126.js','./reminders-1126.js','./onboarding-1126.js','./guided-tour-1126.js','./widgets-1126.js','./session-1126.js','./calendar-icons-1126.js','./local-accounts-1126.js','./workspace-1126.js','./store-1126.js','./reimbursements-1126.js','./boot-1126.js','./account-gate-1126.js','./logic-1126.js','./judging-1126.js','./pdf-1126.js','./compensation-1126.js','./asue-1126.js','./date-utils-1126.js','./records-1126.js','./manifest.webmanifest?v=1126','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
