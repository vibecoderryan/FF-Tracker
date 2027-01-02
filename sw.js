const CACHE='einsatzlog-v1-12-17';
const ASSETS=['./','./index.html','./styles-11217.css','./ui-11217.css','./ui-icons-11217.js','./stats-charts-11217.js','./chartjs-4.6.5.umd.min.js','./main-11217.js','./backup-tools-11217.js','./function-pay-11217.js','./function-pay-ui-11217.js','./analysis-11217.js','./analysis-ui-11217.js','./meal-analysis-11217.js','./meal-analysis-ui-11217.js','./insights-11217.js','./insights-ui-11217.js','./stats-profiles-11217.js','./stats-profiles-ui-11217.js','./theme-11217.js','./activity-11217.js','./quality-11217.js','./reminders-11217.js','./onboarding-11217.js','./guided-tour-11217.js','./widgets-11217.js','./session-11217.js','./calendar-icons-11217.js','./local-accounts-11217.js','./workspace-11217.js','./store-11217.js','./reimbursements-11217.js','./boot-11217.js','./account-gate-11217.js','./logic-11217.js','./judging-11217.js','./pdf-11217.js','./compensation-11217.js','./asue-11217.js','./date-utils-11217.js','./records-11217.js','./manifest.webmanifest?v=11217','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
