import {mealAnalysis1121,reimbursementAnalysis1121} from './meal-analysis-11217.js';
// Descriptive comparison, not a correlation or a forecast. Equal portions stay together.
export function groupPortions1124(facts){
 const sorted=[...facts].filter(x=>Number.isFinite(x.total)&&x.total>=0).sort((a,b)=>a.total-b.total);
 let split=-1,best=Infinity;
 for(let i=3;i<=sorted.length-3;i++){
  if(sorted[i-1].total===sorted[i].total)continue;
  const difference=Math.abs(i-(sorted.length-i));
  if(difference<best){best=difference;split=i;}
 }
 return split<0?null:[sorted.slice(0,split),sorted.slice(split)];
}
export function chartTicks1124(min,max,minStep=1,includeZero=false){
 if(!Number.isFinite(min)||!Number.isFinite(max)||min>max)return [0,minStep];
 if(includeZero){min=Math.min(0,min);max=Math.max(0,max);}
 if(min===max){min=Math.max(includeZero?Math.min(0,min):-Infinity,min-minStep);max+=minStep;}
 const raw=Math.max(minStep,(max-min)/4),power=10**Math.floor(Math.log10(raw));
 const factor=[1,2,2.5,5,10].find(v=>v*power>=raw)||10;
 const step=Math.max(minStep,Math.ceil(factor*power/minStep)*minStep);
 const lo=Math.floor(min/step),hi=Math.ceil(max/step);
 return Array.from({length:Math.max(2,hi-lo+1)},(_,i)=>(lo+i)*step);
}
export function createMealAnalysis1121({esc,mealMinutes,moneyC,dateDE,timeText,statsPanel117}){
 const money=v=>v===null?'–':moneyC(v),num=v=>v===null?'–':Number(v).toLocaleString('de-DE',{maximumFractionDigits:1}),pct=v=>v===null?'–':num(v*100)+' %';
 const monthLabel=s=>new Date(Number(s.slice(0,4)),Number(s.slice(5,7))-1,1).toLocaleDateString('de-DE',{month:'short',year:'numeric'});
 const kpis=items=>'<div class="grid stats-grid">'+items.map(([label,value])=>'<div class="panel"><div class="micro">'+esc(label)+'</div><div class="metric">'+esc(String(value))+'</div></div>').join('')+'</div>';
 const row=(title,lines,action='')=>'<div class="rel-row1121"><strong>'+esc(title)+'</strong><div class="rel-cells1121">'+lines.map(([k,v])=>'<div><small>'+esc(k)+'</small><b>'+esc(String(v))+'</b></div>').join('')+'</div>'+action+'</div>';
 const signed=(v,max)=>'<div class="rel-bar1121" aria-hidden="true"><div class="rel-bar-half1121 left">'+(v<0?'<span class="rel-negative1121" style="width:'+Math.min(100,-v/max*100)+'%"></span>':'')+'</div><div class="rel-bar-half1121">'+(v>0?'<span style="width:'+Math.min(100,v/max*100)+'%"></span>':'')+'</div></div>';
 const avg=(rows,key)=>rows.reduce((n,r)=>n+key(r),0)/rows.length;
 const portionRange=rows=>{const lo=rows[0].total,hi=rows.at(-1).total;return (lo===hi?String(lo):lo+'–'+hi)+' Portionen'};
 const meanCost=rows=>rows.reduce((n,r)=>n+r.cost,0)/rows.reduce((n,r)=>n+r.total,0);
 const compare=(facts,mode,format)=>{const groups=groupPortions1124(facts);if(!groups)return '';
  const value=mode==='cost'?meanCost:mode==='balance'?r=>avg(r,x=>x.balance):r=>avg(r,x=>x.minutes);
  const title=mode==='cost'?'Ø Kosten pro Portion':mode==='balance'?'Ø Saldo pro Essen':'Ø Arbeitszeit pro Essen';
  return '<div class="meal-compare1124"><small>'+esc(title)+' · kleinere und größere Essen</small><div class="meal-compare-grid1124">'+groups.map(g=>'<div><span>'+esc(portionRange(g))+'</span><strong>'+esc(format(value(g)))+'</strong><small>'+g.length+' Essen</small></div>').join('')+'</div><small>Vergleich der erfassten Essen, keine Vorhersage.</small></div>';
 };
 const scatter=(facts,x,y,title,format,mode)=>{const points=facts.filter(v=>Number.isFinite(x(v))&&x(v)>=0&&Number.isFinite(y(v)));if(!points.length)return '';
  const xs=points.map(x),ys=points.map(y);
  const xt=chartTicks1124(Math.min(...xs),Math.max(...xs),1),yt=chartTicks1124(Math.min(...ys),Math.max(...ys),1,true);
  // One fixed viewBox, no side scrolling. Horizontal axes label actual observed ranges.
  const durationsInHours=mode==='time'&&yt.at(-1)>180;
  const axisNum=v=>Number(v).toLocaleString('de-DE',{maximumFractionDigits:2});
  const tickFmt=v=>mode==='time'?(durationsInHours?axisNum(v/60)+' h':axisNum(v)+' min'):axisNum(v/100)+' €';
  const xl=Math.max(0,xt[0]),xh=xt.at(-1),yl=yt[0],yh=yt.at(-1);
  const left=Math.max(51,Math.min(103,Math.max(...yt.map(v=>tickFmt(v).length))*6.4+8)),right=304,top=13,bottom=142;
  const fx=v=>left+(v-xl)/Math.max(1,xh-xl)*(right-left),fy=v=>bottom-(v-yl)/Math.max(1,yh-yl)*(bottom-top);
  const n=v=>Number(v.toFixed(2));
  const axisX=xt.filter(v=>v>=xl).map(v=>'<text x="'+n(fx(v))+'" y="158" text-anchor="middle" class="meal-axis1124">'+esc(String(v))+'</text>').join('');
  const axisY=yt.map(v=>'<line x1="'+left+'" y1="'+n(fy(v))+'" x2="'+right+'" y2="'+n(fy(v))+'" class="'+(mode==='balance'&&v===0?'meal-zero1124':'meal-gridline1124')+'"/><text x="'+(left-6)+'" y="'+n(fy(v)+3.5)+'" text-anchor="end" class="meal-axis1124">'+esc(tickFmt(v))+'</text>').join('');
  const marks=points.map(v=>{const cx=n(fx(x(v))),cy=n(fy(y(v))),label='<title>'+esc(dateDE(v.date)+' · '+(v.record.dish||'Verpflegung')+' · '+x(v)+' Portionen · '+format(y(v)))+'</title>';
   if(mode==='balance'&&y(v)<0)return '<path class="meal-dot1124 meal-loss1124" d="M'+cx+' '+(cy-4.9)+' l4.9 4.9 -4.9 4.9 -4.9 -4.9 Z">'+label+'</path>';
   if(mode==='balance'&&y(v)===0)return '<rect class="meal-dot1124 meal-even1124" x="'+(cx-3.7)+'" y="'+(cy-3.7)+'" width="7.4" height="7.4" rx="1">'+label+'</rect>';
   return '<circle class="meal-dot1124 '+(mode==='balance'?'meal-profit1124':'meal-point1124')+'" cx="'+cx+'" cy="'+cy+'" r="4.25">'+label+'</circle>';
  }).join('');
  const legend=mode==='balance'?'<div class="meal-legend1124"><span><i class="meal-profit1124"></i>Überschuss</span><span><i class="meal-even1124"></i>Genau gedeckt</span><span><i class="meal-loss1124"></i>Verlust</span></div>':'';
  const explanation=mode==='balance'?'Über der gestrichelten 0-€-Linie bleibt Geld übrig, darunter fehlt Geld.':mode==='cost'?'Je tiefer ein Punkt liegt, desto günstiger war eine Portion. Küchenportionen sind mitgerechnet.':'Je höher ein Punkt liegt, desto mehr Arbeitszeit wurde erfasst.';
  const results=mode==='balance'?'<p class="meal-result1124"><strong>'+esc('Höchster Überschuss: '+(Math.max(...ys)>0?format(Math.max(...ys)):'keiner'))+'</strong><br>'+esc('Größter Verlust: '+(Math.min(...ys)<0?format(Math.abs(Math.min(...ys))):'keiner'))+'</p>':mode==='cost'?'<p class="meal-result1124"><strong>'+esc('Niedrigste Kosten pro Portion: '+format(Math.min(...ys)))+'</strong><br>'+esc('Höchste Kosten pro Portion: '+format(Math.max(...ys)))+'</p>':'';
  return '<div class="rel-scatter1121 meal-chart1124"><h3>'+esc(title)+'</h3><p class="note">'+esc(explanation)+'</p>'+legend+
   '<svg viewBox="0 0 320 178" role="img" aria-label="'+esc(title+' nach Portionsanzahl. '+points.length+' Essen.')+'">'+axisY+'<path d="M'+left+' '+top+' V'+bottom+' H'+right+'" class="meal-axisline1124"/>'+marks+axisX+'<text x="'+n((left+right)/2)+'" y="174" text-anchor="middle" class="meal-axis1124">Portionen (alle)</text></svg><small class="meal-point-hint1124">Jeder Punkt steht für ein Essen.</small>'+results+compare(points,mode,format)+'</div>';
 };
 const detail=(label,content)=>'<details class="setting-card174"><summary>'+esc(label)+'</summary>'+content+'</details>';
 const edit=x=>'<button class="btn alt rel-entry1121" data-action="editMeal" data-id="'+esc(x.record.id)+'">Eintrag ansehen</button>';
 function render(rows,kind){
 const a=mealAnalysis1121(rows,kind,mealMinutes),d=kind==='thursday';if(!a.all)return '';
 const max=Math.max(1,...a.monthly.map(x=>Math.abs(x.balance||0)));
 const summary=d?kpis([['Essen ohne Verlust',a.costed.length?a.covered+' / '+a.costed.length:'–'],['Anteil ohne Verlust',pct(a.costed.length?a.covered/a.costed.length:null)],['Ø Kosten pro Portion',money(a.perPortion)],['Zahlende / benötigte Portionen',a.breakEven===null?'–':a.paid+' / '+a.breakEven]]):kpis([['Ø Kosten pro Portion',money(a.perPortion)],['Anmeldungen',a.total]]);
 const explanation=d?'<p class="note">Ein Essen ist kostendeckend, wenn die Einnahmen mindestens die Kosten decken. Jede zahlende Portion bringt 4 €; Küchenportionen sind kostenlos.</p><p class="note">Beispiel: Bei 37 € Kosten müssen mindestens 10 Portionen bezahlt werden.</p>':'<p class="note">Bei Eventverpflegung werden nur die Kosten und Anmeldungen betrachtet, keine Bar-Einnahmen.</p>';
 const coverage=a.costed.length<a.all?'<p class="note">'+a.costed.length+' von '+a.all+' Essen konnten mit erfassten Kosten ausgewertet werden.</p>':'';
 let html=statsPanel117(d?'Teilnahme & Kostendeckung':'Teilnahme & Kosten',summary+explanation+coverage+(d?scatter(a.costed,x=>x.total,x=>x.balance,'Wie viel bleibt bei mehr Portionen übrig?',money,'balance'):'')+scatter(a.costed,x=>x.total,x=>x.perPortion,'Wird das Essen bei mehr Portionen günstiger?',money,'cost')+detail('Vergleich je Verpflegung',a.facts.map(x=>row(dateDE(x.date)+' · '+(x.record.dish||'Verpflegung'),[['Portionen insgesamt',x.total],...(d?[['Zahlende / benötigt',x.paid+' / '+(x.breakEven??'–')],['Saldo',money(x.balance)]]:[]),['Kosten pro Portion',money(x.perPortion)]],edit(x))).join('')||'<p class="empty">Keine auswertbaren Einträge.</p>'));
 html+=statsPanel117(d?'Monatsbilanzen & Veggie-Verlauf':'Monatskosten & Veggie-Verlauf',a.monthly.map(x=>row(monthLabel(x.month),[['Anmeldungen',x.total],['Veggie',pct(x.veggieShare)],['Kosten',money(x.cost)],...(d?[['Saldo',money(x.balance)]]:[])],d&&x.balance!==null?signed(x.balance,max):'')).join('')||'<p class="empty">Keine auswertbaren Monate.</p>','Veggie-Anteil an allen Anmeldungen; Kosten nur aus erfassten Beträgen.');
 html+=statsPanel117('Arbeitszeit × Portionen',a.timed.length?kpis([['Zeiten erfasst',a.timed.length+' / '+a.all],['Portionen mit Zeit',a.timed.reduce((n,x)=>n+x.total,0)],['Gesamtzeit',timeText(a.timed.reduce((n,x)=>n+x.minutes,0))]])+scatter(a.timed,x=>x.total,x=>x.minutes,'Arbeitszeit nach Portionszahl',timeText,'time')+detail('Zeit und Portionen je Essen',a.timed.map(x=>row(dateDE(x.date)+' · '+(x.record.dish||'Verpflegung'),[['Portionen',x.total],['Zeit',timeText(x.minutes)],['Minuten / Portion',x.total?num(x.minutes/x.total):'–']],edit(x))).join('')):'<p class="empty">Keine Arbeitszeiten erfasst.</p>','Nur Verpflegungen mit erfassten Arbeitszeiten.');
 return html+(a.excluded?'<p class="note">'+a.excluded+' Einträge ohne gültige Anmeldedaten wurden nicht ausgewertet.</p>':'');
 }
 function personal(records,meals,p){
 const a=reimbursementAnalysis1121(records,meals,p),max=Math.max(1,...a.monthly.map(x=>Math.abs(x.balance)));
 return statsPanel117('Persönliche Erstattungen',kpis([['Tatsächlich erhalten',money(a.received)],['Persönliches Plus / Minus',money(a.balance)],['Abgegebene Belege',a.submittedCount],['Noch nicht zugeordnete Belege',a.unassignedCount],['Offene Abrechnungen',a.openCount],['Dokumentiert offene Kosten',money(a.openCost)]])+'<p class="note">Abgegebene Belege: '+esc(money(a.submittedCost))+'; noch nicht zugeordnet: '+esc(money(a.unassignedCost))+'. Abgabe und offene Abrechnungen nach Abgabedatum, nicht zugeordnete Belege nach Verpflegungsdatum. Erhaltenes Geld und persönlicher Saldo nach Auszahlungsdatum. Kein Einfluss auf Barbudget oder Dienstvergütung.</p>'+kpis([['Abgeschlossene Abrechnungen',a.paidCount],['Ø Wartezeit',a.wait===null?'–':num(a.wait)+' Tage']])+(a.invalid||a.conflicts?'<p class="note">'+(a.invalid+a.conflicts)+' ungültige oder mehrfach zugeordnete Abrechnungen wurden ausgeschlossen.</p>':''))+statsPanel117('Persönlicher Verlauf',a.monthly.map(x=>row(monthLabel(x.month),[['Erhalten',money(x.received)],['Belegkosten',money(x.cost)],['Plus / Minus',money(x.balance)]],signed(x.balance,max))).join('')||'<p class="empty">Keine Abrechnungen mit Auszahlungsdatum im Zeitraum.</p>','Nur dokumentierte Auszahlungen (auch 0 €); keine Schätzung offener Beträge.');
 }
 return {render,personal};
}
