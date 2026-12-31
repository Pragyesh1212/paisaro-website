import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../src/admin/WebsiteAnalytics.tsx',import.meta.url),'utf8');
test('analytics dashboard has one trend, after KPIs and before map',()=>{
 const dashboard=src.slice(src.indexOf('export default function WebsiteAnalytics'));
 assert.equal((dashboard.match(/<Trend\b/g)||[]).length,1);
 assert.ok(dashboard.indexOf('wa-kpis')<dashboard.indexOf('<Trend'));
 assert.ok(dashboard.indexOf('<Trend')<dashboard.indexOf('<TrafficMap'));
 assert.match(dashboard,/<Trend key=\{range\+scope\+metric\} data=\{data\} metric=\{metric\}/);
});
