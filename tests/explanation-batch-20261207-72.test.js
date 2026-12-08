const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-72.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/law-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/law-bank.js','utf8')+';JSON.stringify(lawBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[1,3,0,0,0,2,2,2,1,1,0,1,1,1,2,2];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-law.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.ok(q.explanationSources.slice(2).some(s=>s.url.startsWith('https://law.moj.gov.tw/'))); assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
test('政府採購原創各題依不同條文、保留草稿與獨立計分標記',()=>{
 const all=require('../data/original-bank.json');
 const clauses=[27,29,34,35,37,41,58,72];
 const keys=[0,1,2,3,0,1,2,3];
 clauses.forEach((n,i)=>{
  const q=all.find(q=>q.id==='original-law-'+String(125+i).padStart(3,'0'));
  assert.equal(q.source,'original');
  assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.answer,keys[i]);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,new RegExp('pcode=A0030057&flno='+n+'$'));
 });
});
