const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-59.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[0,0,2,2,1,1,2,1,3,2,2,3,1,2,0,1];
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
test('結構原創計算可重現，十六題完整保留圖檔',()=>{
 const bank=require('../data/original-bank.json');
 const data=Array.from({length:8},(_,i)=>{
   const q=bank.find(q=>q.id==='original-structure-'+(149+i));
   assert.equal(q.reviewStatus,'unreviewed');
   assert.equal(q.explanationStatus,'draft');
   assert.equal(q.answer,i%4);
   assert.equal(q.optionExplanations.length,4);
   assert.ok(q.explanationSources[0].url.startsWith('https://'));
   return q.options[q.answer];
 });
 assert.equal(data[0],(4*100/5)+' mm');
 const ordinate=x=>x>=0&&x<=8?Math.min(x,8-x)/2:0;
 assert.equal(data[1],Math.max(...[-2,0,2,4,6,8].map(x=>30*ordinate(x)+20*ordinate(x+2)))+' kN·m');
 assert.equal(data[2],(Math.PI*(100**4-80**4)/64/1e6).toFixed(2)+'×10⁶ mm⁴');
 for(const id of manifest.questionIds){
   const diagrams=qbank.find(q=>q.id===id).diagrams;
   assert.ok(diagrams.length);
   for(const d of diagrams) assert.ok(readFileSync(d.src).length>300);
 }
 assert.match(cur['112-structure-29'].solution,/1350 N.*1250 N/);
 assert.match(cur['111-structure-20'].solution,/13\/152/);
});
