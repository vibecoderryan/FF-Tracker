function contrast174(hex){const rgb=hex.match(/.{2}/g)?.map(x=>parseInt(x,16))||[227,255,54];return rgb.reduce((sum,c,i)=>sum+[.2126,.7152,.0722][i]*(c/255<=.04045?c/255/12.92:((c/255+.055)/1.055)**2.4),0)}
function displayAccent174(hex,mode){const target=mode==='light'?0:255;let c=hex.slice(1).match(/.{2}/g).map(x=>parseInt(x,16));const bg=mode==='light'?0.88:0.04;for(let i=0;i<32;i++){const h=c.map(x=>Math.round(x).toString(16).padStart(2,'0')).join(''),l=contrast174(h);if((Math.max(l,bg)+.05)/(Math.min(l,bg)+.05)>=5)return '#'+h;c=c.map(x=>x+(target-x)*.12)}return mode==='light'?'#344000':'#e3ff36'}
export function applyTheme187(a={}){const root=document.documentElement;const design=['classic','modern','minimal','retroxp','mpfeuer'].includes(a.design)?a.design:'classic';const xp=design==='retroxp',mp=design==='mpfeuer',fixed=xp||mp;const mode=resolvedThemeMode128({...a,design});const raw=xp?'#215dc6':mp?'#ae171e':/^#[0-9a-f]{6}$/i.test(a.accent)?a.accent:'#e3ff36',accentColor=fixed?(mode==='dark'?(xp?'#8fbdff':'#ff9197'):raw):displayAccent174(raw,mode);root.dataset.motion=a.motion===false?'off':'on';root.dataset.design=design;root.dataset.mode=mode;root.style.setProperty('--accent',accentColor);root.style.setProperty('--accent-raw',raw);root.style.setProperty('--on-accent',contrast174(accentColor.slice(1))>.179?'#080b09':'#ffffff');root.classList.toggle('compact172',!fixed&&!!a.compact);document.querySelector('meta[name=theme-color]')?.setAttribute('content',xp?(mode==='dark'?'#12345f':'#0754d6'):mp?(mode==='dark'?'#74252c':'#ae171e'):mode==='light'?'#f5f6f7':design==='classic'?'#090b08':'#11151b')}

export function themeFromPreferences187(prefs=[]){const get=(id,key,fallback)=>prefs.find(x=>x?.id===id)?.[key]??fallback;return {design:get('v174-theme','design','classic'),mode:get('v174-theme','mode','dark'),desktopMode:get('v174-theme','desktopMode','light'),accent:get('v17-ui','accent','#e3ff36'),compact:get('v172-ui','compact',false),motion:get('v174-theme','motion',true)!==false}}

// Existing retro/MP preferences had a fixed light appearance. Missing desktopMode
// intentionally resolves to light; the original general mode is retained separately.
export function resolvedThemeMode128(a={}) {
 const desktop=['retroxp','mpfeuer'].includes(a.design);
 const requested=desktop?(a.desktopMode||'light'):(a.mode||'dark');
 return requested==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):requested==='light'||(desktop&&requested!=='dark')?'light':'dark';
}
