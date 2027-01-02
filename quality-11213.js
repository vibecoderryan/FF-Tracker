import {parseDateUTC,inferredDutyEndDate,dutyMinutes} from './date-utils-11213.js';
export const visibleKinds=(base,hidden)=>base.filter(([k])=>!hidden?.has(k));
export function compareSummary(data,start,end,minutesOf,incidentCents,dutyCents){
 if(!parseDateUTC(start)||!parseDateUTC(end)||start>end)return null;
 const includes=x=>x.date>=start&&x.date<=end;
 const i=data.incidents.filter(includes),d=data.duties.filter(includes);
 return {incidents:i.length,duties:d.filter(x=>x.courseCreditMinutes===undefined).length,minutes:d.reduce((n,x)=>n+minutesOf(x),0),cents:i.reduce((n,x)=>n+incidentCents(x),0)+d.filter(x=>x.courseCreditMinutes===undefined).reduce((n,x)=>n+dutyCents(x),0)};
}
export function monthSummary(data,ym,...args){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(ym))return null;const [y,m]=ym.split('-').map(Number),last=new Date(Date.UTC(y,m,0)).getUTCDate();return compareSummary(data,ym+'-01',ym+'-'+last,...args)}
export function backupDue(last,days=30,now=Date.now()){if(![7,14,30,60,90].includes(days))return false;const stamp=Date.parse(last);return !Number.isFinite(stamp)||now-stamp>=days*86400000}
export function accountExport(snapshot,profile){const {name,firebrigade,municipality,username}=profile||{};return {...snapshot,profile:{name,firebrigade,municipality,username},profileNote:'Profilangaben dienen als Referenz. Zugangsdaten, PIN, Sitzung und Widget-Freigaben werden nicht exportiert. Import übernimmt Daten und Einstellungen, nicht die Kontoregistrierung.'}}
export function checkRecords(data){const warnings=[];const rows=t=>Array.isArray(data[t])?data[t]:[];const ids=t=>new Set(rows(t).map(x=>x.id));const add=(area,msg)=>warnings.push({area,msg});
 const norm=v=>String(v??'').trim().toLocaleLowerCase('de-DE');
 const duplicates=(t,label,key)=>{const m=new Map();for(const x of rows(t)){const k=key(x);if(!k)continue;const a=m.get(k)||[];a.push(x);m.set(k,a)}for(const a of m.values())if(a.length>1)add(label,`${a.length} ähnliche Einträge: ${a[0].date||a[0].title||''} · ${a[0].keyword||a[0].name||a[0].title||''}`)};
 duplicates('incidents','Einsätze',x=>JSON.stringify([x.date,norm(x.keyword),x.vehicleId||'',norm(x.position)]));
 duplicates('duties','Dienste',x=>JSON.stringify([x.date,inferredDutyEndDate(x),x.start,x.end,norm(x.name),x.categoryId||'']));
 duplicates('payouts','Vergütung',x=>JSON.stringify([Number(x.year),Number(x.quarter)]));
 const cats=ids('dutyCategories'),duties=ids('duties'),kinds=ids('customKinds'),courseLinks=new Set();
 for(const x of rows('duties')){if(!parseDateUTC(x.date)||dutyMinutes(x)<=0)add('Dienste',`Zeitangaben prüfen: ${x.name||x.id}`);if(x.categoryId&&!cats.has(x.categoryId))add('Dienste',`Historische/fehlende Kategorie: ${x.name||x.id}`)}
 for(const x of rows('courses')){for(const id of new Set(Array.isArray(x.dutyIds)?x.dutyIds:[])){if(!duties.has(id))add('Lehrgänge',`Verknüpfter Dienst fehlt: ${x.title||x.id}`);if(x.status==='abgeschlossen'){if(courseLinks.has(id))add('Lehrgänge',`Dienst mehreren abgeschlossenen Lehrgängen zugeordnet: ${x.title||x.id}`);courseLinks.add(id)}}}
 for(const x of rows('manualEvents'))if(x.category&&!kinds.has(x.category))add('Kalender',`Termin mit fehlender Kategorie: ${x.title||x.id}`);
 for(const x of rows('jfTraining'))if(x.dutyId&&!duties.has(x.dutyId))add('Jugendfeuerwehr',`Verknüpfter Dienst fehlt: ${x.title||x.id}`);
 const todo=ids('todos');for(const x of rows('procurement'))if(x.todoId&&!todo.has(x.todoId))add('Technik',`Verknüpfte Aufgabe fehlt: ${x.title||x.id}`);
 return warnings;
}
