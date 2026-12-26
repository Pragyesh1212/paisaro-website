import test from 'node:test';
import assert from 'node:assert/strict';
import {sampleOverview,SAMPLE_BUDGET,SAMPLE_EXPENSE} from '../src/data/homeDemo.ts';
test('Sample overview reconciles expenses and remaining budget',()=>{
  const d=sampleOverview(false);
  assert.equal(d.total,12050);
  assert.equal(d.remaining,7950);
  assert.equal(d.total+d.remaining,SAMPLE_BUDGET);
  assert.equal(d.categories.reduce((a,c)=>a+c.amount,0),d.total);
});
test('Adding sample expense updates only food category and totals',()=>{
  const a=sampleOverview(false),b=sampleOverview(true);
  assert.equal(b.total,12500);
  assert.equal(b.total-a.total,SAMPLE_EXPENSE);
  assert.equal(a.remaining-b.remaining,SAMPLE_EXPENSE);
  assert.equal(b.categories[0]!.amount-a.categories[0]!.amount,SAMPLE_EXPENSE);
  assert.deepEqual(b.categories.slice(1),a.categories.slice(1));
  assert.equal(b.percent,62.5);
  assert.notEqual(a.chart,b.chart);
});
test('Reset restores sample without persistent state',()=>{
  const before=sampleOverview(false);
  sampleOverview(true);
  assert.deepEqual(sampleOverview(false),before);
});
