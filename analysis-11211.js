// Pure, local statistics functions. Do not mutate saved records or infer missing times.
import {parseDateUTC,inferredDutyEndDate,dayOffset} from './date-utils-11211.js';
const validDate=d=>!!parseDateUTC(d);
const safeLabel=s=>String(s??'').trim()||'Nicht erfasst';
const sum=(values)=>values.reduce((n,v)=>n+v,0);
const sorted=(map)=>[...map].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'de'));
const group=(rows,key)=>{const m=new Map();for(const r of rows){const k=safeLabel(key(r));(m.get(k)||m.set(k,[]).get(k)).push(r)}return m};
export function buildMatrix1120(rows,rowKey,colKey){
 const a=new Map(),b=new Map(),cells=new Map();let total=0,max=0;
 for(const x of rows){const r=safeLabel(rowKey(x)),c=safeLabel(colKey(x));a.set(r,(a.get(r)||0)+1);b.set(c,(b.get(c)||0)+1);const row=cells.get(r)||new Map();if(!cells.has(r))cells.set(r,row);const cell=row.get(c)||[];if(!row.has(c))row.set(c,cell);cell.push(x);max=Math.max(max,cell.length);total++;}
 return {rows:sorted(a),cols:sorted(b),cells,total,max};
}
export function incidentRhythm1120(rows){
 const days=group(rows.filter(r=>validDate(r.date)),x=>x.date),ordered=[...days.keys()].sort(),gaps=[];
 for(let j=1;j<ordered.length;j++)gaps.push({start:ordered[j-1],end:ordered[j],days:(parseDateUTC(ordered[j])-parseDateUTC(ordered[j-1]))/86400000});
 const peak=gaps.reduce((a,b)=>!a||b.days>a.days?b:a,null),multi=[...days].filter(([,xs])=>xs.length>1).sort((a,b)=>b[1].length-a[1].length||b[0].localeCompare(a[0]));
 return {dayCount:days.size,count:sum([...days.values()].map(xs=>xs.length)),multi,avgGap:gaps.length?sum(gaps.map(x=>x.days))/gaps.length:null,peak,avgPerDay:days.size?sum([...days.values()].map(xs=>xs.length))/days.size:null};
}
export function dutyStructure1120(rows,key,minutesOf){
 const groups=group(rows,key),total=sum(rows.map(r=>Math.max(0,Number(minutesOf(r))||0))),real=rows.filter(r=>r.courseCreditMinutes===undefined).length;
 return {total,real,groups:[...groups].map(([label,entries])=>{const recorded=entries.filter(r=>r.courseCreditMinutes===undefined),minutes=sum(entries.map(x=>Math.max(0,Number(minutesOf(x))||0))),dutyMinutes=sum(recorded.map(x=>Math.max(0,Number(minutesOf(x))||0)));return {label,entries,minutes,dutyMinutes,count:recorded.length,shareTime:total?minutes/total:0,shareCount:real?recorded.length/real:0,avg:recorded.length?dutyMinutes/recorded.length:null}}).sort((a,b)=>b.minutes-a.minutes||b.count-a.count||a.label.localeCompare(b.label,'de'))};
}
// Duty dates with actual positive time on the day, not end-date at midnight.
export function dutyDayDistribution1120(rows,minutesOf){
 const days=new Map(),week=Array.from({length:7},()=>({minutes:0,rows:new Set()}));
 const add=(date,minutes,r)=>{if(!validDate(date)||!(minutes>0))return;const idx=(parseDateUTC(date).getUTCDay()+6)%7;week[idx].minutes+=minutes;week[idx].rows.add(r);const d=days.get(date)||{minutes:0,rows:[],categories:new Set()};d.minutes+=minutes;d.rows.push(r);d.categories.add(r.categoryId||'');days.set(date,d)};
 const toM=s=>/^([01]\d|2[0-3]):[0-5]\d$/.test(String(s??''))?Number(s.slice(0,2))*60+Number(s.slice(3)):null;
 for(const r of rows){const mins=Number(minutesOf(r));if(!validDate(r.date)||!Number.isFinite(mins)||mins<=0)continue;
  if(r.courseCreditMinutes!==undefined){add(r.date,mins,r);continue}
  const a=toM(r.start),z=toM(r.end),end=inferredDutyEndDate(r);if(a===null||z===null||!validDate(end)||end<r.date){add(r.date,mins,r);continue}
  // Records legitimately may span several days; bound iteration by valid minutes.
  let remaining=mins,date=r.date,first=true;while(remaining>0&&date<=end){const n=Math.min(remaining,first?1440-a:1440);add(date,n,r);remaining-=n;first=false;date=dayOffset(date,1);if(!date)break}
 }
 return {days,week:week.map(x=>({...x,rows:[...x.rows]})),total:sum([...days.values()].map(x=>x.minutes)),multi:[...days].filter(([,x])=>x.categories.size>1).sort((a,b)=>b[1].minutes-a[1].minutes||b[0].localeCompare(a[0]))};
}
export function fairYearComparison1120(rows,yearA,yearB,today,weight=()=>1){
 const current=Number(today.slice(0,4)),a=Number(yearA),b=Number(yearB);
 if(![a,b].every(y=>Number.isInteger(y)&&y>=1900&&y<=current)||!validDate(today)||a===b)return null;
 const partial=a===current||b===current,cut=partial?today.slice(5):'12-31',month=Number(cut.slice(0,2)),day=Number(cut.slice(3));
 const cap=y=>y+'-'+String(month).padStart(2,'0')+'-'+String(Math.min(day,new Date(Date.UTC(y,month,0)).getUTCDate())).padStart(2,'0');
 function collect(y){const end=cap(y),items=Array.from({length:month},()=>[]),values=Array(month).fill(0);
  for(const x of rows){if(!validDate(x.date)||!x.date.startsWith(y+'-')||x.date>end)continue;const i=Number(x.date.slice(5,7))-1;items[i].push(x);values[i]+=Math.max(0,Number(weight(x))||0)}
  let running=0;return {year:y,end,items,values,cumulative:values.map(v=>running+=v),total:sum(values)}
 }
 const first=collect(a),second=collect(b),difference=first.total-second.total;
 return {first,second,partial,month,cut,difference,percent:second.total?100*difference/second.total:null};
}
export function keywordChange1120(comparison,key){
 if(!comparison)return [];
 const a=group(comparison.first.items.flat(),key),b=group(comparison.second.items.flat(),key),keys=new Set([...a.keys(),...b.keys()]);
 return [...keys].map(label=>{const first=a.get(label)||[],second=b.get(label)||[];return {label,first,second,change:first.length-second.length}}).sort((a,b)=>Math.abs(b.change)-Math.abs(a.change)||a.label.localeCompare(b.label,'de'));
}
