import test from 'node:test';
import assert from 'node:assert/strict';
import {fromISTInput,toISTInput,formatScheduleIST} from '../src/admin/blogSchedule.ts';
test('scheduled 9 AM IST converts to 3:30 AM UTC and back',()=>{
  assert.equal(fromISTInput('2027-01-02T09:00'),'2027-01-02T03:30:00.000Z');
  assert.equal(toISTInput('2027-01-02T03:30:00.000Z'),'2027-01-02T09:00');
});
test('Indian dates handle UTC day boundaries independent of browser timezone',()=>{
  assert.equal(fromISTInput('2027-01-02T00:10'),'2027-01-01T18:40:00.000Z');
  assert.equal(toISTInput('2027-01-01T18:40:00.000Z'),'2027-01-02T00:10');
  assert.match(formatScheduleIST('2027-01-02T03:30:00.000Z'),/IST$/);
});
test('invalid calendar dates, time zones and empty values are rejected',()=>{
  for(const input of ['','2027-02-30T09:00','2027-01-02T25:00','2027-01-02T09:00Z']) assert.equal(fromISTInput(input),null);
});
