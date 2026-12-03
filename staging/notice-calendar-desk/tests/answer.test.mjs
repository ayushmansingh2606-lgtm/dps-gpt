import {test} from 'node:test';
import assert from 'node:assert/strict';
import {answerNotice} from '../lib/answer.mjs';
const now = new Date('2026-12-03T19:00:00Z'); // 00:30 December 4 in Varanasi
const holiday={id:'sample',category:'holiday',title:'Sample closure',body:'Sample only: school is closed.',start:'2026-12-05',end:'2026-12-05'};
test('tomorrow is calculated in India Standard Time',()=>{
  const r=answerNotice('Is school open tomorrow?', [holiday], now);
  assert.match(r.answer,/2026-12-05/);
  assert.match(r.answer,/Sample closure/);
  assert.deepEqual(r.sources,[{title:'Sample closure',url:'/?notice=sample'}]);
});
test('today does not reuse the upcoming closure',()=>assert.match(answerNotice('Is school open today?',[holiday],now).answer,/don’t have a confirmed notice for 2026-12-04/));
test('Hindi closure question matches an approved notice',()=>assert.match(answerNotice('कल स्कूल बंद है?', [holiday],now).answer,/Sample closure/));
test('unclear or multiple date queries request one exact date',()=>{
  for(const q of ['Is school open Friday?', 'School holiday on 2026-02-30?', 'School open today and tomorrow?', 'School timing on 5 Dec?']) assert.match(answerNotice(q,[holiday],now).answer,/YYYY-MM-DD/);
});
test('unpublished or unconfirmed content cannot be invented by retrieval',()=>{
  assert.match(answerNotice('School timings?',[],now).answer,/doesn’t mean school is open or closed/);
  assert.match(answerNotice('What are the lunch options?',[],now).answer,/I can check approved/);
});
test('a date within a notice range returns its official source',()=>{
  const r=answerNotice('What is the timing on 2026-12-05?', [{
    ...holiday,category:'timing',start:'2026-12-03',end:'2026-12-06',sourceUrl:'https://dpsvaranasi.com/contact-us'
  }],now);
  assert.equal(r.sources[0].url,'https://dpsvaranasi.com/contact-us');
});
test('conflicting notices are shown together rather than resolved by guessing',()=>{
  assert.match(answerNotice('Is school open tomorrow?',[holiday,{...holiday,id:'other',title:'Different schedule'}],now).answer,/If the notices differ/);
});
