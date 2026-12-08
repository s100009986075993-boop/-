const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-66.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[1,0,0,3,3,1,2,2,1,3,2,3,3,1,3,0];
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
test('構造施工八題保留來源與草稿，三題算式獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-construction-'+(149+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }
 const expected=[(2.4+3.6)/2*18,108-11-8,5/0.25];
 expected.forEach((value,i)=>{
  const q=all.find(q=>q.id==='original-construction-'+(149+i));
  assert(Math.abs(Number(q.options[q.answer].match(/\d+(?:\.\d+)?/)[0])-value)<1e-10);
  assert.match(q.solution,new RegExp(String(+value.toFixed(4)).replace('.', '\\.')));
 });
});
