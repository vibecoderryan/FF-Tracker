// Compact charts for the statistics views. Chart.js is vendored locally (MIT).
// Calculations are made by existing FF-Tracker functions; this module only renders rows.
let charts=new Map(),observer=null,generation=0,loading=null;
const palette=['#58a6df','#40bd91','#e5ac4e','#ab89dc','#ed758b','#70b8b8','#9da8ba'];
const nfmt=new Intl.NumberFormat('de-DE',{maximumFractionDigits:1});
function compactText(text,n=12){const s=String(text);return s.length>n?s.slice(0,n-1)+'…':s;}
export function compactChart1215(rows,type,format,esc,unit='count'){
 const clean=rows.map(([label,value])=>({label:String(label),value:Number(value)||0,display:String(format(value))}));
 const total=clean.reduce((n,r)=>n+r.value,0);const table=clean.map(r=>`<div class="stat-value-row1215" role="row"><span role="rowheader">${esc(r.label)}</span><strong role="cell">${esc(r.display)}${type==='pie'&&total>0?' · '+nfmt.format(r.value*100/total)+' %':''}</strong></div>`).join('');
 const values=`<details class="viz-more118 stat-values1215"><summary>Alle ${clean.length} Werte</summary><div class="stat-value-table1215" role="table" aria-label="Exakte Diagrammwerte">${table}</div></details>`;
 if(!clean.length)return '<div class="empty">Keine Daten im Zeitraum.</div>';
 if(clean.every(r=>r.value===0))return `<div class="stat-zero1215">Keine Werte im Zeitraum.</div>${values}`;
 if(clean.length>80||clean.some(r=>!Number.isFinite(r.value))||(type==='pie'&&clean.some(r=>r.value<0)))return `<div class="stat-zero1215">Alle Werte im Detail; die Verteilung ist für ein kompaktes Diagramm zu umfangreich.</div>${values.replace('<details','<details open')}`;
 const isPie=type==='pie',max=clean.reduce((a,b)=>a.value>=b.value?a:b),sum=clean.reduce((n,r)=>n+r.value,0);
 const intro=isPie?`<span>Gesamt</span><strong>${esc(format(sum))}</strong>`:`<span>Höchster Wert</span><strong>${esc(max.label)} · ${esc(max.display)}</strong>`;
 const list=isPie?`<div class="stat-pie-legend1215">${clean.slice(0,6).map((r,i)=>`<div><i style="--stat-color:${i===0?'var(--accent)':palette[(i-1)%palette.length]}" aria-hidden="true"></i><span>${esc(r.label)}</span><strong>${esc(r.display)} <small>${sum>0?nfmt.format(r.value*100/sum)+' %':'–'}</small></strong></div>`).join('')}${clean.length>6?`<small>6 von ${clean.length} Kategorien · alle Werte unten</small>`:''}</div>`:'';
 return `<figure class="stats-chart1215 ${isPie?'stat-pie1215':''}" data-chart-config1215="${esc(JSON.stringify({type,unit,rows:clean}))}" data-chart-status="waiting"><figcaption class="stat-chart-caption1215">${intro}</figcaption><div class="stat-chart-frame1215"><span class="stat-chart-loading1215" aria-hidden="true">Diagramm wird geladen …</span><canvas role="img" aria-label="${isPie?'Verteilung':type==='line'?'Zeitverlauf':'Säulendiagramm'}. Exakte Werte in der Liste darunter."></canvas>${isPie?`<div class="stat-pie-total1215" aria-hidden="true"><strong>${esc(format(sum))}</strong><small>Gesamt</small></div>`:''}</div>${list}<div class="stat-chart-readout1215" aria-live="polite">${isPie?'Anteil antippen für Details.':'Antippen: genauer Wert.'}</div>${values}</figure>`;
}
function colors(){const root=document.documentElement,s=getComputedStyle(root),get=(k,f)=>s.getPropertyValue(k).trim()||f;return {ink:get('--ink','#eef1f6'),muted:get('--muted','#b3bdcc'),line:get('--line','#354150'),surface:get('--surface','#191f28'),alt:get('--surface-alt','#25303d'),accent:get('--accent','#e3ff36'),radius:root.dataset.design==='modern'?5:root.dataset.design==='minimal'?3:1,font:get('--ff-chart-font',s.fontFamily||'system-ui'),motion:root.dataset.motion!=='off'&&!matchMedia('(prefers-reduced-motion: reduce)').matches};}
function axisText(unit,v,minuteScale){return unit==='minutes'?(minuteScale?nfmt.format(v)+' min':nfmt.format(v/60)+' h'):unit==='cents'?nfmt.format(v/100)+' €':nfmt.format(v);}
function axisLabel1215(label,rows,width){const week=/^(\d{4})-KW(\d{1,2})$/.exec(label);if(week){const same=rows.every(r=>r.label.startsWith(week[1]+'-KW'));return same?'KW '+week[2]:week[1].slice(2)+'·KW'+week[2]}return compactText(label,width<450?8:12)}
function timeStep1215(data){const max=Math.max(...data.map(Math.abs));if(max<180)return {minuteScale:true,stepSize:Math.max(1,[5,10,15,20,30,45,60].find(v=>v>=max/3)||60)};const raw=max/180,unit=10**Math.floor(Math.log10(Math.max(1,raw)));const nice=[1,2,2.5,4,5,10].find(v=>v*unit>=raw)||10;return {minuteScale:false,stepSize:Math.ceil(nice*unit)*60};}
function getLib(){if(!loading)loading=import('./chartjs-4.6.5.umd.min.js').then(()=>{if(typeof window.Chart!=='function')throw Error('Diagramm-Bibliothek nicht verfügbar.');return window.Chart}).catch(e=>{loading=null;throw e});return loading;}
async function draw(host,token){
 if(charts.has(host)||host.dataset.chartStatus==='loading'||!host.isConnected)return;
 host.dataset.chartStatus='loading';
 try{
  const Chart=await getLib();if(token!==generation||!host.isConnected)return;
  const {type,unit,rows}=JSON.parse(host.dataset.chartConfig1215),canvas=host.querySelector('canvas'),c=colors(),pie=type==='pie',line=type==='line',data=rows.map(r=>r.value),readout=host.querySelector('.stat-chart-readout1215'),clr=[c.accent,...palette];
  const show=i=>{const r=rows[i];if(r&&readout)readout.textContent=r.label+' · '+r.display+(pie?' · '+nfmt.format(r.value*100/data.reduce((n,x)=>n+x,0))+' %':'');};
  const ds={data,label:'Wert',backgroundColor:pie?rows.map((r,i)=>clr[i%clr.length]):c.accent,borderColor:pie?c.surface:c.accent,borderWidth:pie?2:line?2:0,borderRadius:pie?0:c.radius,pointRadius:line?(rows.length<=12?3:2):0,pointHoverRadius:5,pointBackgroundColor:c.accent,pointBorderColor:c.surface,pointBorderWidth:1,tension:0,fill:false,barPercentage:.82,categoryPercentage:.85,maxBarThickness:32};
  const commonFont={family:c.font,size:10,weight:'500'},timeScale=unit==='minutes'?timeStep1215(data):null;
  const opt={responsive:true,maintainAspectRatio:false,devicePixelRatio:Math.min(window.devicePixelRatio||1,2),animation:false,locale:'de-DE',layout:{padding:{top:4,right:6,bottom:0,left:1}},plugins:{legend:{display:false},tooltip:{enabled:true,displayColors:false,backgroundColor:c.alt,titleColor:c.ink,bodyColor:c.ink,borderColor:c.line,borderWidth:1,padding:8,callbacks:{title:ctx=>ctx.length?rows[ctx[0].dataIndex]?.label:'',label:ctx=>rows[ctx.dataIndex]?.display||''}}},interaction:{mode:'nearest',axis:pie?'xy':'x',intersect:pie},onClick:(event,active)=>{if(active.length)show(active[0].index)},events:['mousemove','mouseout','click','touchstart','touchmove']};
  if(pie){opt.cutout='63%';opt.rotation=0;opt.layout.padding=3;}
  else{opt.scales={x:{grid:{display:false},border:{display:false},ticks:{color:c.muted,font:commonFont,autoSkip:true,maxTicksLimit:host.clientWidth<450?6:12,maxRotation:0,minRotation:0,callback:function(v){return axisLabel1215(rows[v]?.label||'',rows,host.clientWidth)} }},y:{beginAtZero:true,grid:{color:c.line,lineWidth:.65},border:{display:false},ticks:{color:c.muted,font:commonFont,maxTicksLimit:4,precision:unit==='count'?0:undefined,stepSize:timeScale?.stepSize,callback:v=>axisText(unit,v,timeScale?.minuteScale)}}};}
  const chart=new Chart(canvas,{type:pie?'doughnut':line?'line':'bar',data:{labels:rows.map(r=>r.label),datasets:[ds]},options:opt});charts.set(host,chart);host.dataset.chartStatus='ready';
 }catch(err){if(!host.isConnected||token!==generation)return;host.dataset.chartStatus='failed';const details=host.querySelector('details');if(details)details.open=true;const c=host.querySelector('.stat-chart-readout1215');if(c)c.textContent='Diagramm konnte nicht geladen werden. Die exakten Werte stehen unten.';console.warn('FF-Tracker Statistik: Diagramm nicht verfügbar',err?.message);}
}
export function clearStatsCharts1215(){generation++;observer?.disconnect();observer=null;for(const chart of charts.values())chart.destroy();charts.clear();}
export function mountStatsCharts1215(root=document){const token=generation;let nodes=[...root.querySelectorAll('[data-chart-config1215]')];if(!nodes.length)return;
 if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){observer?.unobserve(entry.target);draw(entry.target,token)}},{rootMargin:'140px 0px'});nodes.forEach(n=>observer.observe(n));}
 else {for(const node of nodes)if(node.offsetWidth)draw(node,token);}
}
// Details can be opened by keyboard; hidden charts remain lazily instantiated.
document.addEventListener('toggle',e=>{if(e.target instanceof HTMLDetailsElement&&e.target.open)for(const h of e.target.querySelectorAll('[data-chart-config1215]'))if(h.offsetWidth)draw(h,generation)},true);
