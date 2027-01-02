import {parseDateUTC,dayOffset} from './date-utils-11210.js';
import {mealAnalysis1121} from './meal-analysis-11210.js';
const valid=s=>!!parseDateUTC(s), day=86400000;
const span=(start,end)=>({start,end,days:(parseDateUTC(end)-parseDateUTC(start))/day+1});
const iso=(y,m,d)=>new Date(Date.UTC(y,m-1,d)).toISOString().slice(0,10);
export function insightPeriods1122({mode,year,month,quarter,start,end},today){
 if(!valid(today))return null;
 const y=Number(year);
 if(mode==='year'){
  if(!Number.isInteger(y)||y<1901||y>Number(today.slice(0,4)))return null;
  const cut=y===Number(today.slice(0,4))?today.slice(5):'12-31',m=Number(cut.slice(0,2)),d=Number(cut.slice(3));
  const cap=yr=>iso(yr,m,Math.min(d,new Date(Date.UTC(yr,m,0)).getUTCDate()));
  return {current:span(iso(y,1,1),cap(y)),previous:span(iso(y-1,1,1),cap(y-1)),method:'Gleicher Kalenderstichtag im Vorjahr'};
 }
 if(mode==='all'){end=today;start=dayOffset(end,-89)}
 else if(mode==='month'||mode==='quarter'){
  const n=mode==='month'?Number(month):(Number(quarter)-1)*3+1;
  if(!Number.isInteger(y)||y<1901||y>9998||!Number.isInteger(n)||n<1||n>12)return null;
  start=iso(y,n,1);end=dayOffset(iso(y,n+(mode==='quarter'?3:1),1),-1);
 }
 else if(mode!=='custom')return null;
 if(!valid(start)||!valid(end)||start>end||start>today)return null;
 end=end>today?today:end;
 const current=span(start,end),previousEnd=dayOffset(start,-1),previousStart=dayOffset(start,-current.days);
 if(!valid(previousStart))return null;
 return {current,previous:span(previousStart,previousEnd),method:mode==='all'?'Letzte 90 Tage / vorherige 90 Tage':'Direkt vorheriger Zeitraum mit gleich vielen Tagen'};
}
const selected=(rows,p)=>rows.filter(r=>valid(r.date)&&r.date>=p.start&&r.date<=p.end);
const groups=(rows,key)=>{const m=new Map();for(const r of rows){const k=key(r);if(!k)continue;if(!m.has(k))m.set(k,[]);m.get(k).push(r)}return m};
const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
const format=n=>Number(n).toLocaleString('de-DE',{maximumFractionDigits:1});
const sign=n=>n>0?'+'+format(n):format(n);
function countInsight(a,b,subject,domain,method,min=5){
 if(a.length<min||b.length<min)return [];
 const delta=a.length-b.length;
 if(Math.abs(delta)<3||Math.abs(delta)/b.length<.25)return [];
 return [{domain,title:subject,statement:'Im aktuellen Zeitraum wurden '+a.length+' statt '+b.length+' '+subject+' dokumentiert ('+sign(delta)+', '+sign(delta/b.length*100)+' %).',a,b,explanation:method}];
}
function groupedInsights(a,b,key,domain,label){
 if(a.length<5||b.length<5)return [];
 const ga=groups(a,key),gb=groups(b,key),out=[];
 for(const k of new Set([...ga.keys(),...gb.keys()])){
  const x=ga.get(k)||[],y=gb.get(k)||[],diff=x.length-y.length;
  if(x.length+y.length<5||Math.abs(diff)<3||(y.length>0&&Math.abs(diff)/y.length<.25))continue;
  const rel=y.length?' ('+sign(diff/y.length*100)+' %)':'';
  out.push({domain,title:k,statement:label+' „'+k+'“: '+x.length+' statt '+y.length+' dokumentierte Einträge, '+sign(diff)+' Einträge'+rel+'.',a:x,b:y,explanation:'Anzahl der Einträge mit dieser Zuordnung. Beide Zeiträume enthalten mindestens fünf Einträge im Fachbereich; mindestens fünf Einträge insgesamt mit dieser Zuordnung und eine Differenz von mindestens drei. Bei Vorjahreswert 0 wird keine relative Veränderung angegeben.',weight:Math.abs(diff)});
 }
 return out.sort((x,y)=>y.weight-x.weight||x.title.localeCompare(y.title,'de')).slice(0,3);
}
function cateringInsights(a,b,kind,minutesOf){
 const x=mealAnalysis1121(a,kind,minutesOf),y=mealAnalysis1121(b,kind,minutesOf),domain=kind==='event'?'Eventverpflegung':'Dienstverpflegung',out=[];
 const push=(title,u,v,fa,fb,unit,fmt,why)=>out.push({domain,title,statement:title+': '+fmt(u)+unit+' statt '+fmt(v)+unit+' im Vergleichszeitraum.',a:fa.map(x=>x.record),b:fb.map(x=>x.record),explanation:why});
 const enough=(a,b)=>a.length>=4&&b.length>=4;
 const pa=x.costed.filter(t=>t.total>0),pb=y.costed.filter(t=>t.total>0);
 if(enough(pa,pb)&&x.perPortion!==null&&y.perPortion!==null&&Math.abs(x.perPortion-y.perPortion)>=50&&(y.perPortion===0||Math.abs(x.perPortion-y.perPortion)/y.perPortion>=.15))
  push('Kosten je Portion',x.perPortion,y.perPortion,pa,pb,' €',n=>format(n/100),'Gewichteter Durchschnitt: erfasste Kosten geteilt durch Portionen. Je Zeitraum mindestens vier Verpflegungen mit gültigen Kosten und Portionen; mindestens 0,50 € Unterschied.');
 const va=x.facts.filter(t=>t.total>0),vb=y.facts.filter(t=>t.total>0),na=sum(va,t=>t.total),nb=sum(vb,t=>t.total);
 if(enough(va,vb)&&na>=20&&nb>=20){const sa=sum(va,t=>t.veggie)/na*100,sb=sum(vb,t=>t.veggie)/nb*100;if(Math.abs(sa-sb)>=10)push('Vegetarische Anmeldungen',sa,sb,va,vb,' %',format,'Veggie-Anteil an allen Anmeldungen. Mindestens vier Verpflegungen und 20 Portionen pro Zeitraum; Veränderung mindestens 10 Prozentpunkte.')}
 if(kind==='thursday'&&enough(x.costed,y.costed)){const u=x.balance/x.costed.length,v=y.balance/y.costed.length;if(Math.abs(u-v)>=400)push('Durchschnittlicher Bar-Saldo je Essen',u,v,x.costed,y.costed,' €',n=>format(n/100),'Zahlende Portionen × 4 € minus erfasste Kosten. Je Zeitraum mindestens vier Verpflegungen mit gültigen Kosten; Unterschied im Durchschnitt mindestens 4 €. Persönliche Erstattungen werden nicht einbezogen.')}
 return out;
}
export function generateInsights1122({periods,incidents=[],duties=[],meals=[],vehicleName,roleName,categoryName,minutesOf,dutyMinutesOf=()=>0,visible=()=>true}){
 if(!periods)return [];
 const a=rows=>selected(rows,periods.current),b=rows=>selected(rows,periods.previous),out=[];
 if(visible('incidents')){
  const ia=a(incidents),ib=b(incidents);
  out.push(...countInsight(ia,ib,'Einsätze','Einsätze','Anzahl dokumentierter Einsätze. Mindestens fünf pro Zeitraum; Unterschied mindestens drei und 25 %.'),...groupedInsights(ia,ib,r=>String(r.keyword||'').trim(),'Einsätze','Einsatzstichwort'),...groupedInsights(ia,ib,r=>{const v=vehicleName(r),p=roleName(r);return v&&p&&!['–','-','Nicht erfasst','Unbekannt'].includes(v)&&!['–','-','Nicht erfasst','Unbekannt'].includes(p)?v+' · '+p:''},'Fahrzeug & Position','Kombination'));
 }
 if(visible('duties')){
  const real=duties.filter(r=>r.courseCreditMinutes===undefined),da=a(real),db=b(real);
  out.push(...countInsight(da,db,'Dienste','Dienste','Anzahl dokumentierter Dienste ohne rechnerische Lehrgangszusatzstunden. Mindestens fünf pro Zeitraum; Unterschied mindestens drei und 25 %.'),...groupedInsights(da,db,r=>r.categoryId?categoryName(r.categoryId):'','Dienste','Dienstkategorie'));
  const validD=r=>r.categoryId&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r.start||'')&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r.end||'')&&Number.isFinite(dutyMinutesOf(r))&&dutyMinutesOf(r)>0;
  const ta=groups(da.filter(validD),r=>categoryName(r.categoryId)),tb=groups(db.filter(validD),r=>categoryName(r.categoryId)),changes=[];
  for(const [label,x] of ta){const y=tb.get(label)||[];if(x.length<5||y.length<5)continue;const u=sum(x,dutyMinutesOf),v=sum(y,dutyMinutesOf);if(Math.abs(u-v)<120||Math.abs(u-v)/v<.25)continue;changes.push({domain:'Dienste',title:label+' · Dienstzeit',statement:'Dienstzeit „'+label+'“: '+format(u/60)+' h statt '+format(v/60)+' h ('+sign((u-v)/60)+' h).',a:x,b:y,weight:Math.abs(u-v),explanation:'Summe gültiger dokumentierter Dienstzeiten ohne rechnerische Lehrgangszusatzstunden. Mindestens fünf Dienste je Zeitraum in dieser Kategorie; Unterschied mindestens zwei Stunden und 25 %.'})}
  out.push(...changes.sort((a,b)=>b.weight-a.weight).slice(0,3));

 }
 if(visible('catering'))for(const k of ['thursday','event'])out.push(...cateringInsights(a(meals),b(meals),k,minutesOf));
 return out;
}
