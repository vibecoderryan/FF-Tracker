const CACHE='einsatzlog-v1-12-13';
const ASSETS=['./','./index.html','./styles-11213.css','./ui-11213.css','./ui-icons-11213.js','./main-11213.js','./backup-tools-11213.js','./function-pay-11213.js','./function-pay-ui-11213.js','./analysis-11213.js','./analysis-ui-11213.js','./meal-analysis-11213.js','./meal-analysis-ui-11213.js','./insights-11213.js','./insights-ui-11213.js','./stats-profiles-11213.js','./stats-profiles-ui-11213.js','./theme-11213.js','./activity-11213.js','./quality-11213.js','./reminders-11213.js','./onboarding-11213.js','./guided-tour-11213.js','./widgets-11213.js','./session-11213.js','./calendar-icons-11213.js','./local-accounts-11213.js','./workspace-11213.js','./store-11213.js','./reimbursements-11213.js','./boot-11213.js','./account-gate-11213.js','./logic-11213.js','./judging-11213.js','./pdf-11213.js','./compensation-11213.js','./asue-11213.js','./date-utils-11213.js','./records-11213.js','./manifest.webmanifest?v=11213','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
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
