import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findActiveSection } from '../src/hooks/activeSection.ts';

const positions = (features: number, why: number, how: number) => [
  { id: 'features', top: features, scrollMarginTop: 76 },
  { id: 'how-it-works', top: how, scrollMarginTop: 76 },
  { id: 'why-paisaro', top: why, scrollMarginTop: 76 },
];

test('features is active at its anchor despite navigation order', () => {
  assert.equal(findActiveSection(positions(76, -900, 1800), 1000), 'features');
});
test('tall features remains active until next anchor', () => {
  assert.equal(findActiveSection(positions(-1200, -2100, 79), 2400), 'features');
  assert.equal(findActiveSection(positions(-1200, -2100, 76), 2400), 'how-it-works');
});
test('scrolling back selects previous section', () => {
  assert.equal(findActiveSection(positions(300, -400, 2000), 700), 'why-paisaro');
});
test('top has no active section', () => {
  assert.equal(findActiveSection(positions(1500, 600, 2500), 0), '');
});

test('viewport size does not activate an anchored section before its landing line', () => {
  assert.equal(findActiveSection(positions(-1200, -2100, 120), 2400, 900), 'features');
});
test('sections without scroll margin use the viewport fallback', () => {
  assert.equal(findActiveSection([{id:'example',top:180,scrollMarginTop:0}], 600, 800), 'example');
});
