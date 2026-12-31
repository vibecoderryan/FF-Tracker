export function createStatsProfileUI1123({esc,statsPanel117}){
 const options=(tabs,value,empty='')=>(empty?'<option value="" '+(!value?'selected':'')+'>'+esc(empty)+'</option>':'')+tabs.map(([k,l])=>'<option value="'+esc(k)+'" '+(k===value?'selected':'')+'>'+esc(l)+'</option>').join('');
 const button=([k,l],tab)=>'<button type="button" class="btn small '+(tab===k?'':'alt')+'" data-action="statsTab181" data-id="'+esc(k)+'" aria-pressed="'+(tab===k)+'">'+esc(l)+'</button>';
 function nav(config,tabs,tab){
  const fav=config.favorites.map(k=>tabs.find(x=>x[0]===k)).filter(Boolean);
  return (fav.length?'<div class="micro">Meine Statistikfavoriten</div><div class="stats-core117 profile-stat-favs1123">'+fav.map(x=>button(x,tab)).join('')+'</div>':'')+'<label class="stats-field117"><span class="micro">Alle Statistikbereiche</span><select id="statsTabSelect117">'+options(tabs,tab)+'</select></label>';
 }
 function settings(profile,config,tabs,focusLabel){
  return '<section class="panel profile-stat-settings1123"><h2>Statistik für '+esc(profile.name)+'</h2><p class="note">Nur dieses Profil wird angepasst. Alle Auswertungen und Daten bleiben erhalten.</p><form id="statsProfile1123"><label>Beim Öffnen der Statistiken<select name="start">'+options([['auto','Automatisch – '+focusLabel],...tabs],config.start)+'</select></label><label>Darstellung der Übersicht<select name="layout">'+options([['compact','Kompakt · Schwerpunkt'],['full','Vollständige Übersicht']],config.layout)+'</select></label><h3>Schnellzugriff (bis zu 4 Favoriten)</h3><div class="profile-stat-settings-grid1123">'+Array.from({length:4},(_,i)=>'<label>Favorit '+(i+1)+'<select name="favorite">'+options(tabs,config.favorites[i]||'','Kein Favorit')+'</select></label>').join('')+'</div><button class="btn" type="submit">Statistikprofil speichern</button></form></section>';
 }
 function overview({config,tabs,profileName,focusLabel,metrics,navigation,classic}){
  const cards=metrics.map(([label,value])=>'<div class="panel"><div class="micro">'+esc(label)+'</div><div class="metric">'+esc(String(value))+'</div></div>').join('');
  return statsPanel117(focusLabel,'<div class="grid stats-grid">'+cards+'</div>'+navigation,'Schwerpunkt im Arbeitsbereich '+profileName)+'<details class="setting-card174 profile-stat-classic1123" data-keep174="full-stat-overview1123"><summary>Vollständige allgemeine Übersicht ansehen</summary>'+classic+'</details>';
 }
 return {nav,settings,overview};
}
