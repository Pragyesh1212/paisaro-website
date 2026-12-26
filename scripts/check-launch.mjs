// Read-only checks. No registration submissions and no secret values printed.
import {loadEnv} from 'vite';
import {waitlistConfig} from '../src/services/waitlistConfig.ts';
const args=process.argv.slice(2);
const mode=args.includes('production')?'production':'development';
const probe=args.includes('--probe');
const env=loadEnv(mode,process.cwd(),'VITE_');
const config=waitlistConfig(env.VITE_API_BASE_URL,env.VITE_TURNSTILE_SITE_KEY,mode==='development');
const cms=waitlistConfig(env.VITE_CMS_API_URL||(mode==='development'?'http://127.0.0.1:3100/api/v1':''),'placeholder',mode==='development');
console.log('Paisaro launch check ('+mode+')');
console.log('VITE_API_BASE_URL: '+config.apiStatus.toUpperCase());
console.log('VITE_TURNSTILE_SITE_KEY: '+config.keyStatus.toUpperCase());
console.log('VITE_CMS_API_URL: '+cms.apiStatus.toUpperCase());
let failed=!config.configured||!cms.apiBaseUrl;
const siteOrigin=mode==='production'?'https://paisaro.co.in':'http://localhost:3000';
if(probe){
  const corsOkay=(res,url)=>new URL(url).origin===siteOrigin||['*',siteOrigin].includes(res.headers.get('access-control-allow-origin'));
  if(config.configured){
    const url=config.apiBaseUrl+'/waitlist';
    try{
      const response=await fetch(url,{method:'OPTIONS',headers:{Origin:siteOrigin,'Access-Control-Request-Method':'POST','Access-Control-Request-Headers':'content-type'},signal:AbortSignal.timeout(10000),redirect:'error'});
      const sameOrigin=new URL(url).origin===siteOrigin;
      const methods=response.headers.get('access-control-allow-methods')||'';
      const headers=response.headers.get('access-control-allow-headers')||'';
      const ok=response.ok&&corsOkay(response,url)&&(sameOrigin||(/(?:^|[,\s])(?:POST|\*)(?:$|[,\s])/i.test(methods)&&/(?:^|[,\s])(?:content-type|\*)(?:$|[,\s])/i.test(headers)));
      console.log('Waitlist CORS preflight: '+(ok?'PASS':'CHECK REQUIRED')+' (HTTP '+response.status+')');if(!ok)failed=true;
    }catch{console.log('Waitlist preflight: UNREACHABLE');failed=true;}
  }
  if(cms.apiBaseUrl){
    const url=cms.apiBaseUrl+'/public/blogs';
    try{
      const response=await fetch(url,{headers:{Origin:siteOrigin,Accept:'application/json'},signal:AbortSignal.timeout(10000),redirect:'error'});
      const data=response.ok?await response.json():null;
      const ok=response.ok&&Array.isArray(data)&&corsOkay(response,url);
      console.log('Public blog API: '+(ok?'PASS ('+data.length+' published articles)':'CHECK REQUIRED (HTTP '+response.status+')'));
      if(!ok)failed=true;else if(data.length===0)console.log('Content reminder: publish the reviewed article drafts before launch.');
    }catch{console.log('Public blog API: UNREACHABLE');failed=true;}
  }
}
if(failed){
  console.log('Resolve missing or invalid settings in your Vite environment. Use the existing waitlist API base URL and the public Turnstile site key. Never paste the Turnstile secret into a VITE_ variable.');
  process.exitCode=1;
}else console.log('Configuration checks passed. A real browser registration with Turnstile verification is still required; no registration was submitted.');
if(!probe)console.log('Add --probe to check API reachability and CORS without submitting personal data.');
