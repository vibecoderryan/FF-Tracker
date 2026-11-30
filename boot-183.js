const root=document.querySelector('#app');
function showError(message){root.replaceChildren();const p=document.createElement('p');p.textContent=message;const b=document.createElement('button');b.textContent='Erneut laden';b.onclick=()=>location.reload();root.append(p,b);}
// Keep startup errors visible even if a dependency cannot be downloaded.
const timer=setTimeout(()=>showError('Start dauert zu lange. Bitte Internetverbindung und hochgeladene App-Dateien prüfen. Deine Daten werden nicht gelöscht.'),35000);
import('./account-gate-183.js').catch(()=>showError('Startfehler. Bitte prüfe, ob sämtliche Dateien der Version 1.8.0 Beta 3 hochgeladen wurden, und lade erneut.')).finally(()=>clearTimeout(timer));
