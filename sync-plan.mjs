// Pure planning logic. Does not read the user's database, contact a server or write data.
export const collections = Object.freeze(['incidents','duties','templates','todos','procurement','payouts','keywords','dutyCategories','courses','qualifications','clothing','meals','preferences','awards','competitions','judging','incidentRoles','vehicles','publicPosts','publicIdeas','publicTemplates','publicPlatforms','publicEvents','customKinds','manualEvents','yearGoals','jfTraining','trash']);
const requiredLegacy = collections.slice(0,7);
function canonical(x){
  if(x===null||typeof x==='string'||typeof x==='boolean'||(typeof x==='number'&&Number.isFinite(x)))return JSON.stringify(x);
  if(Array.isArray(x))return '['+x.map(canonical).join(',')+']';
  if(x&&typeof x==='object'&&Object.getPrototypeOf(x)===Object.prototype)return '{'+Object.keys(x).sort().map(k=>JSON.stringify(k)+':'+canonical(x[k])).join(',')+'}';
  throw new TypeError('Expected JSON-compatible value');
}
function verifyRow(x,collection,id,remote=false){
  if(x==null)return;
  if(typeof x!=='object'||typeof x.deleted!=='boolean'||(x.deleted?x.payload!==null:(!x.payload||typeof x.payload!=='object'||Array.isArray(x.payload)||x.payload.id!==id)))throw Error('Invalid record '+collection+':'+id);
  if(remote&&(!Number.isSafeInteger(x.revision)||x.revision<1))throw Error('Invalid revision');
  if(x.collection!==undefined&&x.collection!==collection||x.record_id!==undefined&&x.record_id!==id)throw Error('Record identity mismatch');
  canonical(x.payload);
}
const same=(a,b)=>a!=null&&b!=null&&a.deleted===b.deleted&&canonical(a.payload)===canonical(b.payload);
export function planRecord({collection,id,local=null,base=null,remote=null}){
  if(!collections.includes(collection)||typeof id!=='string'||!id||id.length>512)throw Error('Unknown collection or ID');
  verifyRow(local,collection,id);verifyRow(base,collection,id,true);verifyRow(remote,collection,id,true);
  const result=(action,reason,extra={})=>({action,reason,collection,id,...extra});
  const pull=()=>result('pull','Cloudstand übernehmen; kein Upload',{record:remote});
  const push=()=>result('push','Änderung mit erwarteter Revision',{expectedRevision:remote?.revision??0,deleted:local.deleted,payload:local.payload});
  const conflict=reason=>result('conflict',reason,{local,base,remote});
  // No hard-deletion inference from missing local records or partial backups.
  if(base&&!remote)return conflict('Serverstand fehlt trotz bekannter Revision');
  if(base&&remote&&(remote.revision<base.revision||remote.revision===base.revision&&!same(base,remote)))return conflict('Serverrevision inkonsistent');
  if(!local)return remote?pull():result('noop','Kein Datensatz vorhanden');
  if(!remote){if(local.deleted)return result('noop','Kein bekannter Serverdatensatz zum Löschen');return push()}
  if(same(local,remote))return result('adopt','Inhalt bereits identisch',{record:remote});
  if(!base)return conflict('Erster Abgleich: dieselbe ID mit unterschiedlichen Inhalten');
  if(same(local,base))return pull();
  if(same(remote,base))return push();
  return conflict('Beide Geräte haben denselben Datensatz unterschiedlich geändert');
}
export function inspectLegacyBackup(data){
  if(data?.format!=='einsatzlog'||!data.collections||typeof data.collections!=='object'||Array.isArray(data.collections)||!requiredLegacy.every(t=>Array.isArray(data.collections[t])))throw Error('Ungültiges EINSATZ.LOG-Backup');
  const unknown=Object.keys(data.collections).filter(t=>!collections.includes(t));
  if(unknown.length)throw Error('Unbekannte Datenspeicher: '+unknown.join(', '));
  const rows=[];const counts={};const missing=[];
  for(const collection of collections){
    if(!(collection in data.collections)){missing.push(collection);counts[collection]=0;continue}
    const values=data.collections[collection];if(!Array.isArray(values)||values.length>100000)throw Error('Ungültige Sammlung: '+collection);
    const ids=new Set();
    for(const entry of values){
      if(!entry||typeof entry.id!=='string'||!entry.id||entry.id.length>512||ids.has(entry.id))throw Error('Ungültige oder doppelte ID in '+collection);
      ids.add(entry.id);verifyRow({deleted:false,payload:entry},collection,entry.id);rows.push({collection,id:entry.id,local:{deleted:false,payload:structuredClone(entry)}});
    }
    counts[collection]=values.length;
  }
  return {total:rows.length,counts,missing,rows,requiresAccountConfirmation:true,mode:'preview-only'};
}
