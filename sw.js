const CACHE='einsatzlog-v1-12-11';
const ASSETS=['./','./index.html','./styles-11211.css','./main-11211.js','./backup-tools-11211.js','./function-pay-11211.js','./function-pay-ui-11211.js','./analysis-11211.js','./analysis-ui-11211.js','./meal-analysis-11211.js','./meal-analysis-ui-11211.js','./insights-11211.js','./insights-ui-11211.js','./stats-profiles-11211.js','./stats-profiles-ui-11211.js','./theme-11211.js','./activity-11211.js','./quality-11211.js','./reminders-11211.js','./onboarding-11211.js','./guided-tour-11211.js','./widgets-11211.js','./session-11211.js','./calendar-icons-11211.js','./local-accounts-11211.js','./workspace-11211.js','./store-11211.js','./reimbursements-11211.js','./boot-11211.js','./account-gate-11211.js','./logic-11211.js','./judging-11211.js','./pdf-11211.js','./compensation-11211.js','./asue-11211.js','./date-utils-11211.js','./records-11211.js','./manifest.webmanifest?v=11211','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
