// Alte Einsätze ohne Vergütungsfeld behalten ihre bisherige Pauschale von 10 €.
export const DEFAULT_INCIDENT_CENTS=1000;
export const DEFAULT_RATES={incidentCents:1000,incidentDayCents:1000,incidentNightCents:1000,dutyFlatCents:0,dutyHourlyCents:0};
export function asCents(v,fallback=0){const n=Number(v);return Number.isSafeInteger(n)&&n>=0&&n<=10000000?n:fallback}
// Existing accounts inherit the former flat rate for both tariffs until configured.
export function getRates(preferences=[]){
 const rec=preferences.find(x=>x.id==='compensation-rates')||{},legacy=asCents(rec.incidentCents,DEFAULT_INCIDENT_CENTS);
 const day=rec.incidentDayCents==null?legacy:asCents(rec.incidentDayCents,legacy),night=rec.incidentNightCents==null?legacy:asCents(rec.incidentNightCents,legacy);
 return {incidentCents:day,incidentDayCents:day,incidentNightCents:night,dutyFlatCents:asCents(rec.dutyFlatCents,0),dutyHourlyCents:asCents(rec.dutyHourlyCents,0)}
}
export function incidentTariffLabel(x){return x?.compensationTariff==='day'?'Tag':x?.compensationTariff==='night'?'Nacht':''}
export function newIncidentPay(choice,rates,prior){
 if(choice==='keep'&&prior){return {compensationCents:incidentCents(prior),...(incidentTariffLabel(prior)?{compensationTariff:prior.compensationTariff}:{})}}
 if(!['day','night'].includes(choice))throw Error('Bitte Tag- oder Nachtvergütung auswählen.');
 return {compensationTariff:choice,compensationCents:choice==='night'?rates.incidentNightCents:rates.incidentDayCents};
}
export const incidentCents=x=>asCents(x.compensationCents,DEFAULT_INCIDENT_CENTS);
export const dutyCents=x=>asCents(x.compensationCents,0);
export function dutyCompensation(mode,rateCents,minutes){if(mode==='flat')return asCents(rateCents);if(mode==='hourly')return Math.round(asCents(rateCents)*minutes/60);return 0}
export function parseEuros(raw){const s=String(raw??'').trim().replace(',','.');if(!/^(?:\d+)(?:\.\d{1,2})?$/.test(s))return null;const n=Math.round(Number(s)*100);return Number.isSafeInteger(n)&&n>=0&&n<=10000000?n:null}
export const eurosText=c=>(asCents(c)/100).toFixed(2).replace('.',',');
export function newDutyPay(values,rates,minutes){const mode=['none','flat','hourly'].includes(values.compensationMode)?values.compensationMode:'none';const raw=String(values.compensationRate||'').trim();const override=raw?parseEuros(raw):null;if(raw&&override===null)throw Error('Ungültiger Vergütungssatz. Bitte einen Eurobetrag mit maximal zwei Nachkommastellen eingeben.');const rateCents=mode==='flat'?(override??rates.dutyFlatCents):mode==='hourly'?(override??rates.dutyHourlyCents):0;return {compensationMode:mode,compensationRateCents:rateCents,compensationCents:dutyCompensation(mode,rateCents,minutes)};}
