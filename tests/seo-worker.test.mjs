import test from 'node:test';
import assert from 'node:assert/strict';
import {handleRequest} from '../worker/seo-worker.mjs';
const base='https://paisaro.co.in';
const shell='<!doctype html><html><head><title>Old home</title><meta name="robots" content="noindex"><meta name="description" content="old"><link rel="canonical" href="https://paisaro.co.in/"><meta property="og:title" content="old"><script type="application/ld+json">{"old":1}</script></head><body><div id="root"></div><noscript>Old home</noscript><script type="module" src="/assets/index.js"></script></body></html>';
const env={ASSETS:{fetch:async req=>new Response(shell,{headers:{'Content-Type':'text/html','ETag':'old'}})}};
const person={slug:'gautam-sahu',fullName:'Gautam Sahu',designation:{title:'Co-Founder & CFO'},seoTitle:'Gautam Sahu',shortBio:'Finance strategy',biography:'PAISARO_RICH_TEXT_V1\n'+JSON.stringify([{kind:'paragraph',text:'Biography <script>alert(1)</script>'}])};
const article={slug:'where-did-your-money-go',title:'Where did your money go?',authorName:'Krishna Kumar',excerpt:'Small expenses',content:'Article content',publishedAt:'2026-12-27T08:12:07Z'};
const routes={'team/gautam-sahu':person,team:[person,{slug:'hidden-profile',fullName:'Hidden',isIndexable:false}],blogs:[article],'blogs/where-did-your-money-go':article,'pages/website-global':{slug:'website-global',title:'Website content',isIndexable:false}};
const upstream=async url=>{const route=String(url).split('/public/')[1];return routes[route]?Response.json(routes[route]):new Response(null,{status:404});};
const call=(path,fetcher=upstream,origin=base)=>handleRequest(new Request(origin+path),env,fetcher);
test('Published team page has indexable metadata, visible biography and ProfilePage graph',async()=>{
 const r=await call('/team/gautam-sahu');const html=await r.text();
 assert.equal(r.status,200);assert.equal(r.headers.get('x-robots-tag'),null);assert.equal(r.headers.get('etag'),null);
 assert.match(html,/<meta name="robots" content="index,follow/);
 assert.match(html,/<link rel="canonical" href="https:\/\/paisaro\.co\.in\/team\/gautam-sahu">/);
 assert.match(html,/"@type":"ProfilePage"/);assert.match(html,/"@type":"Person"/);
 assert.match(html,/Gautam Sahu/);assert.match(html,/Biography &lt;script&gt;alert\(1\)&lt;\/script&gt;/);assert.doesNotMatch(html,/<script>alert\(1\)<\/script>/);
 assert.doesNotMatch(html,/Old home/);assert.match(html,/src="\/assets\/index.js"/);
 const payload=JSON.parse(html.match(/id="paisaro-public-bootstrap" type="application\/json">([^<]+)<\/script>/)[1]);assert.deepEqual(payload,{route:'team/gautam-sahu',data:person});
});
test('Published blog has searchable content and BlogPosting metadata',async()=>{
 const r=await call('/blog/where-did-your-money-go');const html=await r.text();assert.equal(r.status,200);
 assert.match(html,/"@type":"BlogPosting"/);assert.match(html,/Article content/);assert.match(html,/Krishna Kumar/);
});
test('Team and blog directories link published profiles and articles',async()=>{
 assert.match(await (await call('/team')).text(),/href="\/team\/gautam-sahu"/);
 assert.match(await (await call('/blog')).text(),/href="\/blog\/where-did-your-money-go"/);
});
test('Dynamic sitemap includes public team and blog entries, excludes noindex records',async()=>{
 const r=await call('/sitemap.xml');const xml=await r.text();assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/xml/);
 for(const path of ['/founder/','/team/gautam-sahu','/blog/where-did-your-money-go'])assert.ok(xml.includes(base+path));
 assert.doesNotMatch(xml,/hidden-profile|\/admin/);
});
test('Not found is 404, not indexable, and upstream failures are temporary 503 without noindex',async()=>{
 const missing=await call('/team/not-published');assert.equal(missing.status,404);assert.match(missing.headers.get('x-robots-tag'),/noindex/);
 const bad=async()=>new Response(null,{status:502});
 for(const path of ['/team/gautam-sahu','/sitemap.xml']){
  const r=await call(path,bad);assert.equal(r.status,503);assert.equal(r.headers.get('x-robots-tag'),null);assert.equal(r.headers.get('retry-after'),'60');
 }
});
test('Admin, hidden pages, preview hosts, and malformed routes never become indexable',async()=>{
 for(const path of ['/admin','/admin/callback','/pages/website-global','/team/invalid/extra']){
  const r=await call(path);assert.match(r.headers.get('x-robots-tag'),/noindex/);
 }
 const r=await call('/team/gautam-sahu',upstream,'https://preview.example.com');assert.match(r.headers.get('x-robots-tag'),/noindex/);
});
test('Unrelated pages remain untouched and CMS data never appears as executable script',async()=>{
 assert.equal(await (await call('/about/')).text(),shell);
 const malicious={...person,fullName:'</script><script>bad()</script>',seoTitle:'" onload="bad()'};
 const html=await (await call('/team/gautam-sahu',async()=>Response.json(malicious))).text();
 assert.doesNotMatch(html,/<script>bad\(\)<\/script>/);assert.match(html,/&lt;\/script&gt;/);
});
