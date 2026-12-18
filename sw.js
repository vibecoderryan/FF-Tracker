const CACHE='einsatzlog-v1-11-9';
const ASSETS=['./','./index.html','./styles-1119.css','./main-1119.js','./theme-1119.js','./activity-187.js','./quality-184.js','./reminders-1119.js','./onboarding-1119.js','./guided-tour-1119.js','./widgets-1119.js','./session-181.js','./calendar-icons-175.js','./local-accounts-188.js','./workspace-183.js','./store-184.js','./reimbursements-1119.js','./boot-1119.js','./account-gate-1119.js','./logic.js','./judging.js','./pdf-1119.js','./compensation.js','./asue.js','./date-utils.js','./records-184.js','./manifest.webmanifest?v=1119','./icon.svg','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('einsatzlog-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const url=new URL(e.request.url);if(e.request.method!=='GET'||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{if(r.status>=500)throw Error("Server nicht verfügbar");return r}).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))).then(r=>r||new Response('FF-Tracker ist offline. Bitte einmal online öffnen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})));return;}
 const known=ASSETS.some(path=>new URL(path,self.registration.scope).href===url.href);if(!known)return;
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
