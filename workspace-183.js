let workspace=null,locked=false;
export function bindLocalWorkspace(account){if(locked||workspace)throw Error('Arbeitsbereich bereits geöffnet.');if(!account?.id||!(account.database==='einsatzlog-db'||account.database==='einsatzlog-local-account-'+account.id))throw Error('Ungültiger Arbeitsbereich.');workspace=Object.freeze({...account,mode:'account'});return workspace}
export function updateLocalWorkspace(account){if(!workspace||workspace.id!==account.id||workspace.database!==account.database)throw Error('Ungültige Kontozuordnung.');workspace=Object.freeze({...account,mode:'account'});return workspace}
export function databaseName(){if(!workspace)throw Error('Anmeldung erforderlich.');locked=true;return workspace.database}
export function currentWorkspace(){return workspace}
