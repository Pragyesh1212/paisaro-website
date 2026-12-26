import {readingMinutes} from '../src/components/content/articleReadingTime.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import {waitlistConfig} from '../src/services/waitlistConfig.ts';
import {STARTER_ARTICLES,starterArticleValues} from '../src/admin/starterArticles.ts';
import {decodeRich,hasRichContent} from '../src/components/content/richText.ts';
test('Waitlist stays unavailable unless both client settings are valid',()=>{
  assert.equal(waitlistConfig('', 'key').configured,false);
  assert.equal(waitlistConfig('https://example.com/api','').configured,false);
  assert.equal(waitlistConfig('https://example.com/api','YOUR_SITE_KEY').configured,false);
  assert.deepEqual(waitlistConfig('https://example.com/api/','key').apiBaseUrl,'https://example.com/api');
  assert.equal(waitlistConfig('https://example.com/api','key').configured,true);
});
test('Unsafe API URLs are rejected and HTTP loopback is development only',()=>{
  for(const url of ['http://example.com','javascript:alert(1)','https://user:secret@example.com','https://example.com?token=secret','https://example.com/#fragment']){
    assert.equal(waitlistConfig(url,'key',true).configured,false);
  }
  assert.equal(waitlistConfig('http://127.0.0.1:3100/api/v1','key',false).configured,false);
  assert.equal(waitlistConfig('http://127.0.0.1:3100/api/v1','key',true).configured,true);
});
test('Starter drafts contain valid unique rich-text content and SEO metadata',()=>{
  const slugs=new Set<string>();
  for(const article of STARTER_ARTICLES){
    const values=starterArticleValues(article);
    assert.match(values.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(!slugs.has(values.slug));slugs.add(values.slug);
    assert.ok(values.seoTitle.length<=70&&values.seoDescription.length<=160&&values.excerpt.length<=500);
    const blocks=decodeRich(values.content);
    assert.ok(blocks&&hasRichContent(blocks));
    assert.ok(blocks.some(b=>b.kind==='heading'));
    assert.ok(blocks.reduce((sum,b)=>sum+b.text.split(/\s+/).length,0)>130);
  }
  assert.equal(slugs.size,3);
});

test('Reading time is derived only from available full article text',()=>{
  assert.equal(readingMinutes(undefined),null);
  assert.equal(readingMinutes(''),null);
  assert.equal(readingMinutes('word '.repeat(201)),2);
  assert.ok(readingMinutes(starterArticleValues(STARTER_ARTICLES[0]!).content));
});
