import {parseDateUTC} from './date-utils-11214.js';
import {validateReimbursement} from './reimbursements-11214.js';
const validDate=d=>!!parseDateUTC(d);
const whole=n=>n!==null&&n!==undefined&&n!==''&&Number.isSafeInteger(Number(n))&&Number(n)>=0;
const sum=(a,f)=>a.reduce((n,x)=>n+f(x),0);
const sorted=rows=>[...rows].sort((a,b)=>a.date.localeCompare(b.date));
function months(items){const m=new Map();for(const x of items){const k=x.date.slice(0,7);if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return [...m].sort(([a],[b])=>a.localeCompare(b))}
export function mealAnalysis1121(rows,kind,minutesOf){
 const all=sorted(rows.filter(m=>validDate(m.date)&&(m.mealKind==='event'?'event':'thursday')===kind));
 const known=all.filter(m=>whole(m.meat)&&whole(m.veggie)&&whole(m.kitchen)&&(kind==='event'||Number(m.kitchen)<=Number(m.meat)+Number(m.veggie)));
 const facts=known.map(m=>{const total=Number(m.meat)+Number(m.veggie),paid=kind==='event'?0:total-Number(m.kitchen),cost=whole(m.costCents)?Number(m.costCents):null,minutes=minutesOf(m);
 return {record:m,date:m.date,total,veggie:Number(m.veggie),paid,cost,perPortion:cost!==null&&total>0?cost/total:null,breakEven:kind==='thursday'&&cost!==null?Math.ceil(cost/400):null,balance:kind==='thursday'&&cost!==null?paid*400-cost:null,minutes:Number.isFinite(minutes)&&minutes>=0?minutes:null}});
 const costed=facts.filter(x=>x.cost!==null),timed=facts.filter(x=>x.minutes!==null),portionCost=costed.filter(x=>x.total>0);
 const total=sum(facts,x=>x.total),paid=sum(costed,x=>x.paid),cost=sum(costed,x=>x.cost),portionsWithCost=sum(portionCost,x=>x.total),covered=kind==='thursday'?costed.filter(x=>x.balance>=0).length:null;
 return {kind,all:all.length,facts,costed,timed,covered,excluded:all.length-facts.length,total,cost,paid,perPortion:portionsWithCost?sum(portionCost,x=>x.cost)/portionsWithCost:null,breakEven:kind==='thursday'&&costed.length?sum(costed,x=>x.breakEven):null,balance:kind==='thursday'&&costed.length?sum(costed,x=>x.balance):null,monthly:months(facts).map(([month,rows])=>{const c=rows.filter(x=>x.cost!==null),n=sum(rows,x=>x.total);return {month,count:rows.length,costed:c.length,total:n,veggie:sum(rows,x=>x.veggie),veggieShare:n?sum(rows,x=>x.veggie)/n:null,cost:c.length?sum(c,x=>x.cost):null,balance:kind==='thursday'&&c.length?sum(c,x=>x.balance):null}})};
}
export function reimbursementAnalysis1121(records,meals,period){
 const owners=new Map(),valid=[];let invalid=0;
 for(const r of records){try{validateReimbursement(r);valid.push(r);for(const x of r.receipts){owners.set(x.id,(owners.get(x.id)||0)+1)}}catch{invalid++}}
 const clean=valid.filter(r=>r.receipts.every(x=>owners.get(x.id)===1)),conflicts=valid.length-clean.length,allAssigned=new Set(records.flatMap(r=>Array.isArray(r?.receipts)?r.receipts.map(x=>x?.id):[]));
 const test=d=>period.valid&&validDate(d)&&period.test(d),cost=r=>sum(r.receipts,x=>x.costCents);
 const submitted=clean.filter(r=>test(r.submittedDate)),paid=clean.filter(r=>test(r.paidDate)),open=submitted.filter(r=>!r.paidDate),unassigned=meals.filter(m=>test(m.date)&&!allAssigned.has(m.id)&&whole(m.costCents));
 const paidFacts=paid.map(r=>({date:r.paidDate,received:r.receivedCents,cost:cost(r),balance:r.receivedCents-cost(r),wait:(parseDateUTC(r.paidDate)-parseDateUTC(r.submittedDate))/86400000}));
 return {invalid,conflicts,submittedCount:sum(submitted,r=>r.receipts.length),submittedCost:sum(submitted,cost),paidCount:paid.length,received:sum(paidFacts,x=>x.received),balance:paid.length?sum(paidFacts,x=>x.balance):null,openCount:open.length,openCost:sum(open,cost),unassignedCount:unassigned.length,unassignedCost:sum(unassigned,x=>Number(x.costCents)),wait:paid.length?sum(paidFacts,x=>x.wait)/paid.length:null,monthly:months(paidFacts).map(([month,rows])=>({month,received:sum(rows,x=>x.received),cost:sum(rows,x=>x.cost),balance:sum(rows,x=>x.balance)}))};
}
