const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-55.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[0,2,1,0,1,3,1,1,1,2,1,1,3,1,0,3];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-structure.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
test('結構原創三種計算與十六題的原圖保留',()=>{
 const bank=require('../data/original-bank.json');
 const [torsion,prop,bolt]=Array.from({length:8},(_,i)=>{
   const q=bank.find(q=>q.id==='original-structure-'+(141+i));
   assert.equal(q.reviewStatus,'unreviewed');
   assert.equal(q.optionExplanations.length,4);
   return q.options[q.answer];
 });
 assert.equal(torsion,Math.round(19.2/(2*.24)/.004/1000)+' MPa');
 assert.equal(prop,3*10*4/8+' kN 向上');
 assert.equal(bolt,Math.hypot(30/2,30*.2/.2).toFixed(1)+' kN');
 for(const id of manifest.questionIds){
   const diagrams=qbank.find(q=>q.id===id).diagrams;
   assert.ok(diagrams.length);
   for (const d of diagrams) assert.ok(readFileSync(d.src).length > 300);
 }
});
