import test from 'node:test';
import assert from 'node:assert/strict';
import { HOME_SECTIONS, LAYOUT_TYPE, layoutKey, defaultCopy, resolveCopy } from '../src/components/content/homeCopy.ts';
import { createHomePreview, parseHomePreview, previewScale, PREVIEW_CHANNEL, isPreviewMessage, PREVIEW_DEVICES, previewSections, sectionAnchors } from '../src/components/content/homePreview.ts';
const hero=HOME_SECTIONS[0]!;
const intro=hero.fields.find(f=>f.key==='intro')!;
const record=(value:string)=>({sectionKey:layoutKey(hero.id),sectionType:LAYOUT_TYPE,content:{version:1,fields:{intro:value}},isVisible:true,sortOrder:0});
test('Preview uses unsaved selected copy without mutating saved drafts',()=>{
  const saved=[record('Saved draft')];
  const snapshot=createHomePreview('page',saved,hero,{...defaultCopy(hero),intro:'Unsaved copy'});
  assert.equal(resolveCopy(hero,snapshot.page.sections).intro,'Unsaved copy');
  assert.equal(resolveCopy(hero,saved).intro,'Saved draft');
  assert.equal(saved.length,1);
});
test('Preview retains other saved sections and visible custom blocks',()=>{
  const custom={sectionKey:'custom-content',sectionType:'text',title:'Heading',content:{body:'Draft block'},isVisible:true,sortOrder:3};
  const snapshot=createHomePreview('page',[record('Saved draft'),custom,{...custom,sectionKey:'hidden',isVisible:false}],hero);
  assert.equal(snapshot.page.sections?.length,2);
  assert.equal(snapshot.page.sections?.[1]?.sectionKey,'custom-content');
});
test('Preview reset removes the override and uses the original copy',()=>{
  const snapshot=createHomePreview('page',[record('Changed')],hero,defaultCopy(hero));
  assert.equal(resolveCopy(hero,snapshot.page.sections).intro,intro.default);
});
test('Invalid unsaved data or incompatible records cannot enter the preview',()=>{
  assert.throws(()=>createHomePreview('page',[],hero,{...defaultCopy(hero),intro:' '}));
  assert.throws(()=>createHomePreview('page',[{...record('Old'),sectionType:'other'}],hero,defaultCopy(hero)));
});
test('Preview message envelope is validated and admin metadata is not copied',()=>{
  assert.equal(isPreviewMessage({channel:PREVIEW_CHANNEL,type:'ready'},'ready'),true);
  assert.equal(isPreviewMessage({channel:'other',type:'ready'},'ready'),false);
  assert.equal(parseHomePreview({page:{sections:[]},sectionId:'hero'}),null);
  assert.equal(parseHomePreview({page:{id:'x',slug:'home',sections:[]},sectionId:'unknown'}),null);
  const snapshot=createHomePreview('page',[{...record('Draft'),createdBy:'private',token:'private'}],hero);
  assert.equal(snapshot.page.sections?.[0]?.token,undefined);
  assert.deepEqual(parseHomePreview(snapshot),snapshot);
});
test('Preview devices have real fixed viewport widths and fit without enlarging',()=>{
  assert.deepEqual(Object.values(PREVIEW_DEVICES).map(d=>d.width),[1440,768,390]);
  assert.equal(previewScale(720,'desktop'),0.5);
  assert.equal(previewScale(1000,'mobile'),1);
  assert.equal(previewScale(0,'tablet'),0);
  assert.equal(HOME_SECTIONS.filter(s=>!s.id.startsWith('global-')).every(s=>typeof sectionAnchors[s.id]==='string'),true);
});
test('Global CMS sections remain separate from homepage anchors',()=>{
     const globals=HOME_SECTIONS.filter(s=>s.id.startsWith('global-'));
     assert.equal(globals.length,9);
     assert.ok(globals.every(s=>s.fields.length>0));
     assert.ok(globals.every(s=>typeof sectionAnchors[s.id]==='undefined'));
   });
   test('Preview sanitization rejects non-section records and copies content',()=>{
  const original=record('Original');
  const result=previewSections([null,{},original]);
  assert.equal(result.length,1);
  original.content.fields.intro='Changed';
  assert.equal(resolveCopy(hero,result).intro,'Original');
});

import { groupFields, validateGlobal } from '../src/admin/globalFieldUtils.ts';
test('Global editor groups cover every field exactly once',()=>{for(const section of HOME_SECTIONS.filter(s=>s.id.startsWith('global-'))){assert.deepEqual(groupFields(section).flatMap(g=>g.fields.map(f=>f.key)),section.fields.map(f=>f.key));validateGlobal(section,defaultCopy(section));}});
test('Global editor rejects executable links',()=>{const section=HOME_SECTIONS.find(s=>s.id==='global-footer')!;assert.throws(()=>validateGlobal(section,{...defaultCopy(section),f0:'javascript:alert(1)'}));});
