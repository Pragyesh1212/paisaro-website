import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { GLOBAL_SECTIONS } from '../src/components/content/homeCopy.ts';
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
    assert.deepEqual(organization.logo, {
      '@type': 'ImageObject',
      url: origin + 'brand-logo.png',
      width: 512,
      height: 512,
    });
    assert.match(html, /rel="icon" type="image\/png" sizes="96x96" href="\/favicon-96\.png"/);
    assert.match(html, /rel="icon" href="\/favicon\.ico" sizes="any"/);
    assert.match(html, /rel="apple-touch-icon" sizes="180x180" href="\/apple-touch-icon\.png"/);
    assert.doesNotMatch(html, /href="data:image\/svg\+xml/);
    if (source !== 'index.html') {
      assert.match(html, /<img src="\/brand-logo\.png"/);
    }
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
      const builtGraph = graphFrom(read(built));
      assert.deepEqual(builtGraph.map(node=>node['@id']), graph.map(node=>node['@id']));
      assert.equal(builtGraph.find(node=>node['@id']===person)['@type'], 'Person');
    }
  });
}

test('Founder FAQ is present with the official internal profile link', () => {
  const faq = FAQ_ITEMS.find((item) => item.question === 'Who is the founder of Paisaro?');
  assert.ok(faq);
  assert.match(faq.answer, /Pragyesh Kumar Behera is the founder and CEO of Paisaro/);
  assert.equal(faq.link.href, '/founder/');
});

test('Brand clarification and visible company social links exist', () => {
  assert.match(read('public/about/index.html'), /distinct brand from Paisalo Digital/);
  const footer=GLOBAL_SECTIONS.find(s=>s.id==='global-footer');
  assert.ok(footer,'CMS footer configuration must exist');
  const source=read('src/components/layout/Footer.tsx');
  for(const url of [companyLinkedIn,companyInstagram]){
    const field=footer.fields.find(f=>f.default===url);
    assert.ok(field,'Official social URL must remain a CMS default');
    assert.equal(field.kind,'url');
    const linked=new RegExp("href\\s*=\\s*\\{[^}]*['\"]"+field.key+"['\"][^}]*\\}");
    assert.match(source,linked,'Footer must render the configured social field');
  }
});

test('Official brand assets have valid formats, dimensions and identical ICO copies', () => {
  const bytes = (path) => readFileSync(new URL('../' + path, import.meta.url));
  for (const [name, size] of [
    ['brand-logo.png', 512], ['favicon-96.png', 96], ['apple-touch-icon.png', 180],
  ]) {
    const file = bytes('public/' + name);
    assert.equal(file.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(file.readUInt32BE(16), size);
    assert.equal(file.readUInt32BE(20), size);
    if (process.env.PAISARO_TEST_DIST === '1') {
      assert.deepEqual(bytes('dist/' + name), file);
    }
  }
  const ico = bytes('public/favicon.ico');
  assert.equal(ico.subarray(0, 4).toString('hex'), '00000100');
  assert.deepEqual(bytes('favicon.ico'), ico);
  const count = ico.readUInt16LE(4);
  const sizes = Array.from({ length: count }, (_, i) => {
    const offset = 6 + i * 16;
    assert.equal(ico[offset], ico[offset + 1]);
    return ico[offset] || 256;
  });
  assert.deepEqual(sizes, [16, 32, 48, 64, 128, 192, 256]);
  if (process.env.PAISARO_TEST_DIST === '1') {
    assert.deepEqual(bytes('dist/favicon.ico'), ico);
  }
  const svg = read('public/paisaro-logo.svg');
  const embedded = svg.match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/);
  assert.ok(embedded);
  assert.deepEqual(Buffer.from(embedded[1], 'base64'), bytes('public/brand-logo.png'));
  assert.match(read('src/components/common/PaisaroLogo.tsx'), /src="\/brand-logo\.png"/);
});
