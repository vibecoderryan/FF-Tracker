// EINSATZ.LOG original, locally drawn SVG symbols. No network or external font.
// Each path is authored on a 24 x 24 canvas; only trusted registry entries are rendered.
const raw={
 'Feuerwehr':[
 ['engine','Löschfahrzeug','M2 7h12v10H2z M14 10h4l4 4v3h-8 M16 11v3h5 M4 7V4h9v3 M4 12h8 M4 14h8 M5 17a2 2 0 1 0 4 0 M16 17a2 2 0 1 0 4 0','LF HLF TLF Auto Einsatz'],
 ['ladder','Drehleiter','M2 16h20v3H2z M5 16v-4h5v4 M7 11 19 3l2 3L9 14 M12 9l2 3 M16 6l2 3 M5 19v2 M18 19v2','DLK Fahrzeug'],
 ['flame','Brand','M12 22c-5 0-8-4-8-8 0-3 2-6 4-8 0 3 2 4 3 5 2-3 3-6 2-9 5 4 7 8 7 12 0 5-3 8-8 8z M12 22c-3-1-4-4-2-7l2-2c0 3 3 3 3 6 0 2-2 3-3 3','Feuer B'],
 ['helmet','Feuerwehrhelm','M3 16v-3a9 9 0 0 1 18 0v3 M1 16h22v3H1z M10 4v9h4V4 M6 19v2h12v-2','Schutzbekleidung PSA'],
 ['hydrant','Hydrant','M8 21V10a4 4 0 0 1 8 0v11 M6 21h12 M7 10h10 M10 3h4 M12 3v3 M8 12H3v5h5 M16 12h5v5h-5 M10 17h4','Wasser Löschwasser'],
 ['hose','Schlauch','M12 3a9 9 0 1 0 9 9H8a4 4 0 1 0 4-4 M12 3v5 M21 12h2v7h-5v-3 M18 19v3','Wasser Rollschlauch'],
 ['nozzle','Strahlrohr','M3 15l9-8 4 4-9 8z M12 7l3-3 5 5-4 3 M4 16l-2 3 3 3 2-3 M19 3l2-1 M21 6h2 M20 12l2 2','Wasser'],
 ['axe','Feuerwehraxt','M4 21 17 6 M11 5l5-3 6 6-5 4-4-3-3 1z M3 20l2 2','Werkzeug'],
 ['siren','Alarm / Sirene','M5 17v-6a7 7 0 0 1 14 0v6 M3 17h18v4H3z M12 1v2 M2 6l3 2 M22 6l-3 2 M10 11l2-2 2 2','Alarmierung Einsatz'],
 ['radio','Funkgerät','M7 6V2 M5 6h14v16H5z M8 9h8v4H8z M8 16h8 M8 19h8 M19 8h2v5h-2','Sprechfunk Melder'],
 ['mask','Atemschutzmaske','M12 2c5 0 9 5 9 10 0 5-5 10-9 10s-9-5-9-10c0-5 4-10 9-10z M5 8h14l-2 5H7z M12 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6z','ASÜ Atemschutz'],
 ['tank','Atemschutzgerät','M7 6h10v15H7z M10 6V2h4v4 M10 12h4 M5 8H3v11h4 M17 8h4v11h-4','PA Flasche'],
 ['rescue','Technische Hilfeleistung','M3 4l7 7 7-7 3 3-7 7 7 7 M10 14 3 21l-2-2 7-7 M15 5l4-3 3 3-2 4','TH Rettung Schere'],
 ['water','Wasser / Unwetter','M12 2C8 8 5 10 5 15a7 7 0 0 0 14 0c0-5-3-7-7-13z M8 15c0 2 1 3 3 4','Hochwasser'],
 ['tree','Baum / Sturmschaden','M12 2 5 10h4l-6 7h8v5h2v-5h8l-6-7h4z','Unwetter Wald'],
 ['medical','Erste Hilfe','M3 5h18v16H3z M9 5V2h6v3 M10 9h4v3h3v4h-3v3h-4v-3H7v-4h3z','Sanität Rettung'],
 ['traffic','Verkehrsunfall','M4 14l2-6h12l2 6v5H4z M4 14h16 M7 17h2 M15 17h2 M6 19v3 M18 19v3 M2 5l2 2 M22 5l-2 2 M12 1v4','VU Auto'],
 ['hazard','Gefahrstoff','M12 2 22 20H2z M12 8v6 M12 17v.1','Warnung Gefahr'],
 ['station','Feuerwache','M2 10 12 2l10 8v12H2z M6 22V12h12v10 M6 15h12 M6 18h12','Gerätehaus Gebäude'],
 ['shield','Schutz / Sicherheit','M12 2 21 5v7c0 5-5 9-9 10-4-1-9-5-9-10V5z M8 12l3 3 5-6','Sicherheit Brandschutz'] ],
 'Dienst & Ausbildung':[
 ['clock','Dienst / Uhr','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6v6l4 2','Zeit Stunden'],
 ['book','Lehrgang / Buch','M2 5c4-2 7-1 10 1 3-2 6-3 10-1v15c-4-2-7-1-10 1-3-2-6-3-10-1z M12 6v15','Ausbildung Lernen'],
 ['cap','Qualifikation','M1 8 12 2l11 6-11 6z M5 10v7c4 3 10 3 14 0v-7 M22 9v8','Lehrgang Abschluss'],
 ['clipboard','Unterricht / Checkliste','M7 4H4v18h16V4h-3 M8 2h8v5H8z M8 11l1 1 2-3 M13 11h4 M8 16l1 1 2-3 M13 16h4','Plan Dienst'],
 ['people','Jugendfeuerwehr / Gruppe','M8 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M16 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M2 21v-4a6 6 0 0 1 12 0v4z M14 13a5 5 0 0 1 8 4v4h-5','Team Personal'],
 ['trophy','Wettkampf / Pokal','M7 2h10v8a5 5 0 0 1-10 0z M7 4H2v3c0 4 3 5 5 5 M17 4h5v3c0 4-3 5-5 5 M12 15v5 M7 22h10 M9 20h6','Hall of Fame Sieg'],
 ['medal','Wertungsrichter / Medaille','M5 2h5l4 8 M19 2h-5l-4 8 M12 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M12 13l1 2 2 .3-1.5 1.5 .4 2.2-1.9-1-1.9 1 .4-2.2L9 15.3l2-.3z','Auszeichnung Wettbewerb'],
 ['whistle','Übung / Pfeife','M3 8h10a7 7 0 1 1-7 7v-3H3z M3 8V5h7v3 M13 11a3 3 0 1 0 0 6 3 3 0 0 0 0-6z','Sport'],
 ['target','Ziel / Prüfung','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z','Ziele Training'],
 ['certificate','Urkunde','M3 2h18v16H3z M7 6h10 M7 10h8 M15 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M13 21l-1 2 3-1 3 1-1-2','Nachweis'] ],
 'Organisation & Technik':[
 ['check','Aufgabe / Erledigt','M3 12l6 6L21 6','ToDo Haken'],
 ['box','Beschaffung / Paket','M3 6 12 2l9 4v13l-9 3-9-3z M3 6l9 4 9-4 M12 10v12 M8 4l9 4v4','Material Bestellung'],
 ['tools','Werkzeug / Technik','M14 4a5 5 0 0 0-6 6L2 17l5 5 7-7a5 5 0 0 0 6-6l-3 3-4-4 3-3z','Wartung'],
 ['shirt','Bekleidung','M8 3 2 6l3 6 3-2v12h8V10l3 2 3-6-6-3a4 4 0 0 1-8 0z','Kleidung PSA'],
 ['cart','Einkauf','M2 3h3l3 13h12l2-10H6 M8 20a1 1 0 1 0 2 0 1 1 0 0 0-2 0 M17 20a1 1 0 1 0 2 0 1 1 0 0 0-2 0','Beschaffung Warenkorb'],
 ['meal','Verpflegung','M4 2v7 M7 2v7 M10 2v7 M4 9a3 3 0 0 0 6 0 M7 12v10 M17 2c-4 3-4 9 0 11h2V2z M19 13v9','Essen Küche'],
 ['cup','Getränke / Pause','M3 5h15v9a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7z M18 7h2a3 3 0 0 1 0 6h-2 M7 1v2 M12 1v2','Kaffee'],
 ['euro','Vergütung / Geld','M19 4.8C17.9 4.2 16.7 4 15.4 4 10.2 4 7 7.5 7 12s3.2 8 8.4 8c1.3 0 2.5-.2 3.6-.8 M3.5 10h12 M3.5 14h10.5','Euro Auszahlung Kasse'],
 ['document','Dokument / Bericht','M5 2h9l5 5v15H5z M14 2v6h5 M8 12h8 M8 16h8 M8 19h5','PDF Datei'],
 ['folder','Ablage / Projekt','M2 5h8l2 3h10v13H2z','Ordner'],
 ['key','Schlüssel / Zugang','M14 8a6 6 0 1 0-4 5.7L18 22h4v-4l-3-3h-3v-3l-2.6-2.6A6 6 0 0 0 14 8z M6 7h.1','Zutritt'],
 ['gear','Wartung / Einstellung','M10 2h4l1 3 3 1 3-1 2 4-2 2v3l2 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 2-2v-3L1 9l2-4 3 1 3-1z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z','Technik Reparatur'] ],
 'Öffentlichkeitsarbeit':[
 ['news','Beitrag / Zeitung','M3 3h15v19H3z M18 7h4v12a3 3 0 0 1-3 3 M6 7h9 M6 10h9 M6 13h4v6H6z M12 14h3 M12 17h3','FBÖ Presse Redaktion'],
 ['megaphone','Ankündigung','M2 9h5l13-6v18L7 15H2z M7 15l2 6h4l-2-5 M22 9v6','Werbung Öffentlichkeit'],
 ['camera','Foto / Dokumentation','M2 7h5l2-4h6l2 4h5v14H2z M12 9a5 5 0 1 0 0 10 5 5 0 0 0 0-10z','Bild'],
 ['video','Video','M2 5h14v14H2z M16 9l6-4v14l-6-4z','Film Reel'],
 ['message','Social Media / Nachricht','M2 3h20v15H9l-6 4v-4H2z M6 8h12 M6 12h8','Post Kommentar'],
 ['pen','Text / Entwurf','M3 16 16 3l5 5L8 21l-6 1z M13 6l5 5','Schreiben Beitrag'],
 ['hashtag','Hashtag','M9 2 5 22 M19 2l-4 20 M2 9h20 M2 16h20','Social Media'],
 ['bulb','Idee','M8 17v-3a7 7 0 1 1 8 0v3z M8 20h8 M10 22h4','Ideensammlung'],
 ['globe','Website / Internet','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M2 12h20 M12 2c-6 6-6 14 0 20 6-6 6-14 0-20z','Online Plattform'],
 ['chart','Statistik / Reichweite','M2 2v20h20 M5 18v-6h4v6z M11 18V8h4v10z M17 18V4h4v14z','Auswertung'] ],
 'Allgemein & Termine':[
 ['dot','Punkt','M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z','neutral Kreis'],
 ['calendar','Termin','M2 5h20v17H2z M2 10h20 M7 2v6 M17 2v6 M6 14h2 M11 14h2 M16 14h2 M6 18h2 M11 18h2','Datum'],
 ['star','Wichtig / Favorit','M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z','Priorität'],
 ['flag','Frist / Meilenstein','M4 22V2 M4 4h15l-4 5 4 5H4','Ziel'],
 ['pin','Ort / Treffen','M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13z M12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z','Standort'],
 ['bell','Erinnerung','M4 18l2-5V8a6 6 0 0 1 12 0v5l2 5z M9 20a3 3 0 0 0 6 0','Alarm Hinweis'],
 ['heart','Gesundheit / Privat','M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6z','Liebe Freizeit'],
 ['gift','Geburtstag / Anlass','M2 9h20v5H2z M4 14h16v8H4z M12 9v13 M12 9C0 9 6-2 12 9 18-2 24 9 12 9z','Feier'],
 ['home','Zuhause / Privat','M2 11 12 2l10 9 M5 9v13h14V9 M10 22v-8h4v8','Haus'],
 ['sun','Freizeit / Urlaub','M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12z M12 1v3 M12 20v3 M1 12h3 M20 12h3 M4 4l2 2 M18 18l2 2 M4 20l2-2 M18 6l2-2','Sonne'],
 ['moon','Nachtdienst','M21 15A10 10 0 1 1 9 2a9 9 0 0 0 12 13z','Nacht'],
 ['repeat','Serientermin','M3 11V6h16l-4-4 M19 6l-4 4 M21 13v5H5l4 4 M5 18l4-4','Wiederholung'],
 ['music','Musik / Veranstaltung','M9 18V5l12-3v14 M9 18a3 3 0 1 1-3-3h3 M21 16a3 3 0 1 1-3-3h3 M9 9l12-3','Fest'],
 ['bolt','Schnell / Energie','M13 1 3 14h8l-1 9 11-14h-8z','Blitz'],
 ['question','Sonstiges','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M8 8a4 4 0 1 1 6 3c-2 1-2 2-2 4 M12 18v.1','Unbekannt'] ]
};
export const iconGroups=Object.freeze(Object.keys(raw));
export const calendarIcons=Object.freeze(Object.entries(raw).flatMap(([group,rows])=>rows.map(([id,label,path,keywords])=>Object.freeze({id,label,path,keywords,group}))));
const registry=new Map(calendarIcons.map(x=>[x.id,x]));
const defaults=new Map(Object.entries({incident:'engine',duty:'clock',todo:'check',procurement:'box',course:'cap',judging:'medal',meal:'meal',public:'news'}));
export const defaultCalendarIcon=kind=>defaults.get(kind)||'calendar';
export const validCalendarIcon=id=>registry.has(id);
export const resolveCalendarIcon=(kind,choices)=>Object.prototype.hasOwnProperty.call(choices||{},kind)&&validCalendarIcon(choices[kind])?choices[kind]:defaultCalendarIcon(kind);
export const iconLabel=id=>registry.get(id)?.label||'Termin';
export function iconSvg(id){const icon=registry.get(id)||registry.get('calendar');return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${icon.path}"/></svg>`;}
export function iconInk(color){if(!/^#[\da-f]{6}$/i.test(color||''))return '#000000';const c=[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]>.179?'#000000':'#ffffff';}
export function findCalendarIcons(query='',group=''){const norm=s=>String(s).toLocaleLowerCase('de-DE').replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u').replace(/ß/g,'ss').normalize('NFD').replace(/\p{Diacritic}/gu,'');const tokens=norm(query).trim().split(/\s+/).filter(Boolean);return calendarIcons.filter(x=>(!group||x.group===group)&&tokens.every(t=>norm(x.label+' '+x.keywords+' '+x.group+' '+x.id).includes(t)));}
