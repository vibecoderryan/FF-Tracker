import {parseDateUTC,dayOffset,dutyMinutes,inferredDutyEndDate} from './date-utils-11214.js';
export const COURSE_CATEGORY='__einsatzlog_course_184__';
export function courseMinutes(c){const n=Number(c.hours);return c.status==='abgeschlossen'&&Number.isFinite(n)&&n>=0&&n<=10000?Math.round(n*60):0;}
export function courseDays(c){const a=parseDateUTC(c.start),b=parseDateUTC(c.end||c.start);if(!a||!b||b<a)return 0;return Math.floor((b-a)/86400000)+1;}
export function courseVisible(c,date){return c.status!=='abgesagt'&&courseDays(c)>0&&c.start<=date&&date<=(c.end||c.start);}
export function dutyFitsCourse(d,c){return courseDays(c)>0&&!!parseDateUTC(d.date)&&d.date>=c.start&&inferredDutyEndDate(d)<=(c.end||c.start);}
export function courseCredits(courses=[],duties=[]){const used=new Set();const result=[];for(const c of [...courses].sort((a,b)=>String(a.id).localeCompare(String(b.id)))){const total=courseMinutes(c),days=courseDays(c);if(!days||days>3660||c.status!=='abgeschlossen')continue;const linked=duties.filter(d=>Array.isArray(c.dutyIds)&&c.dutyIds.includes(d.id)&&!used.has(d.id)&&dutyFitsCourse(d,c));for(const d of linked)used.add(d.id);const covered=linked.reduce((n,d)=>n+Math.max(0,dutyMinutes(d)),0),extra=Math.max(0,total-covered);result.push({course:c,total,covered,extra,days});}return result;}
export function courseRows(courses,duties){return courseCredits(courses,duties).flatMap(({course,extra,days})=>{if(!extra)return [];const base=Math.floor(extra/days),rem=extra%days;return Array.from({length:days},(_,i)=>({id:`course:${course.id}:${i}`,date:dayOffset(course.start,i),endDate:dayOffset(course.start,i),name:`Lehrgang: ${course.title}`,categoryId:COURSE_CATEGORY,courseCreditMinutes:base+(i<rem?1:0),compensationCents:0})).filter(x=>x.courseCreditMinutes>0);});}
export function paymentsOf(p){return Array.isArray(p?.payments)?p.payments.filter(x=>x&&Number.isSafeInteger(x.cents)&&x.cents>=0):[];}
export function paymentTotal(p){return paymentsOf(p).reduce((n,x)=>n+x.cents,0);}
export function payoutStatus(p){return ['open','partial','paid'].includes(p?.status)?p.status:p?.paid?'paid':paymentsOf(p).length?'partial':'open';}
export function paymentStateLabel(p){return ({open:'Offen',partial:'Teilweise ausgezahlt',paid:'Vollständig ausgezahlt'})[payoutStatus(p)];}
