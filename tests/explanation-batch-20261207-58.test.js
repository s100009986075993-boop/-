const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-58.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[3,0,2,1,3,1,0,3,1,2,0,1,3,2,2,2];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-construction.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
test('原創133至140附來源及四項解析，搭接、塗裝、面序可驗算',()=>{
 const bank=require('../data/original-bank.json');
 const q=Array.from({length:8},(_,i)=>bank.find(x=>x.id==='original-construction-'+(133+i)));
 q.forEach((x,i)=>{
   assert.equal(x.answer,i%4);
   assert.equal(x.options.length,4);
   assert.equal(x.optionExplanations.length,4);
   assert.equal(x.reviewStatus,'unreviewed');
   assert.equal(x.explanationStatus,'draft');
   assert.ok(x.explanationSources[0].url.startsWith('https://'));
 });
 assert.equal(q[0].options[q[0].answer], (12*(6.0+4.2)).toFixed(1)+' m');
 assert.equal(q[1].options[q[1].answer], Math.ceil((86-8)*2/(4*9))+'桶');
 assert.equal(q[3].options[q[3].answer], '第'+(5-2)+'面');
 assert.match(cur['112-construction-46'].solution,/第62條之1/);
 assert.match(cur['112-construction-13'].solution,/15至25 cm/);
});
