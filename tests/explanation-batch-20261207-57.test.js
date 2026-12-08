const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-57.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/environment-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[1,1,0,1,2,0,3,2,1,1,2,1,0,0,3,2];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-environment.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
test('原創145至152有獨立來源與四選項詳解，計算題答案可重現',()=>{
 const bank=require('../data/original-bank.json');
 const q=Array.from({length:8},(_,i)=>bank.find(x=>x.id==='original-environment-'+(145+i)));
 q.forEach((x,i)=>{
   assert.equal(x.answer,i%4);
   assert.equal(x.options.length,4);
   assert.equal(x.optionExplanations.length,4);
   assert.equal(x.reviewStatus,'unreviewed');
   assert.equal(x.explanationStatus,'draft');
   assert.ok(x.explanationSources[0].url.startsWith('https://'));
 });
 assert.equal(q[0].options[q[0].answer],(35-0.75*(35-23))+'°C');
 assert.equal(q[1].options[q[1].answer],((150000+30000)/1500)+' kWh/(m²·年)');
 assert.equal(q[2].options[q[2].answer],((16*48+6*28)/120)+' W/m²');
 assert.match(cur['100-environment-36'].solution,/不能把一氧化碳當成同一指標/);
 assert.match(cur['106-environment-16'].solution,/不能從C直接保證任何隔音量/);
});
