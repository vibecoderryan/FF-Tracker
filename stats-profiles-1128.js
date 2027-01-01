const uniq=a=>[...new Set(Array.isArray(a)?a.filter(x=>typeof x==='string'):[])];
const focusMap={
 catering:['catering','cateringStats','mealReimbursements'],technique:['technique','procurement'],clothingEA:['clothingEA'],clothingJF:['clothingJF','jfTraining'],judging:['judging'],publicWork:['publicWork','publicPosts','publicStats','publicIdeas','publicGenerator172'],courses:['courses'],organization:['tasks','manualEvents','yearGoals']};
export function inferStatsFocus1123(profile,tabs){
 const allowed=new Set(tabs.map(x=>x[0])),tiles=uniq(profile?.tiles),nav=uniq(profile?.nav),quick=uniq(profile?.quick),favorite=uniq(profile?.favorites);
 const cat=tiles.find(k=>k.startsWith('catTime:')||k.startsWith('catCount:'));
 if(cat&&allowed.has('duties'))return {key:'category',tab:'overview',detail:'duties',categoryId:cat.slice(cat.indexOf(':')+1)};
 const tileGroup=t=>t.startsWith('meal')?'catering':t.startsWith('proc')?'technique':t.startsWith('jf')||t.endsWith('JF')?'clothingJF':t.startsWith('cl')&&t.endsWith('EA')?'clothingEA':t.startsWith('judging')?'judging':t.startsWith('public')?'publicWork':t.startsWith('course')?'courses':t.startsWith('todo')||t.startsWith('goals')?'organization':null;
 const ranked=Object.entries(focusMap).map(([key,pages])=>({key,tab:['courses','organization'].includes(key)?'overview':'fb-'+key,detail:['courses','organization'].includes(key)?null:'fb-'+key,score:tiles.filter(t=>tileGroup(t)===key).length*3+nav.filter(t=>pages.includes(t)).length*4+quick.filter(t=>pages.includes(t)).length*2+favorite.filter(t=>pages.includes(t)).length})).filter(x=>x.score>=3&&allowed.has(x.tab)).sort((a,b)=>b.score-a.score);
 if(ranked.length)return ranked[0];
 const i=tiles.includes('incidents')||nav.includes('incidents'),d=tiles.includes('duties')||tiles.includes('dutyTime')||nav.includes('duties');
 if(i&&!d&&allowed.has('incidents'))return {key:'incidents',tab:'incidents',detail:'incidents'};
 if(d&&!i&&allowed.has('duties'))return {key:'duties',tab:'duties',detail:'duties'};
 return {key:'general',tab:'overview',detail:null};
}
export function normalizeStatsProfile1123(profile,records,tabs){
 if(!profile)return null;
 const allowed=new Set(tabs.map(x=>x[0])),focus=inferStatsFocus1123(profile,tabs),saved=Array.isArray(records)?records.find(x=>x?.profileId===profile.id):null;
 const defaultFav=[focus.detail||focus.tab,...(['general','incidents','duties','category','catering'].includes(focus.key)?['insights','analysis']:['overview'])];
 const favorites=uniq(saved&&Array.isArray(saved.favorites)?saved.favorites:defaultFav).filter(k=>allowed.has(k)).slice(0,4);
 const start=saved?.start==='auto'||allowed.has(saved?.start)?saved.start:'auto';
 return {profileId:profile.id,start,initial:start==='auto'?focus.tab:start,layout:saved?.layout==='full'?'full':'compact',favorites,focus};
}
export function saveStatsProfile1123(records,profile,values,tabs,liveIds){
 if(!profile)throw Error('Kein eigenes Profil aktiv.');
 const allowed=new Set(tabs.map(x=>x[0])),ids=new Set(liveIds),start=values.start==='auto'||allowed.has(values.start)?values.start:'auto',layout=values.layout==='full'?'full':'compact';
 const fresh={profileId:profile.id,start,layout,favorites:uniq(values.favorites).filter(k=>allowed.has(k)).slice(0,4)};
 const prev=(Array.isArray(records)?records:[]).filter(x=>x&&ids.has(x.profileId)&&x.profileId!==profile.id);
 return [...prev,fresh];
}
export function createStatsSession1123(){
 let previous=null,standard='overview';
 return {enter(workspace,profileConfig,tab,entering){
  const key=workspace+'|'+(profileConfig?.profileId||'standard');
  if(previous===null&&!profileConfig)standard=tab||'overview';
  const changed=previous!==key;
  if(changed&&previous?.endsWith('|standard')&&previous.startsWith(workspace+'|'))standard=tab||'overview';
  if(changed&&previous!==null&&!previous.startsWith(workspace+'|'))standard='overview';
  previous=key;
  if(profileConfig&&(changed||entering))return profileConfig.initial;
  if(!profileConfig&&changed)return standard;
  return tab||'overview';
 }};
}
