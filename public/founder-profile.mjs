// Shared by the static pages and build-time SEO snapshot. Public data only.
export const founderSlug = 'pragyesh-kumar-behera';
export const personId = 'https://paisaro.co.in/founder/#person';
const fallbackName = 'Pragyesh Kumar Behera';
const short = (x, n = 500) => typeof x === 'string' ? x.trim().slice(0, n) : '';
export const escapeHtml = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const safeJson = x => JSON.stringify(x, null, 2).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
function https(value, hosts) {
  if (typeof value !== 'string' || value.length > 2048) return '';
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && (!hosts || (!u.port && u.pathname !== '/' && hosts.includes(u.hostname))) ? u.href : '';
  } catch { return ''; }
}
const socialHosts = {
  LinkedIn: ['linkedin.com','www.linkedin.com','in.linkedin.com'],
  Instagram: ['instagram.com','www.instagram.com'],
  GitHub: ['github.com','www.github.com'],
  X: ['x.com','www.x.com','twitter.com','www.twitter.com'],
  Facebook: ['facebook.com','www.facebook.com','m.facebook.com'],
};
function paragraphs(raw) {
  if (typeof raw !== 'string') return [];
  const prefix = 'PAISARO_RICH_TEXT_V1\n';
  let blocks = [{kind:'paragraph',text:raw}];
  if (raw.startsWith(prefix)) {
    try { blocks = JSON.parse(raw.slice(prefix.length)); } catch { return []; }
  }
  if (!Array.isArray(blocks)) return [];
  return blocks.slice(0,300).flatMap(b => {
    if (!b || typeof b.text !== 'string' || !['paragraph','heading','subheading','bullets','numbered','quote'].includes(b.kind)) return [];
    return b.text.slice(0,20000).split(/\n\s*\n/).map(t => t.trim()).filter(Boolean);
  });
}
export function normalizeFounder(raw) {
  if (!raw || raw.slug !== founderSlug || raw.founderStatus !== 'FOUNDER' || !short(raw.fullName,150)) throw new Error('Published founder record is missing or invalid');
  const name = short(raw.fullName,150);
  const role = short(raw.designation,150) || 'Founder';
  const bio = short(raw.shortBio,500);
  const links = Object.entries(socialHosts).flatMap(([label,hosts]) => {
    const url = https(label === 'LinkedIn' ? raw.linkedInUrl : raw.socialLinks?.[label.toLowerCase()],hosts);
    return url ? [{label,url}] : [];
  });
  const website = https(raw.websiteUrl);
  if (website && website !== 'https://paisaro.co.in/founder/' && website !== 'https://paisaro.co.in/founder' && !links.some(l => l.url === website)) links.push({label:'Website',url:website});
  return {name,role,bio,paragraphs:paragraphs(raw.biography),photo:https(raw.photoUrl),links,
    title:short(raw.seoTitle,150) || name+' | '+role+' of Paisaro',
    description:short(raw.seoDescription,160) || bio || name+', '+role+' of Paisaro'};
}
export function founderCard(p, isFounderPage) {
  const e = escapeHtml, heading = isFounderPage ? 'h1' : 'h2';
  return '<section class="founder-card" data-founder-card><figure>'+
    (p.photo ? '<img src="'+e(p.photo)+'" alt="Portrait of '+e(p.name)+'" width="900" height="1035" decoding="async">' :
      '<div class="founder-initials" aria-hidden="true">'+e(p.name.split(/\s+/).slice(0,2).map(x=>x[0]).join(''))+'</div>')+
    '</figure><div><p class="eyebrow">'+(isFounderPage?'Meet the founder':'The person behind Paisaro')+'</p><'+heading+'>'+
    e(p.name)+'</'+heading+'><p class="role">'+e(p.role)+', Paisaro</p>'+
    (p.bio ? '<p>'+e(p.bio)+'</p>' : '')+
    (!isFounderPage ? '<a class="cta" href="/founder/">Meet the founder →</a>' : '')+'</div></section>';
}
export function founderBiography(p) {
  const e=escapeHtml;
  return '<section data-founder-biography><h2>About '+e(p.name)+'</h2>'+
    p.paragraphs.map(v=>'<p style="white-space:pre-line">'+e(v)+'</p>').join('')+
    (p.links.length?'<p class="founder-socials">'+p.links.map(({label,url})=>'<a href="'+e(url)+'" rel="noopener noreferrer">'+e(label)+'</a>').join(' · ')+'</p>':'')+'</section>';
}
export function updateGraph(graph,p,isFounderPage) {
  const person = graph?.['@graph']?.find(x=>x['@id']===personId);
  if (!person) return graph;
  Object.assign(person,{name:p.name,jobTitle:p.role,description:p.description,sameAs:p.links.filter(l=>l.label!=='Website').map(l=>l.url)});
  if (p.photo) person.image=p.photo; else delete person.image;
  const page=graph['@graph'].find(x=>x['@type']==='ProfilePage');
  if (page && isFounderPage) page.name=p.title;
  return graph;
}
export function founderEndpoint(base, allowLocal=false) {
  try {
    const u=new URL(base);
    if (u.username||u.password||u.search||u.hash) return '';
    if (u.protocol!=='https:' && !(allowLocal&&u.protocol==='http:'&&['localhost','127.0.0.1'].includes(u.hostname))) return '';
    return u.href.replace(/\/+$/,'')+'/public/team/'+founderSlug;
  } catch { return ''; }
}
// Retry transient failures only; an unpublished profile is never treated as an outage.
export async function getFounder(url,{fetcher=fetch,timeout=65000,delay=ms=>new Promise(r=>setTimeout(r,ms))}={}) {
  if (!url) throw new Error('CMS not configured');
  for (let attempt=0;attempt<2;attempt++) {
    let response;
    try {
      response=await fetcher(url,{credentials:'omit',cache:'no-store',headers:{Accept:'application/json'},signal:AbortSignal.timeout(timeout)});
    } catch (error) { if (attempt===0) {await delay(1200);continue;} throw error; }
    if (response.status===404 || response.status===410) return null;
    if (!response.ok) {
      if (attempt===0 && [429,500,502,503,504].includes(response.status)) {await delay(1200);continue;}
      throw new Error('CMS response '+response.status);
    }
    return normalizeFounder(await response.json());
  }
}
export function updateDocument(doc,p) {
  const founderPage=!!doc.querySelector('[data-founder-biography]');
  const card=doc.querySelector('[data-founder-card]');
  if (!card) return;
  // HTML is constructed exclusively by escaped, URL-validated render helpers above.
  card.outerHTML=founderCard(p,founderPage);
  const biography=doc.querySelector('[data-founder-biography]');
  if (biography) biography.outerHTML=founderBiography(p);
  const ld=doc.querySelector('script[type="application/ld+json"]');
  if (ld) { try { ld.textContent=safeJson(updateGraph(JSON.parse(ld.textContent),p,founderPage)); } catch {} }
  if (founderPage) {
    doc.title=p.title;
    for (const name of ['description','og:description','twitter:description','og:title','twitter:title','og:image','twitter:image','og:image:alt']) {
      const el=doc.querySelector('meta[name="'+name+'"],meta[property="'+name+'"]');
      const content=name.endsWith('description')?p.description:name.endsWith('title')?p.title:name.endsWith(':alt')?'Portrait of '+p.name:p.photo;
      if(el) {if(content)el.setAttribute('content',content);else el.remove();}
    }
  }
}
if (typeof document !== 'undefined') {
  const card=document.querySelector('[data-founder-card]');
  const base=document.querySelector('meta[name="paisaro-cms-api"]')?.content;
  const endpoint=founderEndpoint(base);
  if (card && endpoint) {
    getFounder(endpoint).then(p=>{
      if (p) updateDocument(document,p);
      else {
        // An explicit unpublish removes the previously rendered portrait and bio.
        card.outerHTML='<section><h2>Founder profile unavailable</h2><p>Explore the <a href="/team">Paisaro team</a>.</p></section>';
        document.querySelector('[data-founder-biography]')?.remove();
        const ld=document.querySelector('script[type="application/ld+json"]');
        if(ld) ld.remove();
        if(location.pathname.replace(/\/$/,'')==='/founder') {
          document.title='Founder profile unavailable | Paisaro';
          const robots=document.querySelector('meta[name="robots"]');
          if(robots) robots.content='noindex,follow';
          for(const attr of ['og:image','twitter:image','og:image:alt']) document.querySelector('meta[name="'+attr+'"],meta[property="'+attr+'"]')?.remove();
        }
      }
    }).catch(()=>{/* Preserve last build's public snapshot during temporary outages. */});
  }
}
