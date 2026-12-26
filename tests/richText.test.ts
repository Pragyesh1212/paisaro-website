import test from 'node:test';
import assert from 'node:assert/strict';
import { decodeRich, encodeRich, hasRichContent, inlinePieces, RICH_PREFIX, safeRichUrl } from '../src/components/content/richText.ts';
import type { RichBlock } from '../src/components/content/richText.ts';
test('Legacy text does not become formatted content',()=>assert.equal(decodeRich('Existing article\n*literal*'),null));
test('Round trip preserves text, headings, lists and image metadata',()=>{
  const blocks:RichBlock[]=[{id:'a',kind:'heading',text:'Saving'},{id:'b',kind:'paragraph',text:'**Hello**'},{id:'c',kind:'bullets',text:'One\nTwo'},{id:'d',kind:'image',text:'Caption',url:'https://example.com/image.png',alt:'An illustration',imageId:'asset-1'}];
  assert.deepEqual(decodeRich(encodeRich(blocks)),blocks);
  assert.equal(hasRichContent(blocks),true);
});
test('Reject malformed envelopes and duplicate identifiers',()=>{
  assert.equal(decodeRich(RICH_PREFIX+'{invalid'),null);
  assert.equal(decodeRich(RICH_PREFIX+'[]')?.length,0);
  assert.equal(decodeRich(encodeRich([{id:'x',kind:'paragraph',text:'a'},{id:'x',kind:'heading',text:'b'}])),null);
});
test('Empty blocks do not satisfy required content',()=>{
  assert.equal(hasRichContent([{id:'1',kind:'paragraph',text:'   '},{id:'2',kind:'image',text:'caption',url:''}]),false);
});
test('Reject executable URLs and credentials',()=>{
  for(const url of ['javascript:alert(1)','data:image/svg+xml,test','http://example.com','https://name:password@example.com'])assert.equal(safeRichUrl(url),'');
  assert.equal(safeRichUrl('https://example.com/path'),'https://example.com/path');
});
test('Inline formatting never interprets HTML',()=>{
  assert.deepEqual(inlinePieces('**Bold** *Italic* [Link](https://example.com/)'),[{kind:'bold',text:'Bold'},{kind:'text',text:' '},{kind:'italic',text:'Italic'},{kind:'text',text:' '},{kind:'link',text:'Link',url:'https://example.com/'}]);
  assert.deepEqual(inlinePieces('<script>alert(1)</script>'),[{kind:'text',text:'<script>alert(1)</script>'}]);
  assert.ok(inlinePieces('[Unsafe](javascript:evil)').every(p=>p.kind==='text'));
});

test('Combined bold and italic has no visible formatting markers',()=>{
  assert.deepEqual(inlinePieces('***Paisaro***'),[{kind:'boldItalic',text:'Paisaro'}]);
  assert.deepEqual(inlinePieces('Before ***both*** after **bold** and *italic*'),[
    {kind:'text',text:'Before '},{kind:'boldItalic',text:'both'},{kind:'text',text:' after '},{kind:'bold',text:'bold'},{kind:'text',text:' and '},{kind:'italic',text:'italic'}
  ]);
  assert.deepEqual(inlinePieces('***'),[{kind:'text',text:'***'}]);
});
