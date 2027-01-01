// Local calendar rules. Never derive month boundaries from UTC or a fixed 30-day interval.
export const localDay1111=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
export const backupModes1111=['monthEnd','0','7','14','30','60','90'];
export function backupMode1111(record={}){if(backupModes1111.includes(String(record.mode)))return String(record.mode);const days=Number(record.days??30);return days===30?'monthEnd':[0,7,14,60,90].includes(days)?String(days):'monthEnd';}
export function nextDay1111(now=new Date()){return new Date(now.getFullYear(),now.getMonth(),now.getDate()+1).getTime()}
export function duePeriods1111(now=new Date()){
 const y=now.getFullYear(),m=now.getMonth(),day=now.getDate(),end=new Date(y,m+1,0);
 const month=day===end.getDate()?end:new Date(y,m,0);
 const year=m===11&&day===31?y:y-1;
 return {month:localDay1111(month),year,yearDay:`${year}-12-31`};
}
export function reminderState1111({now=new Date(),backup={},last=null,annual={},notBefore='2026-12-15'}={}){
 const due=duePeriods1111(now),mode=backupMode1111(backup),stamp=Date.parse(last),valid=Number.isFinite(stamp)&&stamp<=now.getTime();
 const calendar=mode==='monthEnd',snooze=backup.mode===mode?Number(backup.snooze)||0:calendar?0:Number(backup.snooze)||0;
 const month=due.month.slice(0,7);
 const dismissed=Date.parse(backup.dismissedAt),validDismiss=Number.isFinite(dismissed)&&dismissed<=now.getTime();
 const anchor=Math.max(valid?stamp:-Infinity,validDismiss?dismissed:-Infinity);
 const backupDue=mode!=='0'&&now.getTime()>=snooze&&(calendar?due.month>=notBefore&&backup.dismissedMonth!==month&&(!valid||localDay1111(new Date(stamp))<due.month):now.getTime()-anchor>=Number(mode)*86400000);
 const yearDue=annual.enabled!==false&&due.yearDay>=notBefore&&Number(annual.completedYear||0)<due.year&&!(Number(annual.snoozeYear)===due.year&&now.getTime()<Number(annual.snoozeUntil||0));
 return {backup:backupDue,mode,month:due.month.slice(0,7),annual:yearDue,year:due.year};
}
