const CACHE='einsatzlog-v1-12-8';
const ASSETS=['./','./index.html','./styles-1128.css','./main-1128.js','./function-pay-1128.js','./function-pay-ui-1128.js','./analysis-1128.js','./analysis-ui-1128.js','./meal-analysis-1128.js','./meal-analysis-ui-1128.js','./insights-1128.js','./insights-ui-1128.js','./stats-profiles-1128.js','./stats-profiles-ui-1128.js','./theme-1128.js','./activity-1128.js','./quality-1128.js','./reminders-1128.js','./onboarding-1128.js','./guided-tour-1128.js','./widgets-1128.js','./session-1128.js','./calendar-icons-1128.js','./local-accounts-1128.js','./workspace-1128.js','./store-1128.js','./reimbursements-1128.js','./boot-1128.js','./account-gate-1128.js','./logic-1128.js','./judging-1128.js','./pdf-1128.js','./compensation-1128.js','./asue-1128.js','./date-utils-1128.js','./records-1128.js','./manifest.webmanifest?v=1128','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
