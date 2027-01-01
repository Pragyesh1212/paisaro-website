import test from 'node:test';
import assert from 'node:assert/strict';
import {cachedCms,FRESH_MS,MAX_AGE_MS} from '../worker/public-cms-cache.mjs';
import {handleRequest} from '../worker/seo-worker.mjs';

const base='https://paisaro.co.in';
const member={slug:'krishna-kumar',fullName:'Krishna Kumar',shortBio:'Strategy'};
const article={slug:'savings',title:'Savings',content:'Published article'};
const shell='<html><head><title>Old</title></head><body><div id="root"></div></body></html>';
const env={ASSETS:{fetch:async()=>new Response(shell)}};
function memoryCache(){
  const items=new Map();
  return {items,async match(req){return items.get(req.url)?.clone();},
    async put(req,res){items.set(req.url,res.clone());},async delete(req){return items.delete(req.url);}};
}
function fixture(){
  let clock=1_000_000;
  const cache=memoryCache();
  return {cache,now:()=>clock,advance:ms=>{clock+=ms;},get:(route,load)=>cachedCms(route,load,cache,()=>clock)};
}
const ok=data=>async()=>({status:200,data});
const temporary=async()=>({status:503,temporary:true});
test('Fresh published data is reused and refreshed automatically after freshness expires',async()=>{
  const f=fixture();
  assert.equal((await f.get('team/krishna-kumar',ok(member))).cacheState,'LIVE');
  assert.equal((await f.get('team/krishna-kumar',()=>{throw Error('unexpected origin call');})).cacheState,'HIT');
  f.advance(FRESH_MS);
  const updated={...member,shortBio:'Updated'};
  const result=await f.get('team/krishna-kumar',ok(updated));
  assert.equal(result.cacheState,'LIVE');assert.deepEqual(result.data,updated);
});
test('Temporary failures reuse bounded stale content; expiry is not extended by failures',async()=>{
  const f=fixture();await f.get('blogs/savings',ok(article));f.advance(FRESH_MS);
  const result=await f.get('blogs/savings',async(_,timeout)=>{assert.equal(timeout,8000);return temporary();});
  assert.equal(result.cacheState,'STALE');assert.deepEqual(result.data,article);
  f.advance(MAX_AGE_MS-FRESH_MS);
  assert.equal((await f.get('blogs/savings',temporary)).status,503);
});
test('A cold cache failure remains 503; no failed response is cached',async()=>{
  const f=fixture();
  assert.equal((await f.get('team',temporary)).status,503);assert.equal(f.cache.items.size,0);
});
test('Definitive 404 and access denial discard previously cached content',async()=>{
  for(const result of [{status:404},{status:503,temporary:false}]){
    const f=fixture();await f.get('team/krishna-kumar',ok(member));f.advance(FRESH_MS);
    assert.equal((await f.get('team/krishna-kumar',async()=>result)).status,result.status);
    assert.equal((await f.get('team/krishna-kumar',temporary)).status,503);
  }
});
test('Invalid successful payload is not cached and cannot mask an invalid origin record',async()=>{
  const f=fixture();await f.get('team/krishna-kumar',ok(member));f.advance(FRESH_MS);
  assert.equal((await f.get('team/krishna-kumar',ok({...member,slug:'wrong'}))).status,503);
  assert.equal(f.cache.items.size,0);
});
test('Observed removals in refreshed directory invalidate known cached detail',async()=>{
  const f=fixture();await f.get('team',ok([member]));await f.get('team/krishna-kumar',ok(member));f.advance(FRESH_MS);
  assert.deepEqual((await f.get('team',ok([]))).data,[]);
  assert.equal((await f.get('team/krishna-kumar',temporary)).status,503);
});
test('Broken cache is fail-open to live public content',async()=>{
  const bad={match:async()=>{throw Error('unavailable');},put:async()=>{throw Error('unavailable');},delete:async()=>{throw Error('unavailable');}};
  assert.equal((await cachedCms('team',ok([member]),bad)).status,200);
});
test('SSR, browser JSON and sitemap share identical published snapshots',async()=>{
  const cache=memoryCache();let calls=0;
  const upstream=async(url,init)=>{
    calls++;assert.deepEqual(init.headers,{Accept:'application/json'});assert.equal(init.method,'GET');
    return Response.json(url.endsWith('/team')?[member]:[article]);
  };
  const call=(path,opts={},fetcher=upstream)=>handleRequest(new Request(base+path,opts),env,fetcher,cache);
  const html=await call('/team?utm_source=test');assert.equal(html.status,200);assert.equal(html.headers.get('x-paisaro-cms-cache'),'LIVE');
  const json=await call('/__paisaro/public/team',{headers:{Cookie:'admin=example',Authorization:'Bearer test'}});
  assert.equal(json.headers.get('x-paisaro-cms-cache'),'HIT');assert.equal(json.headers.get('x-robots-tag'),'noindex,follow');assert.deepEqual(await json.json(),[member]);
  await call('/blog');
  const sitemap=await call('/sitemap.xml');assert.equal(sitemap.headers.get('x-paisaro-cms-cache'),'HIT');assert.match(await sitemap.text(),/team\/krishna-kumar/);
  const head=await call('/__paisaro/public/team',{method:'HEAD'});assert.equal(await head.text(),'');assert.equal(calls,2);
});
test('Read-only proxy blocks unsupported paths, query strings, writes and preview hosts',async()=>{
  const cache=memoryCache();
  const upstream=async()=>{throw Error('must not call upstream');};
  for(const path of ['/__paisaro/public/admin','/__paisaro/public/pages/home','/__paisaro/public/team/invalid/extra','/__paisaro/public/team?draft=true']){
    const r=await handleRequest(new Request(base+path),env,upstream,cache);assert.equal(r.status,404);
  }
  assert.equal((await handleRequest(new Request(base+'/__paisaro/public/team',{method:'POST'}),env,upstream,cache)).status,405);
  assert.equal((await handleRequest(new Request('https://preview.example.com/__paisaro/public/team'),env,upstream,cache)).status,404);
  assert.equal(cache.items.size,0);
});
test('Actual upstream 503 with formerly published snapshots preserves SEO, sitemap and JSON',async()=>{
  const cache=memoryCache();
  const live=async url=>Response.json(url.endsWith('/team')?[member]:url.endsWith('/blogs')?[article]:member);
  const call=(path,fetcher=live)=>handleRequest(new Request(base+path),env,fetcher,cache);
  for(const path of ['/team','/blog','/team/krishna-kumar'])assert.equal((await call(path)).status,200);
  for(const [key,res] of cache.items){
    const value=await res.json();value.savedAt=Date.now()-FRESH_MS-1000;cache.items.set(key,Response.json(value));
  }
  const outage=async()=>new Response(null,{status:503});
  for(const path of ['/team/krishna-kumar','/sitemap.xml','/__paisaro/public/team']){
    const r=await call(path,outage);assert.equal(r.status,200);assert.equal(r.headers.get('x-paisaro-cms-cache'),'STALE');
  }
  const removed=await call('/team/krishna-kumar',async()=>new Response(null,{status:404}));
  assert.equal(removed.status,404);assert.equal((await call('/team/krishna-kumar',outage)).status,503);
});
