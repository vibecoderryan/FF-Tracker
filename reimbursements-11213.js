import {parseDateUTC} from './date-utils-11213.js';
export const receiptCost = r => (r.receipts||[]).reduce((sum,m)=>sum+m.costCents,0);
export const personalBalance = r => r.receivedCents-receiptCost(r);
export function reimbursementSummary(rows){return rows.reduce((a,r)=>({cost:a.cost+receiptCost(r),received:a.received+r.receivedCents,balance:a.balance+personalBalance(r)}),{cost:0,received:0,balance:0});}
export function validateReimbursement(r){
 if(!r||typeof r.id!=='string'||!r.id||!parseDateUTC(r.submittedDate)||!Number.isSafeInteger(r.receivedCents)||r.receivedCents<0||!Array.isArray(r.receipts)||!r.receipts.length)throw Error('Ungültige Erstattungsabrechnung.');
 if((r.receivedCents>0&&!parseDateUTC(r.paidDate))||(r.paidDate&&(!parseDateUTC(r.paidDate)||r.paidDate<r.submittedDate)))throw Error('Bitte ein gültiges Auszahlungsdatum ab Abgabe angeben.');
 if(r.receipts.some(m=>!m||typeof m.id!=='string'||!m.id||typeof m.dish!=='string'||!parseDateUTC(m.date)||!Number.isSafeInteger(m.costCents)||m.costCents<0)||new Set(r.receipts.map(m=>m.id)).size!==r.receipts.length||!Number.isSafeInteger(receiptCost(r)))throw Error('Ungültige Kassenzettelzuordnung.');
 return r;
}
export function reimbursementConflict(rows,record){const ids=new Set(record.receipts.map(x=>x.id));return rows.some(r=>r.id!==record.id&&r.receipts.some(m=>ids.has(m.id)));}
export function buildReimbursement({id,submittedDate,paidDate,receivedCents,note,mealIds},meals,prior){
 const refs=[...new Set(mealIds)].map(key=>{const old=prior?.receipts.find(x=>x.id===key);if(old)return old;const m=meals.find(x=>x.id===key);if(!m)throw Error('Verpflegung nicht gefunden. Bitte Auswahl prüfen.');return {id:m.id,date:m.date,dish:m.dish,costCents:Number(m.costCents||0)};});
 return validateReimbursement({id,submittedDate,paidDate:paidDate||'',receivedCents,note:String(note||'').trim().slice(0,700),title:'Persönliche Erstattung',receipts:refs});
}
