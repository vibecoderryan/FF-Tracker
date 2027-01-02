const CACHE='einsatzlog-v1-12-12';
const ASSETS=['./','./index.html','./styles-11212.css','./main-11212.js','./backup-tools-11212.js','./function-pay-11212.js','./function-pay-ui-11212.js','./analysis-11212.js','./analysis-ui-11212.js','./meal-analysis-11212.js','./meal-analysis-ui-11212.js','./insights-11212.js','./insights-ui-11212.js','./stats-profiles-11212.js','./stats-profiles-ui-11212.js','./theme-11212.js','./activity-11212.js','./quality-11212.js','./reminders-11212.js','./onboarding-11212.js','./guided-tour-11212.js','./widgets-11212.js','./session-11212.js','./calendar-icons-11212.js','./local-accounts-11212.js','./workspace-11212.js','./store-11212.js','./reimbursements-11212.js','./boot-11212.js','./account-gate-11212.js','./logic-11212.js','./judging-11212.js','./pdf-11212.js','./compensation-11212.js','./asue-11212.js','./date-utils-11212.js','./records-11212.js','./manifest.webmanifest?v=11212','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
