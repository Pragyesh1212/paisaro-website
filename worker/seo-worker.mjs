import { cachedCms, cacheableRoute } from './public-cms-cache.mjs';
// Public SEO route handler. Never requests authenticated or draft CMS endpoints.
const SITE = 'https://paisaro.co.in';
const API = 'https://paisaro-cms-backend.onrender.com/api/v1/public/';
const ORG = {'@type':'Organization', '@id':SITE+'/#publisher', name:'Paisaro', url:SITE+'/'};
const slugOk = s => typeof s === 'string' && s.length <= 250 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const jsonSafe = v => JSON.stringify(v).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const text = v => typeof v === 'string' ? v.trim() : '';
const validName = v => typeof v === 'string' && !!v.trim();
const isRecord = v => v && typeof v === 'object' && !Array.isArray(v);
const visible = v => isRecord(v) && v.isIndexable !== false;
function secureUrl(value) {
  try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password ? u.href : ''; } catch { return ''; }
}
function plain(value) {
  if (typeof value !== 'string') return '';
  const prefix = 'PAISARO_RICH_TEXT_V1\n';
  if (!value.startsWith(prefix)) return value;
  try {
    const blocks = JSON.parse(value.slice(prefix.length));
    return Array.isArray(blocks) ? blocks.filter(b=>isRecord(b)&&b.kind!=='image'&&typeof b.text==='string').map(b=>b.text).join('\n\n') : '';
  } catch { return ''; }
}
function paragraphs(value) {
  return plain(value).split(/\n+/).filter(p=>p.trim()).map(p=>'<p class="mb-4 whitespace-pre-wrap">'+esc(p)+'</p>').join('');
}
// Render published rich-text blocks as semantic HTML, not flattened text.
function inlineArticle(value) {
  const input=text(value);
  const pattern=/\*\*\*([^*\n]+)\*\*\*|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;
  let out='',from=0;
  for(const m of input.matchAll(pattern)){
    out+=esc(input.slice(from,m.index));
    if(m[1]!==undefined)out+='<strong><em>'+esc(m[1])+'</em></strong>';
    else if(m[2]!==undefined)out+='<strong>'+esc(m[2])+'</strong>';
    else if(m[3]!==undefined)out+='<em>'+esc(m[3])+'</em>';
    else { const url=secureUrl(m[5]); out+=url?'<a class="underline" href="'+esc(url)+'">'+esc(m[4])+'</a>':esc(m[0]); }
    from=m.index+m[0].length;
  }
  return out+esc(input.slice(from));
}
function articleMarkup(value) {
  const prefix='PAISARO_RICH_TEXT_V1\n';
  if(typeof value!=='string'||!value.startsWith(prefix))return paragraphs(value);
  try{
    const blocks=JSON.parse(value.slice(prefix.length));
    if(!Array.isArray(blocks)||blocks.length>300)return paragraphs(value);
    return blocks.filter(b=>isRecord(b)&&typeof b.text==='string').map(b=>{
      const html=inlineArticle(b.text);
      if(b.kind==='heading')return '<h2 class="text-2xl font-bold mt-6 mb-3">'+html+'</h2>';
      if(b.kind==='subheading')return '<h3 class="text-xl font-bold mt-4 mb-2">'+html+'</h3>';
      if(b.kind==='bullets'||b.kind==='numbered'){
        const tag=b.kind==='bullets'?'ul':'ol';
        return '<'+tag+' class="mb-4 '+(tag==='ul'?'list-disc':'list-decimal')+' pl-6">'+b.text.split(/\n+/).filter(line=>line.trim()).map(line=>'<li>'+inlineArticle(line)+'</li>').join('')+'</'+tag+'>';
      }
      if(b.kind==='quote')return '<blockquote class="border-l-4 pl-4 mb-4">'+html+'</blockquote>';
      if(b.kind==='image'){
        const src=secureUrl(b.url);
        return src?'<figure class="mb-4"><img class="w-full rounded-xl" loading="lazy" src="'+esc(src)+'" alt="'+esc(text(b.alt))+'">'+(html?'<figcaption>'+html+'</figcaption>':'')+'</figure>':'';
      }
      return '<p class="mb-4 whitespace-pre-wrap">'+html+'</p>';
    }).join('');
  }catch{return paragraphs(value);}
}
function pageLabel(kind, record) { return kind==='team' ? text(record.fullName) : text(record.title); }
function validRecord(kind, value, slug) {
  return isRecord(value) && slugOk(value.slug) && (slug===undefined || value.slug===slug) && validName(pageLabel(kind,value));
}
function routeFor(pathname) {
  const p = pathname.replace(/\/+$/,'');
  if (p==='/admin'||p.startsWith('/admin/')) return {admin:true};
  if (p==='/sitemap.xml') return {sitemap:true};
  const m=/^\/(team|blog|pages)(?:\/([^/]+))?$/.exec(p);
  if (!m) return /^\/(team|blog|pages)(\/|$)/.test(p) ? {invalid:true} : null;
  const kind=m[1]==='pages'?'page':m[1], slug=m[2];
  if (slug && !slugOk(slug) || kind==='page'&&!slug) return {invalid:true};
  return {kind,slug,path:p,api:(kind==='blog'?'blogs':kind==='page'?'pages':'team')+(slug?'/'+slug:'')};
}
async function fetchCms(route, fetcher, timeout=55000) {
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),timeout);
  try {
    const res=await fetcher(API+route,{method:'GET',headers:{Accept:'application/json'},signal:controller.signal,redirect:'manual'});
    if (res.status===404||res.status===410) return {status:404};
    if (!res.ok) { console.warn('CMS upstream HTTP',route,res.status,res.headers.get('content-type')); return {status:503,temporary:res.status===429||res.status>=500}; }
    const data=await res.json();
    return {status:200,data};
  } catch (error) { console.error('CMS fetch failed',route,error instanceof Error?error.name:'Unknown error',error instanceof Error&&!(error instanceof SyntaxError)?error.message.slice(0,200):''); return {status:503,temporary:true}; }
  finally {clearTimeout(timer);}
}
function meta(route, data, indexable) {
  const directory=!route.slug;
  const name=directory?(route.kind==='team'?'Meet the Paisaro team':'The Paisaro blog'):pageLabel(route.kind,data);
  const custom=directory?'':text(data.seoTitle);
  const title=(custom||name)+( /\|\s*Paisaro$/i.test(custom||name)?'':' | Paisaro');
  const description=directory?(route.kind==='team'?'Meet the people building Paisaro.':'Practical money management, product updates and stories from Paisaro.'):
    text(data.seoDescription)||text(route.kind==='team'?data.shortBio:route.kind==='blog'?data.excerpt:data.description)||name;
  const url=SITE+route.path;
  const image=directory?SITE+'/og-image.jpg':secureUrl(route.kind==='team'?data.photo?.publicUrl??data.photoUrl:data.coverImage?.publicUrl??data.coverImageUrl)||SITE+'/og-image.jpg';
  const type=directory?'website':route.kind==='team'?'profile':route.kind==='blog'?'article':'website';
  let graph;
  if(indexable){
    if(!directory&&route.kind==='team'){
      const person={'@type':'Person','@id':url+'#person',name,url,description,worksFor:{'@id':ORG['@id']}};
      const role=text(typeof data.designation==='string'?data.designation:data.designation?.title);
      if(role)person.jobTitle=role;
      if(image!==SITE+'/og-image.jpg')person.image=image;
      const socials=[data.linkedInUrl,data.websiteUrl,...Object.values(isRecord(data.socialLinks)?data.socialLinks:{})].map(secureUrl).filter(Boolean);
      if(socials.length)person.sameAs=[...new Set(socials)];
      graph={'@context':'https://schema.org','@graph':[ORG,person,{'@type':'ProfilePage','@id':url+'#page',url,name:title,mainEntity:{'@id':person['@id']}}]};
    }else if(!directory&&route.kind==='blog'){
      const article={'@type':'BlogPosting','@id':url+'#article',url,headline:name,description,mainEntityOfPage:url,publisher:{'@id':ORG['@id']}};
      if(text(data.authorName))article.author={'@type':'Person',name:data.authorName};
      if(Number.isFinite(Date.parse(data.publishedAt)))article.datePublished=data.publishedAt;
      if(image!==SITE+'/og-image.jpg')article.image=image;
      graph={'@context':'https://schema.org','@graph':[ORG,article]};
    }else graph={'@context':'https://schema.org','@graph':[ORG,{'@type':directory?'CollectionPage':'WebPage',url,name:title,description}]};
  }
  return {name,title,description,url,image,type,graph,indexable};
}
function body(route,data,m) {
  const back=route.slug&&route.kind!=='page'?'/'+route.kind:'/';
  let content='';
  if(!route.slug){
    content='<ul class="space-y-4">'+data.filter(x=>validRecord(route.kind,x)).map(x=>'<li><a class="underline font-semibold" href="/'+route.kind+'/'+x.slug+'">'+esc(pageLabel(route.kind,x))+'</a>'+paragraphs(route.kind==='team'?x.shortBio:x.excerpt)+'</li>').join('')+'</ul>';
  }else if(route.kind==='team'){
    const role=text(typeof data.designation==='string'?data.designation:data.designation?.title);
    content=(m.image!==SITE+'/og-image.jpg'?'<img class="w-40 rounded-xl" src="'+esc(m.image)+'" alt="'+esc(m.name)+'" width="160">':'')+paragraphs(role)+paragraphs(data.shortBio)+paragraphs(data.biography);
  }else if(route.kind==='blog'){
    content=paragraphs(text(data.authorName)?'By '+data.authorName:'')+paragraphs(data.excerpt)+(m.image!==SITE+'/og-image.jpg'?'<img class="w-full rounded-xl" src="'+esc(m.image)+'" alt="">':'')+articleMarkup(data.content);
  }else{
    content=paragraphs(data.description)+(Array.isArray(data.sections)?data.sections.filter(s=>isRecord(s)&&s.isVisible!==false&&s.sectionType!=='paisaro-layout'&&isRecord(s.content)).map(s=>'<section><h2 class="text-2xl font-bold">'+esc(text(s.content.heading)||text(s.title))+'</h2>'+paragraphs(s.content.description??s.content.body??s.content.text??s.content.content)+'</section>').join(''):'');
  }
  return '<main class="mx-auto max-w-4xl px-5 py-12 text-[#103E30]"><a class="underline" href="'+back+'">Back</a><h1 class="text-4xl font-bold my-6">'+esc(m.name)+'</h1>'+content+'</main>';
}
// The checked-in Vite shell has exactly one root and a standard head. Use only
// controlled metadata replacements; escape all CMS strings and JSON.
export function renderShell(html,m,markup,bootstrap) {
  if(!/<\/head\s*>/i.test(html)||!/<div\s+id=["']root["']\s*>\s*<\/div>/i.test(html))throw Error('Unexpected HTML shell');
  html=html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi,'')
    .replace(/<meta\b[^>]*\b(?:name|property)\s*=\s*["'](?:description|robots|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi,'')
    .replace(/<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi,'')
    .replace(/<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi,'')
    .replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript>/gi,'');
  const tag=(name,value,attr='name')=>'<meta '+attr+'="'+name+'" content="'+esc(value)+'">';
  const head='<title>'+esc(m.title)+'</title>'+tag('description',m.description)+tag('robots',m.indexable?'index,follow,max-image-preview:large':'noindex,follow')+
    '<link rel="canonical" href="'+esc(m.url)+'">'+tag('og:type',m.type,'property')+tag('og:site_name','Paisaro','property')+
    tag('og:title',m.title,'property')+tag('og:description',m.description,'property')+tag('og:url',m.url,'property')+tag('og:image',m.image,'property')+
    tag('twitter:card','summary_large_image')+tag('twitter:title',m.title)+tag('twitter:description',m.description)+tag('twitter:image',m.image)+
    (m.graph?'<script type="application/ld+json">'+jsonSafe(m.graph)+'</script>':'')+
    (bootstrap?'<script id="paisaro-public-bootstrap" type="application/json">'+jsonSafe(bootstrap)+'</script>':'');
  return html.replace(/<\/head\s*>/i,()=>head+'</head>').replace(/<div\s+id=["']root["']\s*>\s*<\/div>/i,()=>'<div id="root">'+markup+'</div>');
}
function htmlResponse(body,status,headers,headOnly=false){
  return new Response(headOnly?null:body,{status,headers});
}
function unavailable(headOnly=false){
  // Do not send noindex for a transient upstream failure.
  return htmlResponse('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Paisaro temporarily unavailable</title></head><body><h1>Content temporarily unavailable</h1><p>Please try again shortly.</p></body></html>',503,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','Retry-After':'60'},headOnly);
}
function missing(headOnly=false){
  return htmlResponse('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><title>Page not found | Paisaro</title></head><body><h1>Content not found</h1><a href="/">Back to home</a></body></html>',404,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex,follow'},headOnly);
}
export async function handleRequest(request,env,fetcher=(input,init)=>globalThis.fetch(input,init),edgeCache=null) {
  const url=new URL(request.url), route=routeFor(url.pathname);
  const cache=url.origin===SITE?edgeCache:null;
  const load=api=>cachedCms(api,(path,timeout)=>fetchCms(path,fetcher,timeout),cache);
  // Same-origin read-only transport for React navigation and retries.
  if(url.pathname.startsWith('/__paisaro/public/')){
    const api=url.pathname.slice('/__paisaro/public/'.length);
    const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Robots-Tag':'noindex,follow','X-Content-Type-Options':'nosniff'};
    const reply=(status,data,extra={})=>new Response(request.method==='HEAD'?null:JSON.stringify(data),{status,headers:{...headers,...extra}});
    if(!['GET','HEAD'].includes(request.method))return reply(405,{message:'Method not allowed'},{Allow:'GET, HEAD'});
    if(url.origin!==SITE||url.search||!cacheableRoute(api))return reply(404,{message:'Not found'});
    const result=await load(api);
    const diagnostic={'X-Paisaro-CMS-Cache':result.cacheState||'MISS'};
    if(result.status===200)return reply(200,result.data,diagnostic);
    return reply(result.status,{message:result.status===404?'Not found':'Temporarily unavailable'},
      {...diagnostic,...(result.status===503?{'Retry-After':'60'}:{})});
  }
  if(!route)return env.ASSETS.fetch(request);
  if(!['GET','HEAD'].includes(request.method))return new Response('Method not allowed',{status:405,headers:{Allow:'GET, HEAD'}});
  const headOnly=request.method==='HEAD';
  if(route.invalid)return missing(headOnly);
  const fromRoot=()=>env.ASSETS.fetch(new Request(new URL('/',url),{method:'GET'}));
  if(route.admin){
    const asset=await fromRoot();
    const headers=new Headers(asset.headers);
    headers.set('X-Robots-Tag','noindex,nofollow');headers.set('Cache-Control','no-store');
    return htmlResponse(asset.body,asset.status,headers,headOnly);
  }
  if(route.sitemap){
    const [team,blog]=await Promise.all([load('team'),load('blogs')]);
    if(team.status!==200||blog.status!==200||!Array.isArray(team.data)||!Array.isArray(blog.data))return unavailable(headOnly);
    const paths=new Set(['/','/privacy','/terms','/about/','/founder/','/team','/blog']);
    for(const [kind,list] of [['team',team.data],['blog',blog.data]])for(const row of list){
      if(visible(row)&&validRecord(kind,row))paths.add('/'+kind+'/'+row.slug);
    }
    const xml='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+[...paths].map(p=>'<url><loc>'+esc(SITE+p)+'</loc></url>').join('\n')+'\n</urlset>';
    return new Response(headOnly?null:xml,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'no-store','X-Paisaro-CMS-Cache':[team.cacheState,blog.cacheState].includes('STALE')?'STALE':[team.cacheState,blog.cacheState].every(x=>x==='HIT')?'HIT':'LIVE'}});
  }
  const result=await load(route.api);
  if(result.status===404)return missing(headOnly);
  if(result.status!==200)return unavailable(headOnly);
  const data=result.data;
  if(route.slug?!validRecord(route.kind,data,route.slug):!Array.isArray(data))return unavailable(headOnly);
  const indexable=url.origin===SITE&&(route.slug?visible(data)&&!(route.kind==='page'&&['home','website-global'].includes(route.slug)):data.some(row=>visible(row)&&validRecord(route.kind,row)));
  const m=meta(route,data,indexable);
  try{
    const asset=await fromRoot();
    if(!asset.ok)return unavailable(headOnly);
    const html=renderShell(await asset.text(),m,body(route,data,m),{route:route.api,data});
    const headers=new Headers(asset.headers);
    for(const name of ['content-length','content-encoding','etag','last-modified','vary','x-robots-tag'])headers.delete(name);
    headers.set('Content-Type','text/html; charset=utf-8');headers.set('Cache-Control','no-store');
    if(result.cacheState)headers.set('X-Paisaro-CMS-Cache',result.cacheState);
    if(!indexable)headers.set('X-Robots-Tag','noindex,follow');
    return htmlResponse(html,200,headers,headOnly);
  }catch{return unavailable(headOnly);}
}
export default {fetch(request,env){return handleRequest(request,env,(input,init)=>globalThis.fetch(input,init),globalThis.caches?.default??null);}};
