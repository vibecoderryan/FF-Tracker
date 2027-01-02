// Special-function compensation: planned dues and manually documented payments.
// Existing incident, duty, reimbursement and bar calculations never read these records.
import {parseDateUTC} from './date-utils-11215.js';
export const rolePrefix125='v125-role-pay-';
export const paymentPrefix125='v125-role-received-';
export const intervals125=[[1,'Monatlich'],[2,'Alle 2 Monate'],[3,'Vierteljährlich'],[6,'Halbjährlich'],[12,'Jährlich'],[0,'Einmalig']];
export const validDate125=d=>typeof d==='string'&&d>='1900-01-01'&&d<='2200-12-31'&&!!parseDateUTC(d);
const validCents=n=>Number.isSafeInteger(n)&&n>0&&n<=10000000;
export function cleanRole125(raw){
 const title=String(raw.title??'').trim(),first=String(raw.first??''),end=String(raw.end??''),interval=Number(raw.interval);
 if(!title||title.length>100)throw Error('Bitte eine Funktionsbezeichnung eingeben (max. 100 Zeichen).');
 if(!validCents(raw.cents))throw Error('Bitte einen Betrag zwischen 0,01 € und 100.000 € eingeben.');
 if(!intervals125.some(([n])=>n===interval)||raw.interval===''||raw.interval==null)throw Error('Bitte einen Auszahlungsrhythmus wählen.');
 if(!validDate125(first)||end&&(!validDate125(end)||end<first))throw Error('Bitte gültige Auszahlungsdaten eingeben. Das Ende darf nicht vor dem ersten Termin liegen.');
 return {title,cents:raw.cents,first,end,interval};
}
export function dueDates125(role,from,to){
 if(!validDate125(from)||!validDate125(to)||from>to)return [];
 const r=cleanRole125(role),last=r.end&&r.end<to?r.end:to;
 if(r.first>last)return [];
 if(!r.interval)return r.first>=from?[r.first]:[];
 const [y,m,d]=r.first.split('-').map(Number),[fy,fm]=from.split('-').map(Number);
 const anchor=y*12+m-1;let i=Math.max(0,Math.floor((fy*12+fm-1-anchor)/r.interval));
 const dates=[];
 for(;i<=3612;i++){
  const month=anchor+i*r.interval,ty=Math.floor(month/12),tm=month%12;
  if(ty>2200)break;
  const day=Math.min(d,new Date(Date.UTC(ty,tm+1,0)).getUTCDate());
  const iso=String(ty)+'-'+String(tm+1).padStart(2,'0')+'-'+String(day).padStart(2,'0');
  if(iso>last)break;if(iso>=from)dates.push(iso);
 }
 return dates;
}
export function cleanPayment125(raw,role,now){
 const due=String(raw.due??''),date=String(raw.date??'');
 if(!role||!validDate125(due)||!dueDates125(role,due,due).length)throw Error('Dieser Auszahlungstermin ist nicht mehr vorhanden.');
 if(!validCents(raw.cents))throw Error('Bitte einen gültigen erhaltenen Betrag eingeben.');
 if(!validDate125(date)||!validDate125(now)||date>now)throw Error('Bitte das tatsächliche Auszahlungsdatum eingeben (nicht in der Zukunft).');
 return {roleId:role.id,due,date,cents:raw.cents};
}
export function records125(preferences=[]){
 const roles=[],payments=[];
 for(const raw of preferences){
  if(typeof raw?.id!=='string')continue;
  if(raw.id.startsWith(rolePrefix125)){try{roles.push({id:raw.id,...cleanRole125(raw)})}catch{}}
 }
 const byId=new Map(roles.map(r=>[r.id,r]));
 for(const raw of preferences){
  if(typeof raw?.id!=='string'||!raw.id.startsWith(paymentPrefix125))continue;
  try{const role=byId.get(raw.roleId);payments.push({id:raw.id,...cleanPayment125(raw,role,'2200-12-31')})}catch{}
 }
 return {roles:roles.sort((a,b)=>a.title.localeCompare(b.title,'de')||a.first.localeCompare(b.first)),payments};
}
export function editRole125(prior,raw,payments){
 const next=cleanRole125(raw),linked=payments.filter(p=>p.roleId===prior?.id);
 if(linked.length){
  if(['cents','interval','first'].some(k=>next[k]!==prior[k]))throw Error('Für diese Funktion sind Zahlungen erfasst. Beende die bisherige Vereinbarung und lege bei einem neuen Betrag oder Rhythmus eine neue an.');
  if(linked.some(p=>!dueDates125(next,p.due,p.due).length))throw Error('Das Enddatum darf keinen bereits dokumentierten Auszahlungstermin ausschließen.');
 }
 return next;
}
export function overview125(records,year,now){
 const from=String(year)+'-01-01',to=String(year)+'-12-31';
 if(!validDate125(from)||!validDate125(to)||!validDate125(now))throw Error('Ungültiger Zeitraum.');
 const groups=new Map();
 for(const p of records.payments){const key=p.roleId+'|'+p.due;const list=groups.get(key)||[];list.push(p);groups.set(key,list)}
 const roles=records.roles.map(role=>{
  const rows=dueDates125(role,from,to).map(due=>{
   const payments=(groups.get(role.id+'|'+due)||[]).slice().sort((a,b)=>a.date.localeCompare(b.date));
   const received=payments.reduce((n,p)=>n+p.cents,0);
   return {due,payments,received,expected:role.cents,remaining:Math.max(0,role.cents-received),isDue:due<=now};
  });
  const lastKnown=records.payments.filter(p=>p.roleId===role.id).reduce((d,p)=>p.due>d?p.due:d,role.first);
  const until=String(Math.min(2200,Math.max(Number(now.slice(0,4)),Number(lastKnown.slice(0,4)))+2))+'-12-31';
  const upcoming=dueDates125(role,now,until).find(d=>d>now&&(groups.get(role.id+'|'+d)||[]).reduce((n,p)=>n+p.cents,0)<role.cents)||null;
  return {role,rows,planned:rows.reduce((n,r)=>n+r.expected,0),received:rows.reduce((n,r)=>n+r.received,0),open:rows.reduce((n,r)=>n+(r.isDue?r.remaining:0),0),upcoming};
 });
 return {roles,planned:roles.reduce((n,r)=>n+r.planned,0),received:records.payments.filter(p=>p.date>=from&&p.date<=to).reduce((n,p)=>n+p.cents,0),open:roles.reduce((n,r)=>n+r.open,0),upcoming:roles.map(r=>r.upcoming).filter(Boolean).sort()[0]||null};
}
