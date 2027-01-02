const root=document.querySelector('#app');
const VERSION='1.12.15';
let errorShown=false;
function node(tag,text){const el=document.createElement(tag);if(text!=null)el.textContent=text;return el}
function showStartError(message,error){
 errorShown=true;
 console.error('FF-Tracker '+VERSION+': Startfehler',error||message);
 root.hidden=false;
 const panel=node('main');panel.className='ff-start-error126';panel.setAttribute('role','alert');
 const h=node('h1','FF-Tracker konnte nicht starten');
 panel.append(node('p','FF-Tracker · '+VERSION),h,node('p',message),node('p','Deine lokalen Daten werden durch erneutes Laden nicht gelöscht. Bitte lösche weder App noch Websitedaten.'));
 const b=node('button','App-Dateien erneut laden');b.type='button';
 b.onclick=async()=>{b.disabled=true;b.textContent='Aktualisiere App-Dateien …';
  // Recheck the application worker only; never clear browser data or IndexedDB.
  if('serviceWorker' in navigator){try{await Promise.race([navigator.serviceWorker.getRegistration().then(r=>r?.update()),new Promise(resolve=>setTimeout(resolve,3000))])}catch(e){console.warn('App-Dateien konnten nicht aktualisiert werden',e)}}
  const u=new URL(location.href);u.searchParams.set('ff-reload',Date.now().toString());location.replace(u.href);
 };
 panel.append(b);
 if(error){const technical=node('details');technical.append(node('summary','Technische Fehlerdetails'),node('pre',String(error.name||'Fehler')+': '+String(error.message||error).slice(0,600)));panel.append(technical)}
 root.replaceChildren(panel);
}
window.ffStartupError1126=showStartError;
// Register independently from the account/main module so a broken chunk cannot block updates.
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(e=>console.warn('Offline-Serviceworker:',e));
// Do not wait for service-worker activation before showing the app.
const timer=setTimeout(()=>{if(!errorShown)showStartError('Der Start dauert ungewöhnlich lange. Prüfe deine Internetverbindung und ob alle Dateien der Version hochgeladen wurden.')},35000);
import('./account-gate-11215.js').catch(e=>showStartError('Die App-Dateien konnten nicht vollständig geladen werden. Stelle sicher, dass alle Dateien der Version 1.12.15 am gleichen Ort liegen.',e)).finally(()=>clearTimeout(timer));
