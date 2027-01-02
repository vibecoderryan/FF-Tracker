// Normalize against active days (rather than 365 days or a single maximum).
export function activityScale187(rows){
 const activeRows=rows.filter(x=>x.count>0),active=activeRows.length,total=activeRows.reduce((n,x)=>n+x.count,0),average=active?total/active:0;
 function level(count){if(!(count>0))return 0;const ratio=count/(average||1);return ratio<0.8?1:ratio<1.25?2:ratio<2?3:4;}
 return {active,total,average,level};
}
export function activityMonths187(year,rows,scale,today){
 const counts=new Map(rows.map(x=>[x.date,x.count]));
 return Array.from({length:12},(_,m)=>{const first=new Date(Date.UTC(year,m,1)),offset=(first.getUTCDay()+6)%7,days=new Date(Date.UTC(year,m+1,0)).getUTCDate(),cells=Array(offset).fill(null);let active=0;
 for(let d=1;d<=days;d++){const date=`${year}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`,count=counts.get(date)||0;if(count>0)active++;cells.push({date,count,level:scale.level(count),future:date>today&&count===0});}
 // Uniform six-row calendar blocks ensure the 12 months align, even in leap years.
 while(cells.length<42)cells.push(null);
 return {label:first.toLocaleDateString('de-DE',{month:'long',timeZone:'UTC'}),short:first.toLocaleDateString('de-DE',{month:'short',timeZone:'UTC'}),active,cells};});
}
