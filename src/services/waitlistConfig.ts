// The public Turnstile site key is not a secret. Never expose the server secret in Vite configuration.
export function waitlistConfig(api:unknown,key:unknown,allowLocal=false){
  const raw=typeof api==='string'?api.trim():'';
  const siteKey=typeof key==='string'?key.trim():'';
  let apiBaseUrl='';
  let apiStatus:'missing'|'invalid'|'configured'=raw?'invalid':'missing';
  if(raw){
    try{
      const parsed=new URL(raw);
      const local=allowLocal && parsed.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(parsed.hostname);
      if((parsed.protocol==='https:'||local)&&!parsed.username&&!parsed.password&&!parsed.search&&!parsed.hash){
        apiBaseUrl=parsed.href.replace(/\/+$/,'');
        apiStatus='configured';
      }
    }catch{/* invalid config must fail closed */}
  }
  const keyStatus=!siteKey?'missing':/\s|^(?:your_|replace_|<)/i.test(siteKey)?'invalid':'configured';
  return {apiBaseUrl,siteKey,apiStatus,keyStatus,configured:apiStatus==='configured'&&keyStatus==='configured'};
}
