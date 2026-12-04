export const SESSION_KEY='einsatzlog-session-181', LAST_KEY='einsatzlog-last-account-181';
export function readSession(storage=localStorage){try{return JSON.parse(storage.getItem(SESSION_KEY)||'null')}catch{return null}}
export function expired(s,now=Date.now()){return !s||!Number.isFinite(s.last)||!Number.isFinite(s.timeout)||s.last>now||(!s.timeout?false:now-s.last>=s.timeout*60000)}
