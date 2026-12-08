const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-53.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/environment-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,0,3,1,2,3,1,3,1,0,2,1,0,1,3,1];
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
test('本批八題原創維持分流、含計算解題與逐項解析',()=>{
 const all=require('../data/original-bank.json');
 const batch=Array.from({length:8},(_,i)=>all.find(q=>q.id==='original-environment-'+(137+i)));
 for(const q of batch){
   assert.equal(q.slug,'environment');
   assert.equal(q.reviewStatus,'unreviewed');
   assert.equal(q.optionExplanations.length,4);
   assert.ok(q.optionExplanations[q.answer].startsWith('正確：'));
   assert.ok(q.explanationSources[0].url.startsWith('https://'));
 }
 assert.equal(batch[0].options[batch[0].answer],(0.60*0.50*Math.sqrt(2*9.6/1.2)).toFixed(2)+' m³/s');
 assert.equal(batch[1].options[batch[1].answer],((6*22+4*58)/10).toFixed(1)+'°C');
 assert.equal(batch[2].options[batch[2].answer],(400*0.65)+' lm/m²');
 assert.equal(qbank.find(q=>q.id==='107-environment-04').diagrams[0].kind,'question-supplement');
});
