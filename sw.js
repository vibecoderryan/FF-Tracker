const CACHE='einsatzlog-v1-12-0';
const ASSETS=['./','./index.html','./styles-1120.css','./main-1120.js','./analysis-1120.js','./analysis-ui-1120.js','./theme-1120.js','./activity-187.js','./quality-184.js','./reminders-1120.js','./onboarding-1120.js','./guided-tour-1120.js','./widgets-1120.js','./session-181.js','./calendar-icons-175.js','./local-accounts-188.js','./workspace-183.js','./store-184.js','./reimbursements-1120.js','./boot-1120.js','./account-gate-1120.js','./logic.js','./judging.js','./pdf-1120.js','./compensation.js','./asue.js','./date-utils.js','./records-184.js','./manifest.webmanifest?v=1120','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('einsatzlog-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.status>=500)throw Error("Server nicht verfügbar");return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))).then(r=>r||new Response('FF-Tracker ist offline. Bitte einmal online öffnen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));return;}
 const known=ASSETS.some(path=>new URL(path,self.registration.scope).href===url.href);if(!known)return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
