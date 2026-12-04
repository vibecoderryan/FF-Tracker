// Local device profiles. This is a UI access barrier, not database encryption.
const DB='einsatzlog-local-profiles-v1', ITER=600000;
let opening;
function db(){if(!opening)opening=new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{const s=r.result.createObjectStore('accounts',{keyPath:'id'});s.createIndex('usernameKey','usernameKey',{unique:true})};r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();opening=null};ok(r.result)};r.onerror=()=>{opening=null;no(r.error)};r.onblocked=()=>{opening=null;no(Error('Kontenspeicher blockiert. Andere App-Fenster schließen.'))}});return opening}
function read(method,arg){return db().then(d=>new Promise((ok,no)=>{const r=d.transaction('accounts').objectStore('accounts')[method](arg);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}))}
export const accountCount=()=>read('count');
const clean=(v,max=120)=>String(v??'').trim().normalize('NFC').slice(0,max);
export const usernameKey=v=>clean(v,80).toLocaleLowerCase('de-DE');
function profile(v){const p={firebrigade:clean(v.firebrigade),municipality:clean(v.municipality),name:clean(v.name),username:clean(v.username||v.name,80)};if(Object.values(p).some(x=>!x))throw Error('Bitte alle Profilangaben ausfüllen.');return {...p,usernameKey:usernameKey(p.username)}}
function password(p){if(typeof p!=='string'||p.length<8||p.length>256)throw Error('Das Passwort muss 8 bis 256 Zeichen lang sein.');return p}
const hex=b=>Array.from(b,x=>x.toString(16).padStart(2,'0')).join('');
const bytes=s=>Uint8Array.from(s.match(/../g)||[],x=>parseInt(x,16));
async function derive(p,salt,iterations=ITER){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:bytes(salt),iterations},k,256)))}
async function credential(p){const salt=hex(crypto.getRandomValues(new Uint8Array(16)));return {salt,hash:await derive(password(p),salt),iterations:ITER}}
async function matches(a,p){if(!a||typeof p!=='string'||p.length>256)return false;const h=await derive(p,a.salt,a.iterations);let diff=h.length^a.hash.length;for(let i=0;i<h.length;i++)diff|=h.charCodeAt(i)^a.hash.charCodeAt(i);return diff===0}
const view=a=>Object.freeze({id:a.id,database:a.database,username:a.username,name:a.name,firebrigade:a.firebrigade,municipality:a.municipality,setup183:a.setup183===true});
export async function registerAccount(values,pw){const fields=profile(values),cred=await credential(pw),id=crypto.randomUUID(),d=await db();return new Promise((ok,no)=>{const tx=d.transaction('accounts','readwrite'),s=tx.objectStore('accounts'),count=s.count();let a;count.onsuccess=()=>{a={...fields,...cred,id,setup183:true,database:count.result===0?'einsatzlog-db':'einsatzlog-local-account-'+id};s.add(a)};tx.oncomplete=()=>ok(view(a));tx.onabort=()=>no(Error(tx.error?.name==='ConstraintError'?'Dieser Benutzername ist bereits vergeben.':'Konto konnte nicht gespeichert werden.'));tx.onerror=()=>{}})}
let failures=0, nextAttempt=0;
export async function loginAccount(username,pw){if(Date.now()<nextAttempt)throw Error('Bitte kurz warten und erneut versuchen.');const d=await db(),a=await new Promise((ok,no)=>{const r=d.transaction('accounts').objectStore('accounts').index('usernameKey').get(usernameKey(username));r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});const valid=a?await matches(a,pw):(await derive(String(pw).slice(0,256),'00000000000000000000000000000000'),false);if(!valid){failures++;nextAttempt=Date.now()+Math.min(8000,Math.max(0,failures-2)*1000);throw Error('Benutzername oder Passwort ist falsch.')}failures=0;nextAttempt=0;return view(a)}
export async function updateAccount(id,values,currentPassword,newPassword=''){const original=await read('get',id);if(!await matches(original,currentPassword))throw Error('Das aktuelle Passwort ist falsch.');const fields=profile(values),cred=newPassword?await credential(newPassword):{},d=await db();return new Promise((ok,no)=>{const tx=d.transaction('accounts','readwrite'),s=tx.objectStore('accounts'),r=s.get(id);let updated;r.onsuccess=()=>{if(!r.result||r.result.hash!==original.hash||r.result.usernameKey!==original.usernameKey){tx.abort();return}updated={...r.result,...fields,...cred};if(newPassword){delete updated.pin181;delete updated.session181;updated.pinFailures181=0}s.put(updated)};tx.oncomplete=()=>ok(view(updated));tx.onabort=()=>no(Error(tx.error?.name==='ConstraintError'?'Dieser Benutzername ist bereits vergeben.':'Änderung fehlgeschlagen. Bitte erneut anmelden.'));tx.onerror=()=>{}})}

// 1.8.1: local UI session credentials and optional PIN. No database encryption.
const timeouts181=[0,5,15,30,60];
const policy181=a=>({timeout:timeouts181.includes(a?.timeout181)?a.timeout181:30,pin:!!a?.pin181,pinLength:a?.pin181?.length||4});
export async function accountPolicy181(id){return policy181(await read('get',id))}
async function mutate181(id,fn){const d=await db();return new Promise((ok,no)=>{const tx=d.transaction('accounts','readwrite'),s=tx.objectStore('accounts'),r=s.get(id);let result,err;r.onsuccess=()=>{try{if(!r.result)throw Error('Konto nicht gefunden.');result=fn(r.result);s.put(r.result)}catch(e){err=e;tx.abort()}};tx.oncomplete=()=>ok(result);tx.onabort=()=>no(err||tx.error||Error('Kontenspeicher konnte nicht aktualisiert werden.'))})}
const digest181=async t=>hex(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t))));
export async function startSession181(id){const token=hex(crypto.getRandomValues(new Uint8Array(32))),hash=await digest181(token);const policy=await mutate181(id,a=>{a.session181=hash;a.pinFailures181=0;return policy181(a)});return {id,token,timeout:policy.timeout,last:Date.now()}}
export async function resumeSession181(s){if(!s||typeof s.id!=='string'||!/^([0-9a-f]{64})$/.test(s.token)||!Number.isFinite(s.last))return null;const a=await read('get',s.id);if(!a||a.session181!==await digest181(s.token))return null;const p=policy181(a),now=Date.now();if(!p.timeout||s.last>now||now-s.last>=p.timeout*60000)return null;return {account:view(a),policy:p}}
export async function invalidateSession181(id,token){if(!id||!token)return;const hash=await digest181(token);await mutate181(id,a=>{if(a.session181===hash)delete a.session181})}
export async function configureSecurity181(id,pw,timeout,mode,pin='',repeat=''){if(!timeouts181.includes(timeout)||!['keep','set','remove'].includes(mode))throw Error('Ungültige Sicherheitseinstellung.');const a=await read('get',id);if(!await matches(a,pw))throw Error('Das aktuelle Passwort ist falsch.');let cred;if(mode==='set'){if(!/^\d{4}(\d{2})?$/.test(pin)||pin!==repeat)throw Error('PIN muss aus 4 oder 6 Ziffern bestehen. Beide Eingaben müssen übereinstimmen.');const salt=hex(crypto.getRandomValues(new Uint8Array(16)));cred={salt,hash:await derive(pin,salt),iterations:ITER,length:pin.length}}return mutate181(id,x=>{if(x.hash!==a.hash)throw Error('Passwort wurde geändert.');x.timeout181=timeout;if(mode==='set')x.pin181=cred;if(mode==='remove')delete x.pin181;x.pinFailures181=0;return policy181(x)})}
export async function pinAvailable181(id){if(!id)return null;const a=await read('get',id);return a?.pin181&&Number(a.pinFailures181||0)<5?{length:a.pin181.length}:null}
export async function loginPin181(id,pin){const a=await mutate181(id,x=>{if(!x.pin181||Number(x.pinFailures181||0)>=5)throw Error('Bitte mit Benutzername und Passwort anmelden.');x.pinFailures181=Number(x.pinFailures181||0)+1;return {...x}});if(!await matches(a.pin181,pin))throw Error(a.pinFailures181>=5?'PIN gesperrt. Bitte mit Passwort anmelden.':'PIN falsch. Noch '+(5-a.pinFailures181)+' Versuche.');const latest=await read('get',id);if(!latest||latest.pin181?.hash!==a.pin181.hash)throw Error('PIN wurde geändert.');return view(latest)}

// Resolve the only local account after upgrading from versions which forgot the last account on logout. Never choose between multiple accounts automatically.
export async function solePinAccount186(){if(await accountCount()!==1)return null;const keys=await read("getAllKeys");const id=keys[0];return await pinAvailable181(id)?id:null;}

// Only the three appearance preference records are read before login, never personal operational records.
// Opening an absent database is aborted; this does not create or migrate a workspace.
export async function loginAppearance187(lastId){
 let a=lastId?await read('get',lastId):null;
 if(!a&&await accountCount()===1){const keys=await read('getAllKeys');a=await read('get',keys[0]);}
 if(!a||!(a.database==='einsatzlog-db'||a.database==='einsatzlog-local-account-'+a.id))return [];
 return new Promise(resolve=>{let settled=false;const finish=v=>{if(settled)return;settled=true;clearTimeout(timer);resolve(v);};const timer=setTimeout(()=>finish([]),1800);const req=indexedDB.open(a.database);
 req.onupgradeneeded=()=>{req.transaction.abort();finish([])};req.onerror=()=>finish([]);req.onblocked=()=>finish([]);
 req.onsuccess=()=>{const d=req.result;if(settled||!d.objectStoreNames.contains('preferences')){d.close();finish([]);return;}try{const tx=d.transaction('preferences','readonly'),store=tx.objectStore('preferences'),rows=[];for(const id of ['v174-theme','v17-ui','v172-ui']){const q=store.get(id);q.onsuccess=()=>{if(q.result)rows.push(q.result)}}tx.oncomplete=()=>{d.close();finish(rows)};tx.onabort=()=>{d.close();finish([])};tx.onerror=()=>{d.close();finish([])}}catch(e){d.close();finish([])}};
 });
}
