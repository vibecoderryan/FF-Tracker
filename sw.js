const CACHE='einsatzlog-v1-12-14';
const ASSETS=['./','./index.html','./styles-11214.css','./ui-11214.css','./ui-icons-11214.js','./main-11214.js','./backup-tools-11214.js','./function-pay-11214.js','./function-pay-ui-11214.js','./analysis-11214.js','./analysis-ui-11214.js','./meal-analysis-11214.js','./meal-analysis-ui-11214.js','./insights-11214.js','./insights-ui-11214.js','./stats-profiles-11214.js','./stats-profiles-ui-11214.js','./theme-11214.js','./activity-11214.js','./quality-11214.js','./reminders-11214.js','./onboarding-11214.js','./guided-tour-11214.js','./widgets-11214.js','./session-11214.js','./calendar-icons-11214.js','./local-accounts-11214.js','./workspace-11214.js','./store-11214.js','./reimbursements-11214.js','./boot-11214.js','./account-gate-11214.js','./logic-11214.js','./judging-11214.js','./pdf-11214.js','./compensation-11214.js','./asue-11214.js','./date-utils-11214.js','./records-11214.js','./manifest.webmanifest?v=11214','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
