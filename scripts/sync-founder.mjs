import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {escapeHtml, safeJson, founderEndpoint, getFounder, founderCard, founderBiography, updateGraph} from '../public/founder-profile.mjs';

export function renderFounderHtml(html,p,kind,base) {
  const e=escapeHtml;
  const replaceBlock=(s,key,markup)=>s.replace(new RegExp('<!-- '+key+':start -->[\\s\\S]*?<!-- '+key+':end -->'),()=> '<!-- '+key+':start -->'+markup+'<!-- '+key+':end -->');
  if(kind!=='home') html=html.replace(/(<meta name="paisaro-cms-api" content=")[^"]*(")/,(_,a,b)=>a+e(base)+b);
  if(!p)return html;
  if(kind!=='home') html=replaceBlock(html,'founder-card',founderCard(p,kind==='founder'));
  if(kind==='founder') {
    html=replaceBlock(html,'founder-biography',founderBiography(p));
    html=html.replace(/<title>[^<]*<\/title>/,()=>'<title>'+e(p.title)+'</title>');
    html=html.replace(/<meta (name|property)="(description|og:description|twitter:description|og:title|twitter:title|og:image|twitter:image|og:image:alt)" content="[^"]*">/g,(_,attribute,name)=>{
      const v=name.endsWith('description')?p.description:name.endsWith('title')?p.title:name.endsWith(':alt')?'Portrait of '+p.name:p.photo;
      return v?'<meta '+attribute+'="'+name+'" content="'+e(v)+'">':'';
    });
  }
  return html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/,(_,json)=>'<script type="application/ld+json">'+safeJson(updateGraph(JSON.parse(json),p,kind==='founder'))+'</script>');
}
export async function syncFounder({base,dist='dist',fetcher=fetch}={}) {
  const url=founderEndpoint(base);
  if(!url) {
    console.warn('Founder sync: no valid production VITE_CMS_API_URL; using checked-in snapshot.');
    return;
  }
  let profile;
  try {profile=await getFounder(url,{fetcher});}
  catch {console.warn('Founder sync: CMS temporarily unreachable; using checked-in snapshot. Live synchronization remains enabled.');}
  if(profile===null) throw new Error('Founder sync: the founder is not published; refusing to deploy stale founder content.');
  for(const [file,kind] of [['index.html','home'],['about/index.html','about'],['founder/index.html','founder']]) {
    const path=resolve(dist,file);
    await writeFile(path,renderFounderHtml(await readFile(path,'utf8'),profile,kind,base),'utf8');
  }
  console.log('Founder sync: '+(profile?'published profile and SEO snapshot updated':'fallback snapshot retained'));
}
if(process.argv[1] && import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
  const {loadEnv}=await import('vite');
  const env=loadEnv('production',process.cwd(),'VITE_');
  await syncFounder({base:env.VITE_CMS_API_URL});
}
