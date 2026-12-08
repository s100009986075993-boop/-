const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-61.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/environment-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[0,1,0,3,2,2,2,2,2,2,1,2,1,2,2,0];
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
test('環控八題保留來源與草稿，三題算式獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-environment-'+(153+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }
 const expected=[12+(45-20)*600/1000,(3*26+5*22)/(3+5),(1800+900)/1500];
 expected.forEach((value,i)=>{
  const q=all.find(q=>q.id==='original-environment-'+(153+i));
  assert.equal(parseFloat(q.options[q.answer]),value);
  assert.match(q.solution,new RegExp(String(value).replace('.', '\\.')));
 });
});
