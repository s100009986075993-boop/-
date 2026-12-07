const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-08.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/law-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/law-bank.js','utf8')+';JSON.stringify(lawBank)'));
test('本批十一題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,11);
 assert.equal(new Set(manifest.questionIds).size,11);
 const expected=[3,3,2,1,1,2,3,2,2,1,2];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-law.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.match(q.regulation,/考試當年.*111 年 5 月 11 日.*2026-12-07/); assert.match(q.explanationSources[2].url,/law\.moj\.gov\.tw/);
     assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
