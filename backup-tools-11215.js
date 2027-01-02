// Selective backups are explicitly merge-only. Existing full-backup format is unchanged.
export const PARTIAL_FORMAT='einsatzlog-partial';
const role=r=>String(r.id).startsWith('v125-role-pay-');
const payment=r=>String(r.id).startsWith('v125-role-received-');
const isPay=r=>role(r)||payment(r);
const isSettings=r=>!isPay(r)&&!['v174-backup-status','v183-onboarding','v184-backup-reminder','v1111-annual-reminder'].includes(r.id);
export const groups129=[
 ['incidents','Einsätze',['incidents','keywords','vehicles','incidentRoles']],
 ['duties','Dienste',['duties','templates','dutyCategories']],
 ['education','Lehrgänge & Erfolge',['courses','qualifications','awards','competitions']],
 ['pay','Auszahlungen & Funktionsvergütung',['payouts']],
 ['meals','Verpflegung & Erstattungen',['meals','mealReimbursements']],
 ['tasks','Aufgaben & Beschaffung',['todos','procurement']],
 ['clothing','Bekleidung & Jugendfeuerwehr',['clothing','jfTraining']],
 ['judging','Wertungsrichter',['judging']],
 ['public','Öffentlichkeitsarbeit',['publicPosts','publicIdeas','publicTemplates','publicPlatforms','publicEvents']],
 ['calendar','Kalender & Jahresziele',['manualEvents','customKinds','yearGoals']],
 ['settings','Einstellungen & Profile',[]],
 ['trash','Papierkorb',['trash']]
];
const rowList=(data,t)=>Array.isArray(data[t])?data[t]:[];
const validDate=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
function datesMatch(r,start,end){
 const dates=[r.date,r.startDate,r.endDate,r.start,r.end,r.due,r.paidDate,r.submittedDate,r.returnDate,r.expires,r.until,r.first,...(Array.isArray(r.receipts)?r.receipts.map(x=>x.date):[])].filter(validDate);
 if(Number.isInteger(Number(r.year))&&Number(r.year)>=1900&&Number(r.year)<=2200)return String(r.year)>=start.slice(0,4)&&String(r.year)<=end.slice(0,4);
 if(r.repeat&&r.repeat!=='Keine'&&validDate(r.date)&&r.date<=end&&(!validDate(r.until)||r.until>=start))return true;
 if(!dates.length)return true; // undated, recurring or master records are not silently discarded
 return dates.some(x=>x>=start&&x<=end) || (dates.some(x=>x<start)&&dates.some(x=>x>end));
}
const masters=new Set(['keywords','vehicles','incidentRoles','templates','dutyCategories','publicIdeas','publicTemplates','publicPlatforms','customKinds','trash']);
export function selectedBackup129(snapshot,selected,year='all'){
 if(!Array.isArray(selected)||!selected.length||selected.some(x=>!groups129.some(g=>g[0]===x)))throw Error('Bitte mindestens einen Datenbereich auswählen.');
 if(year!=='all'&&(!/^\d{4}$/.test(String(year))||Number(year)<1900||Number(year)>2200))throw Error('Ungültiges Jahr.');
 const data=snapshot.collections, chosen=new Set(selected), maps=new Map(), required=new Set();
 const start=year+'-01-01',end=year+'-12-31';
 const keep=(t,r)=>{if(!maps.has(t))maps.set(t,new Map());maps.get(t).set(r.id,r);};
 const include=(t,rows,dependency=false)=>{if(!maps.has(t))maps.set(t,new Map());for(const r of rows)keep(t,r);if(dependency)required.add(t)};
 for(const [key,,ts] of groups129)if(chosen.has(key))for(const t of ts)include(t,rowList(data,t).filter(r=>year==='all'||masters.has(t)||datesMatch(r,start,end)));
 if(chosen.has('pay')){
  const prefs=rowList(data,'preferences');
  // Agreement definitions are necessary for the recorded payments; retain them irrespective of year.
  include('preferences',prefs.filter(r=>role(r)||payment(r)&&(year==='all'||datesMatch(r,start,end))));
 }
 if(chosen.has('settings')){
  const prefs=rowList(data,'preferences');
  include('preferences',prefs.filter(isSettings));
  const b=prefs.find(r=>r.id==='v184-backup-reminder'),a=prefs.find(r=>r.id==='v1111-annual-reminder');
  if(b)keep('preferences',{id:b.id,mode:b.mode,days:b.days});
  if(a)keep('preferences',{id:a.id,enabled:a.enabled});
 }
 const refs=(t,ids)=>{const set=new Set(ids.filter(Boolean));if(set.size)include(t,rowList(data,t).filter(r=>set.has(r.id)),true)};
 const rows=t=>[...(maps.get(t)?.values()||[])];
 // Preserve references from selected records, including cross-year records.
 refs('duties',[...rows('courses').flatMap(r=>Array.isArray(r.dutyIds)?r.dutyIds:[]),...rows('jfTraining').map(r=>r.dutyId)]);
 refs('dutyCategories',[...rows('duties'),...rows('templates')].map(r=>r.categoryId));
 refs('vehicles',rows('incidents').map(r=>r.vehicleId));
 refs('incidentRoles',rows('vehicles').flatMap(r=>Array.isArray(r.roleIds)?r.roleIds:[]));
 refs('meals',rows('mealReimbursements').flatMap(r=>Array.isArray(r.receipts)?r.receipts.map(x=>x.id):[]));
 refs('todos',rows('procurement').map(r=>r.todoId));
 refs('customKinds',rows('manualEvents').map(r=>r.category));
 refs('publicPlatforms',rows('publicPosts').flatMap(r=>Array.isArray(r.platforms)?r.platforms:[]));
 return {format:PARTIAL_FORMAT,version:1,exportedAt:snapshot.exportedAt,selection:{groups:[...chosen],year:String(year),dependencies:[...required]},collections:Object.fromEntries([...maps].map(([t,m])=>[t,[...m.values()]]))};
}
export function backupSize129(data){const bytes=x=>new TextEncoder().encode(JSON.stringify(x)).length;return groups129.map(([id,label,ts])=>{let rows=ts.flatMap(t=>rowList(data,t));if(id==='pay')rows=rows.concat(rowList(data,'preferences').filter(isPay));if(id==='settings')rows=rows.concat(rowList(data,'preferences').filter(r=>!isPay(r)));return {id,label,count:rows.length,bytes:rows.length?bytes(rows):0};});}
export function backupYears129(data){
 const years=new Set([new Date().getFullYear()]);
 for(const rows of Object.values(data))if(Array.isArray(rows))for(const r of rows){
  for(const d of [r.date,r.start,r.end,r.endDate,r.due,r.submittedDate,r.paidDate,r.first,r.returnDate,...(Array.isArray(r.receipts)?r.receipts.map(x=>x.date):[])])if(validDate(d))years.add(Number(d.slice(0,4)));
  if(Number(r.year)>=1900&&Number(r.year)<=2200)years.add(Number(r.year));
 }
 return [...years].filter(y=>y>=1900&&y<=2200).sort((a,b)=>b-a);
}
export function formatSize129(b){if(b<1024)return b+' B';if(b<1048576)return (b/1024).toLocaleString('de-DE',{maximumFractionDigits:1})+' KiB';return (b/1048576).toLocaleString('de-DE',{maximumFractionDigits:2})+' MiB';}
