// Versioniertes, erweiterbares Datenschema. Einsätze speichern bewusst keine Zeitstempel.
import {validateReimbursement,reimbursementConflict} from './reimbursements-11215.js';
import {PARTIAL_FORMAT} from './backup-tools-11215.js';
import {databaseName} from './workspace-11215.js';
const VERSION=12;
export const tables=['incidents','duties','templates','todos','procurement','payouts','keywords','dutyCategories','courses','qualifications','clothing','meals','mealReimbursements','preferences','awards','competitions','judging','incidentRoles','vehicles','publicPosts','publicIdeas','publicTemplates','publicPlatforms','publicEvents','customKinds','manualEvents','yearGoals','jfTraining','trash'];
let dbPromise;
function db(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const req=indexedDB.open(databaseName(),VERSION);req.onupgradeneeded=(event)=>{for(const t of tables)if(!req.result.objectStoreNames.contains(t))req.result.createObjectStore(t,{keyPath:'id'});if(!req.transaction.objectStoreNames.contains('incidentRoles'))throw Error('Positionsspeicher fehlt');if(event.oldVersion<9){const r=req.transaction.objectStore('incidentRoles');const presets=['Angriffstruppführer','Angriffstruppmann','Wassertruppführer','Wassertruppmann','Schlauchtruppführer','Schlauchtruppmann','Maschinist','Melder','Gruppenführer','Staffelführer','Truppführer','Sonstige Funktion'];presets.forEach((name,i)=>r.put({id:'preset-position-'+i,name,sort:i}));}};req.onblocked=()=>{dbPromise=null;reject(Error('Datenbank-Update blockiert. Bitte alle anderen EINSATZ.LOG-Fenster schließen und neu laden.'))};req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();dbPromise=null};resolve(req.result)};req.onerror=()=>{dbPromise=null;reject(req.error)}});return dbPromise}
export async function all(table){const d=await db();return new Promise((ok,no)=>{const r=d.transaction(table,'readonly').objectStore(table).getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
export async function put(table,value){const d=await db();return new Promise((ok,no)=>{const tx=d.transaction(table,'readwrite');tx.objectStore(table).put(value);tx.oncomplete=ok;tx.onerror=()=>no(tx.error)})}
export async function remove(table,id){const d=await db();return new Promise((ok,no)=>{const tx=d.transaction([table,...(table==='trash'?[]:['trash'])],'readwrite'),s=tx.objectStore(table);if(table==='trash')s.delete(id);else{const r=s.get(id);r.onsuccess=()=>{if(r.result){tx.objectStore('trash').put({id:crypto.randomUUID(),table,record:r.result,deletedAt:Date.now()});s.delete(id)}}}tx.oncomplete=ok;tx.onerror=()=>no(tx.error)})}
export async function recover(id){const d=await db(),entries=await all('trash'),x=entries.find(r=>r.id===id);if(!x||!tables.includes(x.table)||x.table==='trash')return;return new Promise((ok,no)=>{const tx=d.transaction([x.table,'trash'],'readwrite'),s=tx.objectStore(x.table),r=s.get(x.record.id);r.onsuccess=()=>{if(r.result){tx.abort();return}s.add(x.record);tx.objectStore('trash').delete(id)};tx.oncomplete=ok;tx.onabort=()=>no(Error('ID bereits vorhanden oder Wiederherstellung fehlgeschlagen'));tx.onerror=()=>no(tx.error)})}
export const uid=()=>crypto.randomUUID();
// One consistent snapshot: concurrent writes cannot interleave between tables.
export async function backup(){const d=await db();return new Promise((ok,no)=>{const data={format:'einsatzlog',version:9,exportedAt:new Date().toISOString(),collections:{}};const tx=d.transaction(tables,'readonly');for(const t of tables){const r=tx.objectStore(t).getAll();r.onsuccess=()=>{data.collections[t]=r.result}}tx.oncomplete=()=>ok(data);tx.onabort=()=>no(tx.error||Error('Backup abgebrochen'));tx.onerror=()=>no(tx.error||Error('Backup fehlgeschlagen'))})}

// Abgleichender Import: bestehende IDs und inhaltlich identische Datensätze
// werden nicht erneut eingetragen. Bestehende Datensätze haben Vorrang.
export function validateBackup(data){
 const partial=data?.format===PARTIAL_FORMAT;
 if(!data?.collections||typeof data.collections!=='object'||Array.isArray(data.collections)||(!partial&&(data.format!=='einsatzlog'||!['incidents','duties','templates','todos','procurement','payouts','keywords'].every(t=>Array.isArray(data.collections[t])))))throw Error('Ungültiges FF-Tracker-Backup.');
 if(partial&&(data.version!==1||!Object.keys(data.collections).length||Object.keys(data.collections).some(t=>!tables.includes(t))))throw Error('Ungültiges Teilbackup.');
 for(const [name,values] of Object.entries(data.collections)){
  if(!tables.includes(name))continue;
  if(!Array.isArray(values)||values.length>100000||values.some(x=>!x||typeof x!=='object'||Array.isArray(x)||typeof x.id!=='string'||!x.id))throw Error('Ungültige Einträge in '+name);
  if(name==='mealReimbursements')values.forEach(validateReimbursement);
  if(new Set(values.map(x=>x.id)).size!==values.length)throw Error('Doppelte Datensatz-ID in '+name+'. Bitte die Sicherung prüfen.');
 }
 return true;
}
function partialConflict129(table,ids,x){return table==='mealReimbursements'&&reimbursementConflict([...ids.values()],x)||table==='payouts'&&[...ids.values()].some(r=>Number(r.year)===Number(x.year)&&Number(r.quarter)===Number(x.quarter));}
function fingerprint(entry){const o={};for(const k of Object.keys(entry).sort())if(k!=='id')o[k]=entry[k];return JSON.stringify(o)}
// Reiner Lesetest vor jeder Übernahme. Entspricht den Regeln des abgleichenden Imports.
export async function previewBackup(data){
 validateBackup(data);
 const summary={added:0,existing:0,contentDuplicates:0,conflicts:0,byTable:{}};
 for(const table of tables.filter(t=>Object.hasOwn(data.collections,t))){
  const entries=await all(table),ids=new Map(entries.map(x=>[x.id,x]));
  const prints=new Set(entries.map(fingerprint));
  const local={added:0,existing:0,contentDuplicates:0,conflicts:0};
  for(const x of data.collections[table]||[]){
   if(ids.has(x.id)){local.existing++;if(fingerprint(ids.get(x.id))!==fingerprint(x))local.conflicts++;continue}
   if(data.format===PARTIAL_FORMAT&&partialConflict129(table,ids,x)){local.conflicts++;continue}
   const fp=fingerprint(x);
   if(data.format!==PARTIAL_FORMAT&&prints.has(fp)&&!['incidents','duties'].includes(table)){local.contentDuplicates++;continue}
   ids.set(x.id,x);prints.add(fp);local.added++;
  }
  summary.byTable[table]=local;
  for(const key of ['added','existing','contentDuplicates','conflicts'])summary[key]+=local[key];
 }
 return summary;
}
export async function mergeBackup(data){
 validateBackup(data);
 const d=await db();return new Promise((ok,no)=>{
  const present=tables.filter(t=>Object.hasOwn(data.collections,t));const tx=d.transaction(present,'readwrite'),summary={added:0,existing:0,contentDuplicates:0,conflicts:0,byTable:{}};
  for(const table of present){
   const incoming=data.collections[table]||[],s=tx.objectStore(table),req=s.getAll();
   req.onsuccess=()=>{
    const entries=req.result,ids=new Map(entries.map(x=>[x.id,x]));
    const prints=new Set(entries.map(fingerprint));
    const local={added:0,existing:0,contentDuplicates:0,conflicts:0};
    for(const x of incoming){
     if(ids.has(x.id)){local.existing++;if(fingerprint(ids.get(x.id))!==fingerprint(x))local.conflicts++;continue}
     if(data.format===PARTIAL_FORMAT&&partialConflict129(table,ids,x)){local.conflicts++;continue}
     const fp=fingerprint(x);if(data.format!==PARTIAL_FORMAT&&prints.has(fp)&&!['incidents','duties'].includes(table)){local.contentDuplicates++;continue}
     s.put(x);ids.set(x.id,x);prints.add(fp);local.added++;
    }
    summary.byTable[table]=local;
    for(const key of ['added','existing','contentDuplicates','conflicts'])summary[key]+=local[key];
   };
  }
  tx.oncomplete=()=>ok(summary);
  tx.onerror=()=>no(tx.error||Error('Backup-Abgleich fehlgeschlagen'));
  tx.onabort=()=>no(tx.error||Error('Backup-Abgleich abgebrochen'));
 });
}

// A legacy backup does not describe stores which did not exist at its creation.
// Only stores explicitly present in the file may be replaced.
export async function restore(data){validateBackup(data);if(data.format===PARTIAL_FORMAT)throw Error('Teilbackups können nur abgeglichen, nicht zur Wiederherstellung verwendet werden.');const present=tables.filter(t=>Object.hasOwn(data.collections,t));const d=await db();return new Promise((ok,no)=>{const tx=d.transaction(present,'readwrite');for(const t of present){const s=tx.objectStore(t);s.clear();for(const entry of data.collections[t])s.put(entry)}tx.oncomplete=ok;tx.onabort=()=>no(tx.error||Error('Wiederherstellung abgebrochen'));tx.onerror=()=>no(tx.error||Error('Wiederherstellung fehlgeschlagen'))})}

// Mehrere Bekleidungsbewegungen innerhalb EINER IndexedDB-Transaktion.
// Aktualisierte Rückgaben werden vor der Prüfung neuer Vergaben berücksichtigt.
export async function changeClothing(updates=[],additions=[]){
 const d=await db();return new Promise((ok,no)=>{
  const tx=d.transaction('clothing','readwrite'),store=tx.objectStore('clothing');
  const req=store.getAll();let failed=false;
  req.onsuccess=()=>{
   const existing=req.result,ids=new Set(existing.map(x=>x.id));
   if(updates.some(x=>!ids.has(x.id))||additions.some(x=>ids.has(x.id))){failed=true;tx.abort();return}
   const changed=new Map(updates.map(x=>[x.id,x]));
   const final=existing.map(x=>changed.get(x.id)||x).concat(additions);
   const norm=s=>String(s||'').trim().replace(/\s+/g,'').toLocaleUpperCase('de-DE');
   const active=new Set();
   for(const item of final.filter(x=>!x.returnDate)){
    const n=norm(item.number);
    if(!n||active.has(n)){failed=true;tx.abort();return}
    active.add(n);
   }
   for(const item of updates.concat(additions))store.put(item);
  };
  req.onerror=()=>{failed=true};
  tx.oncomplete=()=>ok();
  tx.onabort=()=>no(new Error(failed?'Bekleidungsnummer schon aktiv vergeben oder Datensatz nicht vorhanden.':'Bekleidung konnte nicht gespeichert werden.'));
  tx.onerror=()=>{};
 })
}

// Only preference records, no new stores or database upgrade. Preserve unknown fields.
export async function saveOnboarding183(owner,flags,patches=[]){const d=await db();return new Promise((ok,no)=>{const tx=d.transaction('preferences','readwrite'),s=tx.objectStore('preferences'),r=s.getAll();r.onsuccess=()=>{const byId=new Map(r.result.map(x=>[x.id,x]));const prev=byId.get('v183-onboarding');const marker=prev?.owner===owner?prev:{id:'v183-onboarding',owner};if(flags.setupDone&&!marker.setupDone)for(const patch of patches)s.put({...byId.get(patch.id),...patch});s.put({...marker,...flags,id:'v183-onboarding',owner})};tx.oncomplete=()=>ok();tx.onabort=()=>no(tx.error||Error('Einrichtung nicht gespeichert'));tx.onerror=()=>no(tx.error||Error('Einrichtung nicht gespeichert'))})}

// Transactional uniqueness: a meal may only belong to one active receipt batch.
export async function saveReimbursement1113(record){validateReimbursement(record);const d=await db();return new Promise((ok,no)=>{const tx=d.transaction(['mealReimbursements','meals'],'readwrite'),s=tx.objectStore('mealReimbursements');let failure;const r=s.getAll(),m=tx.objectStore('meals').getAll();let ready=0;const check=()=>{if(++ready!==2)return;try{const old=r.result.find(x=>x.id===record.id);if(reimbursementConflict(r.result,record))throw Error('Eine Verpflegung ist bereits einer anderen Erstattung zugeordnet.');for(const receipt of record.receipts){if(!old?.receipts.some(x=>x.id===receipt.id)){const src=m.result.find(x=>x.id===receipt.id);if(!src||Number(src.costCents||0)!==receipt.costCents)throw Error('Verpflegung wurde geändert. Bitte neu laden.');}}s.put(record);}catch(err){failure=err;tx.abort();}};r.onsuccess=check;m.onsuccess=check;tx.oncomplete=ok;tx.onabort=()=>no(failure||tx.error||Error('Erstattung nicht gespeichert.'));tx.onerror=()=>{};});}
