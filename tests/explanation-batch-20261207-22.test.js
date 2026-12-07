const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-22.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/law-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/law-bank.js','utf8')+';JSON.stringify(lawBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,3,0,3,1,2,2,2,1,1,1,1,0,2,3,1];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-law.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
test('原創室內裝修定義與跨層累計數字獨立驗算',()=>{
 const b=require('../data/original-bank.json');
 const screen=b.find(q=>q.id==='original-law-029'),area=b.find(q=>q.id==='original-law-032');
 assert.equal(120>120,false);
 assert.match(screen.options[screen.answer],/^沒有/);
 const total=[60,50].reduce((a,b)=>a+b,0),limit=Math.min(300,100);
 assert.equal(total-limit,10);
 assert.ok(area.options[area.answer].includes(String(total))&&area.options[area.answer].includes(String(limit)));
});
