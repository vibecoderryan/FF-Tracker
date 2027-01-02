const CACHE='einsatzlog-v1-12-15';
const ASSETS=['./','./index.html','./styles-11215.css','./ui-11215.css','./ui-icons-11215.js','./stats-charts-11215.js','./chartjs-4.6.5.umd.min.js','./main-11215.js','./backup-tools-11215.js','./function-pay-11215.js','./function-pay-ui-11215.js','./analysis-11215.js','./analysis-ui-11215.js','./meal-analysis-11215.js','./meal-analysis-ui-11215.js','./insights-11215.js','./insights-ui-11215.js','./stats-profiles-11215.js','./stats-profiles-ui-11215.js','./theme-11215.js','./activity-11215.js','./quality-11215.js','./reminders-11215.js','./onboarding-11215.js','./guided-tour-11215.js','./widgets-11215.js','./session-11215.js','./calendar-icons-11215.js','./local-accounts-11215.js','./workspace-11215.js','./store-11215.js','./reimbursements-11215.js','./boot-11215.js','./account-gate-11215.js','./logic-11215.js','./judging-11215.js','./pdf-11215.js','./compensation-11215.js','./asue-11215.js','./date-utils-11215.js','./records-11215.js','./manifest.webmanifest?v=11215','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
