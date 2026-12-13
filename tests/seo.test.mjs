import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { FAQ_ITEMS } from '../src/data/paisaroData.ts';

const origin = 'https://paisaro.co.in/';
const publisher = origin + '#publisher';
const person = origin + 'founder/#person';
const companyLinkedIn = 'https://www.linkedin.com/company/paisaro/';
const companyInstagram = 'https://www.instagram.com/paisaro.in/';
const founderLinkedIn = 'https://www.linkedin.com/in/pragyesh-kumar-behera-4a7357200/';
const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

function graphFrom(html) {
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(match, 'JSON-LD script must exist');
  return JSON.parse(match[1])['@graph'];
}

const pages = [
  ['index.html', origin, 'dist/index.html'],
  ['public/about/index.html', origin + 'about/', 'dist/about/index.html'],
  ['public/founder/index.html', origin + 'founder/', 'dist/founder/index.html'],
];

for (const [source, canonical, built] of pages) {
  test('SEO identity graph: ' + source, () => {
    const html = read(source);
    const graph = graphFrom(html);
    const organization = graph.find((node) => node['@id'] === publisher)
      ?? graph.find((node) => node['@type'] === 'AboutPage')?.about;
    const founder = graph.find((node) => node['@id'] === person);
    assert.equal(organization['@type'], 'Organization');
    assert.equal(organization['@id'], publisher);
    assert.equal(organization.name, 'Paisaro');
    assert.ok(organization.sameAs.includes(companyLinkedIn));
    assert.ok(organization.sameAs.includes(companyInstagram));
    assert.equal(organization.founder['@id'], person);
    assert.equal(founder['@type'], 'Person');
    assert.equal(founder.name, 'Pragyesh Kumar Behera');
    assert.ok(founder.sameAs.includes(founderLinkedIn));
    assert.ok(!founder.sameAs.includes(companyInstagram));
    assert.equal(founder.worksFor['@id'], publisher);
    assert.match(html, new RegExp('rel="canonical"\\s+href="' + canonical.replaceAll('.', '\\.') + '"'));
    if (source.includes('/founder/')) {
      assert.equal(graph.find((node) => node['@type'] === 'ProfilePage').mainEntity['@id'], person);
      assert.ok(html.includes('href="' + founderLinkedIn + '"'));
    }
    assert.ok(html.includes('href="' + companyLinkedIn + '"'));
    assert.ok(html.includes('href="' + companyInstagram + '"'));
    // Explicit opt-in for validating the actual output of npm run build.
    if (process.env.PAISARO_TEST_DIST === '1') {
      assert.deepEqual(graphFrom(read(built)), graph);
    }
  });
}

test('Founder FAQ is present with the official internal profile link', () => {
  const faq = FAQ_ITEMS.find((item) => item.question === 'Who is the founder of Paisaro?');
  assert.ok(faq);
  assert.match(faq.answer, /Pragyesh Kumar Behera is the founder and developer of Paisaro/);
  assert.equal(faq.link.href, '/founder/');
});

test('Brand clarification and visible company social links exist', () => {
  assert.match(read('public/about/index.html'), /distinct brand from Paisalo Digital/);
  assert.ok(read('src/components/layout/Footer.tsx').includes('href="' + companyLinkedIn + '"'));
  assert.ok(read('src/components/layout/Footer.tsx').includes('href="' + companyInstagram + '"'));
});
