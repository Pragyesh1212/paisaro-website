import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,mkdtempSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {normalizeFounder,founderCard,founderBiography,founderEndpoint,getFounder,safeJson,updateDocument} from '../public/founder-profile.mjs';
import {renderFounderHtml,syncFounder} from '../scripts/sync-founder.mjs';
const raw={slug:'pragyesh-kumar-behera',founderStatus:'FOUNDER',fullName:'Pragyesh Kumar Behera',designation:'Founder & CEO',shortBio:'Updated <bio>',photoUrl:'https://example.com/new.webp',biography:'PAISARO_RICH_TEXT_V1\n'+JSON.stringify([{kind:'paragraph',text:'Paragraph 1\n\nParagraph 2'}]),linkedInUrl:'https://www.linkedin.com/in/pragyesh-kumar-behera-4a7357200/',socialLinks:{github:'https://github.com/Pragyesh1212',instagram:'javascript:alert(1)'},seoTitle:'Founder updated',seoDescription:'Updated description'};
const profile=normalizeFounder(raw);
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('valid published profile, no unsafe links or HTML',()=>{
  assert.equal(profile.role,'Founder & CEO');
  assert.equal(profile.links.length,2);
  assert.deepEqual(profile.paragraphs,['Paragraph 1','Paragraph 2']);
  assert.match(founderCard(profile,true),/Updated &lt;bio&gt;/);
  assert.match(founderBiography(profile),/Paragraph 2/);
  assert.doesNotMatch(founderBiography(profile),/javascript:/);
  assert.throws(()=>normalizeFounder({...raw,slug:'other'}));
  assert.throws(()=>normalizeFounder({...raw,founderStatus:'CO_FOUNDER'}));
  assert.equal(normalizeFounder({...raw,photoUrl:'javascript:alert(1)'}).photo,'');
  assert.doesNotMatch(safeJson({x:'</script><script>alert(1)</script>'}),/<\/script>/);
});
test('valid API endpoint and retries only temporary failures',async()=>{
  assert.equal(founderEndpoint('https://cms.example.com/api/v1/'),'https://cms.example.com/api/v1/public/team/pragyesh-kumar-behera');
  assert.equal(founderEndpoint('http://example.com/api/v1'),'');
  assert.equal(founderEndpoint('https://user:pw@example.com/api/v1'),'');
  assert.equal(founderEndpoint('https://example.com/api/v1?token=secret'),'');
  let calls=0;
  const p=await getFounder('https://example.com',{delay:async()=>{},fetcher:async(_url,opts)=>{
    assert.equal(opts.credentials,'omit');assert.equal(opts.cache,'no-store');
    return ++calls===1?{ok:false,status:502}:{ok:true,json:async()=>raw};
  }});
  assert.equal(calls,2);assert.equal(p.photo,profile.photo);
  calls=0;assert.equal(await getFounder('https://example.com',{delay:async()=>{},fetcher:async()=>{calls++;return {status:404,ok:false};}}),null);assert.equal(calls,1);
});
test('same source profile updates both pages and structured data without changing canonical URL',()=>{
  for(const [f,kind] of [['public/about/index.html','about'],['public/founder/index.html','founder'],['index.html','home']]){
    const html=renderFounderHtml(read(f),profile,kind,'https://cms.example.com/api/v1');
    assert.match(html,/https:\/\/example.com\/new.webp/);
    assert.doesNotMatch(html,/Founder &amp; Developer|Founder & Developer|founder and developer/i);
    const ld=JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(ld['@graph'].find(x=>x['@type']==='Person').jobTitle,'Founder & CEO');
    const canonical=kind==='home'?'https://paisaro.co.in/':'https://paisaro.co.in/'+kind+'/';
    assert.ok(html.includes('href="'+canonical+'"'));
    if(kind!=='home'){assert.match(html,/meta name="paisaro-cms-api" content="https:\/\/cms.example.com\/api\/v1"/);assert.match(html,/Updated &lt;bio&gt;/);assert.match(html,/\/founder-profile.mjs/);}
    if(kind==='founder'){assert.match(html,/<title>Founder updated<\/title>/);assert.match(html,/Paragraph 2/);assert.match(html,/content="Updated description"/);}
    if(kind==='about')assert.match(html,/<title>About Paisaro/);
  }
});
test('runtime updates card, biography, metadata and graph safely',()=>{
  const card={},bio={},meta={setAttribute(k,v){this[k]=v;}},ld={textContent:JSON.stringify({'@graph':[{'@id':'https://paisaro.co.in/founder/#person','@type':'Person'}]})};
  const doc={title:'old',querySelector(s){if(s==='[data-founder-card]')return card;if(s==='[data-founder-biography]')return bio;if(s.startsWith('script'))return ld;return meta;}};
  updateDocument(doc,profile);
  assert.match(card.outerHTML,/new.webp/);assert.match(bio.outerHTML,/Paragraph 2/);
  assert.equal(doc.title,'Founder updated');
  assert.equal(JSON.parse(ld.textContent)['@graph'][0].jobTitle,'Founder & CEO');
});
test('build sync writes snapshots to dist, handles offline, rejects explicit unpublish',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'paisaro-founder-'));
  try{
    for(const kind of ['about','founder'])mkdirSync(join(dir,kind));
    for(const [file,source] of [['index.html','index.html'],['about/index.html','public/about/index.html'],['founder/index.html','public/founder/index.html']])writeFileSync(join(dir,file),read(source));
    await syncFounder({base:'https://cms.example.com/api/v1',dist:dir,fetcher:async()=>({ok:true,json:async()=>raw})});
    assert.match(readFileSync(join(dir,'founder/index.html'),'utf8'),/new.webp/);
    await assert.rejects(syncFounder({base:'https://cms.example.com/api/v1',dist:dir,fetcher:async()=>({ok:false,status:404})}),/not published/);
    await syncFounder({base:'https://offline.example.com/api/v1',dist:dir,fetcher:async()=>({ok:false,status:403})});
    assert.match(readFileSync(join(dir,'founder/index.html'),'utf8'),/offline.example.com/);
  } finally{rmSync(dir,{recursive:true,force:true});}
});
