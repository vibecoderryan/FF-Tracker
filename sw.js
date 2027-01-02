const CACHE='einsatzlog-v1-12-10';
const ASSETS=['./','./index.html','./styles-11210.css','./main-11210.js','./backup-tools-11210.js','./function-pay-11210.js','./function-pay-ui-11210.js','./analysis-11210.js','./analysis-ui-11210.js','./meal-analysis-11210.js','./meal-analysis-ui-11210.js','./insights-11210.js','./insights-ui-11210.js','./stats-profiles-11210.js','./stats-profiles-ui-11210.js','./theme-11210.js','./activity-11210.js','./quality-11210.js','./reminders-11210.js','./onboarding-11210.js','./guided-tour-11210.js','./widgets-11210.js','./session-11210.js','./calendar-icons-11210.js','./local-accounts-11210.js','./workspace-11210.js','./store-11210.js','./reimbursements-11210.js','./boot-11210.js','./account-gate-11210.js','./logic-11210.js','./judging-11210.js','./pdf-11210.js','./compensation-11210.js','./asue-11210.js','./date-utils-11210.js','./records-11210.js','./manifest.webmanifest?v=11210','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
