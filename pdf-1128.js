// Lokale echte PDF-Generierung (PDF 1.4, A4). Keine Browser-Druckfunktion,
// Onlinebibliothek oder Netzwerkzugriff nötig. Zeichensatz: WinAnsi.
const encoder=new TextEncoder();
const cpMap={'€':128,'‚':130,'ƒ':131,'„':132,'…':133,'†':134,'‡':135,'ˆ':136,'‰':137,'Š':138,'‹':139,'Œ':140,'Ž':142,'‘':145,'’':146,'“':147,'”':148,'•':149,'–':150,'—':151,'˜':152,'™':153,'š':154,'›':155,'œ':156,'ž':158,'Ÿ':159};
function toWinAnsi(str){const out=[];for(const c of String(str??'')){const n=c.codePointAt(0);out.push(n<128||(n>=160&&n<=255)?n:(cpMap[c]??63))}return out}
function hex(str){return toWinAnsi(str).map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()}
function clean(str){return String(str??'').replace(/[\r\n\t]+/g,' ').replace(/\s+/g,' ').trim()}
const WIDTHS=[[556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,350,556,350,222,556,333,1000,556,556,333,1000,667,333,1000,350,611,350,350,222,222,333,333,350,556,1000,333,1000,500,333,944,350,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,350,556,350,278,556,500,1000,556,556,333,1000,667,333,1000,350,611,350,350,278,278,500,500,350,556,1000,333,1000,556,333,944,350,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556]];
// A4, selectable print profiles, physical margins, searchable text and lossless pagination.
const PAGE_W=595.28,PAGE_H=841.89;
const W=(s,size,bold=false)=>toWinAnsi(s).reduce((a,c)=>a+WIDTHS[bold?1:0][c],0)*size/1000;
// Prefer spaces and existing explicit word boundaries. Only a genuinely
// oversized, unbreakable word is split (never omit characters).
function wrap(s,width,size=9,bold=false){const lines=[];width=Math.max(1,width);
 for(const p of String(s??'').split(/\r?\n/)){
  let line='';const push=()=>{if(line){lines.push(line);line=''}};
  for(const word of p.split(/\s+/).filter(Boolean)){
   const candidate=line?line+' '+word:word;
   if(W(candidate,size,bold)<=width){line=candidate;continue}
   push();if(W(word,size,bold)<=width){line=word;continue}
   // Hyphenated compounds retain their hyphen at the end of the line.
   const parts=word.match(/[^-\/]+[-\/]?|[-\/]/g)||[word];
   for(const part of parts){
    if(line&&W(line+part,size,bold)>width)push();
    if(W(part,size,bold)<=width){line+=part;continue}
    for(const c of part){if(line&&W(line+c,size,bold)>width)push();line+=c}
   }
  }
  if(line)push();else if(!p.trim())lines.push('');
 }
 return lines.length?lines:[''];
}

const gray='0.22 0.22 0.22',black='0.08 0.08 0.08';
function ink(hexColor){const match=/^#([0-9a-f]{6})$/i.exec(hexColor||'');if(!match)return gray;let a=match[1].match(/../g).map(x=>parseInt(x,16)/255);const luminance=()=>a.map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);while(luminance()>.18)a=a.map(v=>v*.9);return a.map(v=>v.toFixed(3)).join(' ')}
const numeric=h=>/^(anzahl|menge|stunden|zeit(?!raum|nachweis)|dauer|vergütung|betrag|soll|ist|differenz|saldo|einnahmen|ausgaben|kosten|fleisch|veggie|küche|platz|eur|summe|gesamt|personen|ergebnis)/i.test(h);
const fixedColumn=h=>numeric(h)||/^(datum|verpflegungsdatum|beginn|ende|ausgabe|rückgabe|monat|quartal|nummer|prüfen)$/i.test(h);
const textPriority=h=>/stichwort|bezeichnung|artikel|lehrgang|wettkampf|veranstaltung|titel|bemerkung|notiz|trupp \/ kennung|gericht|bekleidung|stück|dienst$|person$|leitung|ort$|arbeitszeit/i.test(h)?3:1.4;
// Widths: reserve complete amounts, counts, dates and durations first;
// share spare width between flexible text columns according to their content.
function tableColumns(headers,rows,usable,baseSize,eco){
 const n=headers.length,pad=n>=7?(eco?2.5:3.5):(eco?3:5);
 if(!n)return {fs:baseSize,pad,widths:[]};
 let fs=baseSize,mins=[],desired=[];
 const measure=()=>{
  mins=[];desired=[];
  for(let i=0;i<n;i++){
   const h=headers[i],fixed=fixedColumn(h),vals=rows.map(r=>String(r[i]??'')),head=W(h,fs,true);
   const full=vals.reduce((max,v)=>v.split(/\r?\n/).reduce((m,line)=>Math.max(m,W(line,fs)),max),0);
   const tokens=vals.flatMap(v=>v.split(/[\s\-\/]+/)).map(v=>W(v,fs)).sort((a,b)=>a-b);
   const longest=tokens.at(-1)||0,typical=tokens[Math.floor((tokens.length-1)*.92)]||0;
   const limit=usable*(n===1?1:n===2?.76:n<=4?.48:.40)-pad*2;
   const min=fixed?Math.max(head,Math.min(full,usable*.28)):Math.max(head,Math.min(longest,limit,Math.max(typical,fs*12)));
   mins.push(Math.max(19,min+pad*2+1));
   desired.push(fixed?mins[i]:Math.max(mins[i],Math.min(full+pad*2+1,limit+pad*2)));
  }
 };
 measure();while(mins.reduce((a,b)=>a+b,0)>usable&&fs>7.5){fs=Math.max(7.5,fs-.25);measure()}
 let total=mins.reduce((a,b)=>a+b,0);
 if(total>usable){ // Pathological content: still remain inside the page.
  const floor=Math.min(19,usable/n),base=floor*n,excess=total-base;
  mins=mins.map(v=>floor+(v-floor)*(usable-base)/Math.max(1,excess));total=usable;
 }
 const spare=Math.max(0,usable-total),flex=mins.map((v,i)=>fixedColumn(headers[i])?0:Math.max(0,desired[i]-v)*textPriority(headers[i]));
 let weights=flex,sum=weights.reduce((a,b)=>a+b,0);
 if(!sum){weights=headers.map(h=>fixedColumn(h)?0:textPriority(h));sum=weights.reduce((a,b)=>a+b,0)}
 if(!sum){weights=mins;sum=total}
 const widths=mins.map((v,i)=>v+spare*weights[i]/Math.max(1,sum));
 // Account for floating point rounding in the final column.
 widths[n-1]+=usable-widths.reduce((a,b)=>a+b,0);
 return {fs,pad,widths};
}
function crestData(c){if(!c||!/^data:image\/jpeg;base64,[a-z0-9+/=]+$/i.test(c.data||'')||!Number.isInteger(c.width)||!Number.isInteger(c.height)||c.width<1||c.height<1||c.width>600||c.height>600||c.data.length>500000)return null;try{const bytes=atob(c.data.split(',')[1]);if(bytes.charCodeAt(0)!==255||bytes.charCodeAt(1)!==216)return null;return {...c,hex:Array.from(bytes,b=>b.charCodeAt(0).toString(16).padStart(2,'0')).join('')+'>'}}catch{return null}}
function makeReport({title='Bericht',subtitle='',area='',dataCount='',metrics=[],sections=[],options={}}={}){
 const profile=['eco','standard','digital'].includes(options.profile)?options.profile:'standard',eco=profile==='eco',accent=profile==='digital'?ink(options.accent):black,bodySize=eco?9:10,lead=eco?12:14,gap=eco?5:9,bottom=58;
 const crest=crestData(options.crest),brigade=[options.firebrigade,options.municipality].filter(Boolean).join(' · '),person=options.name||'';
 const scope=String(subtitle||'Gesamter Datenbestand').replace(/\s*·\s*eigenständiger Fachbereich/gi,'').replace(/^eigenständiger Fachbereich$/i,'Gesamter Datenbestand');
 const meta=[['Bereich',area||title],['Datenbestand',[scope,dataCount].filter(Boolean).join(' · ')],...(options.personal===false?[]:[['Feuerwehr',brigade||'Nicht angegeben']])];
 const content=sections.filter(s=>s.text||s.chart?.labels?.length||s.rows?.length||s.showEmpty);const visible=content.length?content:metrics.length?[]:[{title:'Daten',text:'Keine Einträge im ausgewählten Zeitraum.'}];
 const sizeForCols=n=>n>=8?(eco?8:8.5):n>=6?(eco?8.5:9):bodySize;
 function layout(toc=null){const pages=[],starts=[];let ops=[],y=0,pageNo=0;const left=options.binding?56:42,right=PAGE_W-left,usable=right-left;
  const txt=(s,x,yy,size=bodySize,bold=false,color=black)=>ops.push(`${color} rg BT /${bold?'F2':'F1'} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${yy.toFixed(2)} Tm <${hex(clean(s))}> Tj ET`);
  const rule=(yy,x1=left,x2=right,strong=false)=>ops.push(`${strong?'0.35':'0.76'} G ${strong?.65:.35} w ${x1.toFixed(2)} ${yy.toFixed(2)} m ${x2.toFixed(2)} ${yy.toFixed(2)} l S`);
  const rect=(x,yy,w,h,fill=gray)=>{if(w>0&&h>0)ops.push(`${fill} rg ${x.toFixed(2)} ${yy.toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`)};
  const flush=()=>{if(ops.length)pages.push({ops:ops.join('\n'),left,right})};
  const newPage=()=>{flush();ops=[];pageNo++;y=PAGE_H-43;txt('FF-Tracker',left,y,8,false,gray);const date='Erstellt: '+new Date().toLocaleDateString('de-DE');txt(date,right-W(date,8),y,8,false,gray);y-=12;rule(y,left,right,true);y-=pageNo===1?27:18;
   if(pageNo===1){const crestW=crest?45:0;const top=y;if(crest){const k=Math.min(40/crest.width,40/crest.height);ops.push(`q ${(crest.width*k).toFixed(2)} 0 0 ${(crest.height*k).toFixed(2)} ${(right-crest.width*k).toFixed(2)} ${(top-31).toFixed(2)} cm /Crest Do Q`)}for(const l of wrap(title,usable-crestW,20,true)){txt(l,left,y,20,true,accent);y-=24}for(const [label,value] of meta){const prefix=label+':',labelW=78;txt(prefix,left,y,9,true);for(const l of wrap(value,usable-crestW-labelW,9)){txt(l,left+labelW,y,9);y-=12}}if(options.personal!==false&&person){for(const l of wrap('Erstellt von: '+person,usable-crestW,8)){txt(l,left,y,8,false,gray);y-=10}}if(crest)y=Math.min(y,top-39);y-=8;rule(y);y-=17;}
   else{const name=wrap(title+' · '+scope,usable,9,true);for(const l of name.slice(0,3)){txt(l,left,y,9,true,gray);y-=12}y-=5}
  };
  const need=h=>{if(y-h<bottom)newPage()};
  const heading=(s,min=22)=>{const a=wrap(s,usable,11,true);need(a.length*14+min+gap);for(const l of a){txt(l,left,y,11,true,accent);y-=14}y-=gap};
  const paragraph=(s)=>{for(const l of wrap(s,usable,bodySize)){need(lead);txt(l,left,y);y-=lead}y-=gap};
  newPage();
  // Flexible metrics, two/three columns, no toner-intensive cards.
  const cols=metrics.length>=3&&!/ASÜ|PROTOKOLL/i.test(title)?3:2,cw=(usable-12*(cols-1))/cols;
  for(let i=0;i<metrics.length;i+=cols){const items=metrics.slice(i,i+cols).map(([k,v])=>[wrap(k,cw,8),wrap(v,cw,/ASÜ|PROTOKOLL/i.test(title)?11:17,true)]);const valueSize=/ASÜ|PROTOKOLL/i.test(title)?11:17,lh=10,vh=valueSize+4;const h=Math.max(...items.map(([a,b])=>a.length*lh+b.length*vh))+gap+3;need(h);items.forEach(([a,b],j)=>{const x=left+j*(cw+12);let yy=y;for(const l of a){txt(l,x,yy,8,false,gray);yy-=lh}yy-=5;for(const l of b){txt(l,x,yy,valueSize,true);yy-=vh}});y-=h+gap;}
  if(metrics.length){rule(y);y-=gap+8}
  if(toc){heading('Inhaltsverzeichnis');for(let i=0;i<visible.length;i++){const a=wrap(visible[i].title||'Daten',usable-42,bodySize);need(a.length*lead+2);txt(String(toc[i]||''),right-W(String(toc[i]||''),bodySize),y);for(const l of a){txt(l,left,y);y-=lead}y-=2}y-=gap;}
  for(const s of visible){const headers=s.headers||[],rows=s.rows||[];
   const {fs,pad,widths}=tableColumns(headers,rows,usable,sizeForCols(headers.length),eco),lh=fs+3;
   // Offsets are relative to the document margin, never to a previous page.
   let xx=0;const xs=widths.map(w=>{const x=xx;xx+=w;return x});
   const rowLines=(r,bold=false)=>headers.map((h,i)=>{
    const text=String(r[i]??''),available=Math.max(1,widths[i]-2*pad);
    // Keep individual values and words intact by allowing a small size
    // adjustment, but do not shrink body copy to squeeze in whole sentences.
    const lineSize=t=>{const w=W(t,fs,bold);return w>available?Math.max(7,fs*available/w):fs};
    const lines=text.split(/\r?\n/).flatMap(p=>{
     const single=fixedColumn(h)||!p.trim().includes(' ');
     const small=lineSize(p);
     if(single&&W(p,small,bold)<=available+.01)return [{text:p,size:small}];
     // A modest reduction prevents needless word breaks in narrow columns.
     const longest=p.split(/\s+/).reduce((w,word)=>Math.max(w,W(word,fs,bold)),0);
     const fit=longest>available?fs*available/longest:fs;
     const use=fit>=Math.min(fs,7.5)?fit:fs;
     return wrap(p,available,use,bold).map(text=>({text,size:use}));
    });
    return lines.length?lines:[{text:'',size:fs}];
   });
   const headLines=rowLines(headers,true),rowHeight=a=>a.length?Math.max(...a.map(v=>v.length))*lh+2*pad:0,headH=rowHeight(headLines);
   const fullFirstRow=rows.length?rowHeight(rowLines(rows[0],/^(Gesamt|Summe|Gesamtsumme)$/i.test(String(rows[0][0]||'')))):lh+2*pad;const firstRowH=fullFirstRow<PAGE_H-210-headH?fullFirstRow:lh*3+2*pad;
   const chart=s.chart,firstChartH=chart?.labels?.length?(chart.type==='pie'&&chart.labels.length<=8?Math.max(126,chart.labels.reduce((n,l,i)=>n+wrap(l+' · '+String(chart.values?.[i]??0),usable-160,9).length*11+6,10)):Math.max(wrap(chart.labels[0],usable*.36-6,9).length*11,14)+(chart.signed||chart.values?.some(v=>v<0)?13:0)+gap):0;
   heading(s.title||'Daten',Math.max(headH+(headers.length?firstRowH:lead),Math.min(300,firstChartH)));starts.push(pageNo);
   if(s.text)paragraph(s.text);
   if(s.chart?.labels?.length){const labels=s.chart.labels,values=s.chart.values||[],max=Math.max(1,...values.map(v=>Math.abs(Number(v)||0)));const signed=s.chart.signed===true||values.some(v=>Number(v)<0),total=values.reduce((n,v)=>n+Math.max(0,Number(v)||0),0);if(s.chart.type==='pie'&&!signed&&labels.length<=8&&total>0&&firstChartH<=300){const legend=labels.map((l,i)=>wrap(l+' · '+String(values[i]??0),usable-160,9));const h=Math.max(126,legend.reduce((n,a)=>n+a.length*11+6,0)+10);need(h+gap);const cx=left+60,cy=y-54,r=49;let angle=-Math.PI/2,ly=y-5;for(let i=0;i<labels.length;i++){const next=angle+Math.PI*2*Math.max(0,Number(values[i])||0)/total,g=(.20+i*.68/Math.max(1,labels.length-1)).toFixed(3),fill=profile==='digital'&&i===0?accent:`${g} ${g} ${g}`;if(next>angle){const n=Math.max(2,Math.ceil((next-angle)*24));let path=`${fill} rg 1 G .5 w ${cx.toFixed(2)} ${cy.toFixed(2)} m`;for(let j=0;j<=n;j++){const a=angle+(next-angle)*j/n;path+=` ${(cx+r*Math.cos(a)).toFixed(2)} ${(cy+r*Math.sin(a)).toFixed(2)} l`}ops.push(path+' h B')}angle=next;rect(left+125,ly-2,9,9,fill);for(const l of legend[i]){txt(l,left+141,ly,9);ly-=11}ly-=6}y-=h+gap;}else {const display=labels.map((_,i)=>s.chart.unit==='€'?new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'}).format(Number(values[i])||0):String(values[i]??0)+(s.chart.unit?' '+s.chart.unit:'')),vw=Math.max(50,...display.map(v=>W(v,9,true)+7));const axis=()=>{const cx=left+usable*.38,cw=Math.max(10,usable*.62-vw);return {cx,cw,zero:signed?cx+cw/2:cx}};const axisHead=()=>{if(!signed)return;const {zero}=axis();const z=s.chart.unit==='€'?'0 €':'0';txt(z,zero-W(z,8)/2,y,8,false,gray);y-=13};if(signed){need(13+14+gap);axisHead()}for(let i=0;i<labels.length;i++){const n=Number(values[i])||0,label=wrap(labels[i],usable*.36-6,9),h=Math.max(label.length*11,14)+gap;if(y-h<bottom){newPage();heading((s.title||'Diagramm')+' · Fortsetzung',h+(signed?13:0));axisHead()}label.forEach((l,j)=>txt(l,left,y-j*11,9));const {cw,zero}=axis(),len=Math.abs(n)/max*(signed?cw/2:cw);rect(n<0?zero-len:zero,y-3,len,7,profile==='digital'?accent:'0.36 0.36 0.36');if(signed)ops.push(`0.25 G 0.8 w ${zero.toFixed(2)} ${(y+6).toFixed(2)} m ${zero.toFixed(2)} ${(y-h+6).toFixed(2)} l S`);txt(display[i],right-W(display[i],9,true),y,9,true);y-=h}}y-=gap}
   if(!headers.length){y-=gap;continue}
   // Table headers are repeated after every break, including very tall split rows.
   const paint=(lines,head=false,offset=0,count=Math.max(...lines.map(a=>a.length)),total=false)=>{
    const h=count*lh+2*pad;if(head)rule(y,left,right,true);
    for(let i=0;i<lines.length;i++)for(let j=0;j<count;j++){
     const l=lines[i][offset+j];if(l===undefined)continue;const bold=head||total;
     const x=left+xs[i]+(numeric(headers[i])?widths[i]-pad-W(l.text,l.size,bold):pad);
     txt(l.text,x,y-pad-fs-j*lh,l.size,bold);
    }
    y-=h;rule(y,left,right,head);
   };
   const header=()=>paint(headLines,true);const nextTable=()=>{newPage();heading((s.title||'Daten')+' · Fortsetzung',headH+lh+2*pad);header()};
   if(y-headH-firstRowH<bottom){newPage();heading((s.title||'Daten')+' · Fortsetzung',headH+lh+2*pad)}header();
   for(const r of rows.length?rows:[['Keine Einträge']]){const isTotal=/^(Gesamt|Summe|Gesamtsumme)$/i.test(String(r[0]||'')),a=rowLines(r,isTotal),total=Math.max(...a.map(v=>v.length));let off=0;const fullHeight=total*lh+2*pad;
    if(y-fullHeight<bottom&&fullHeight<PAGE_H-210-headH)nextTable();
    while(off<total){let fit=Math.floor((y-bottom-2*pad-3)/lh);if(fit<1){nextTable();fit=Math.max(1,Math.floor((y-bottom-2*pad-3)/lh))}const count=Math.min(fit,total-off);paint(a,false,off,count,isTotal);off+=count;if(off<total)nextTable()}
   }
   if(s.total){y-=4;for(const l of wrap(s.total,usable,9,true)){need(lead);txt(l,left,y,9,true);y-=lead}}y-=gap+8;
  }
  if(options.signature){need(65);y-=36;const mid=left+usable*.48;rule(y,left,mid-10,true);rule(y,mid+16,right,true);txt('Ort, Datum',left,y-13,8);txt('Unterschrift',mid+16,y-13,8);y-=20}
  flush();return {pages,starts};
 }
 let result=layout();if(options.toc&&result.pages.length>=3&&visible.length>=3){let refs=result.starts;for(let i=0;i<4;i++){result=layout(refs);if(JSON.stringify(refs)===JSON.stringify(result.starts))break;refs=result.starts}}
 const pages=result.pages,objects=[null,'<< /Type /Catalog /Pages 2 0 R >>',null,'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'],kids=[];
 pages.forEach(({ops,left,right},i)=>{const pageId=5+i*2,streamId=pageId+1,crestId=5+pages.length*2;kids.push(`${pageId} 0 R`);objects[pageId]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> ${crest&&i===0?`/XObject << /Crest ${crestId} 0 R >>`:''} >> /Contents ${streamId} 0 R >>`;const foot=`${i+1} / ${pages.length}`;const str=ops+`\n0.65 G 0.4 w ${left} 43 m ${right} 43 l S\n${gray} rg BT /F1 8 Tf 1 0 0 1 ${left} 30 Tm <${hex('FF-Tracker')}> Tj ET\n${gray} rg BT /F1 8 Tf 1 0 0 1 ${right-W(foot,8)} 30 Tm <${hex(foot)}> Tj ET`;objects[streamId]=`<< /Length ${encoder.encode(str).length} >>\nstream\n${str}\nendstream`});
 if(crest)objects.push(`<< /Type /XObject /Subtype /Image /Width ${crest.width} /Height ${crest.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter [/ASCIIHexDecode /DCTDecode] /Length ${crest.hex.length} >>\nstream\n${crest.hex}\nendstream`);
 objects[2]=`<< /Type /Pages /Count ${pages.length} /Kids [${kids.join(' ')}] >>`;
 // All operators/hex payloads are ASCII: string offsets are byte offsets. Assemble once.
 const parts=['%PDF-1.4\n% FF-Tracker\n'],offsets=[0];let pos=parts[0].length;for(let i=1;i<objects.length;i++){offsets[i]=pos;const s=`${i} 0 obj\n${objects[i]}\nendobj\n`;parts.push(s);pos+=s.length}parts.push(`xref\n0 ${objects.length}\n0000000000 65535 f \n${offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${pos}\n%%EOF\n`);return new Blob(parts,{type:'application/pdf'});
}
export {makeReport};
