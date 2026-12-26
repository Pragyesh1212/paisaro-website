import test from 'node:test';
import assert from 'node:assert/strict';
import { profileSocialLinks, profileUrl } from '../src/components/content/profileSocials.ts';

test('Only supplied valid social profiles get icons', () => {
  const links = profileSocialLinks({
    linkedInUrl:'https://www.linkedin.com/in/example/',
    socialLinks:{instagram:'https://www.instagram.com/example/',github:'https://github.com/example',x:'',facebook:null,private:'https://example.com'},
    websiteUrl:'https://example.com'
  });
  assert.deepEqual(links.map(link => link.key),['linkedin','instagram','github','website']);
  assert.deepEqual(profileSocialLinks({}),[]);
});

test('Rejects credentials, deceptive domains and non-HTTPS links', () => {
  for (const value of ['javascript:alert(1)','http://instagram.com/example','https://instagram.com.evil.test/example','https://evil.test@instagram.com/example','https://instagram.com:444/example','https://instagram.com/']) {
    assert.equal(profileUrl('instagram',value),null);
  }
  assert.equal(profileUrl('website','https://user:secret@example.com'),null);
  assert.equal(profileUrl('x','https://twitter.com/example'),'https://twitter.com/example');
});

test('Legacy website duplicates do not produce duplicate icons', () => {
  assert.equal(profileSocialLinks({socialLinks:{github:'https://github.com/example'},websiteUrl:'https://github.com/example'}).length,1);
});
