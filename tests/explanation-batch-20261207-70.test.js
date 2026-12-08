const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-70.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,0,2,2,3,3,2,2,3,0,1,0,3,1,3,3];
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
test('施工八題保留來源與草稿，兩題算式獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-construction-'+(157+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }
 const [slope,mandrel]=[157,158].map(n=>all.find(q=>q.id==='original-construction-'+n));
 assert.equal(Number(slope.options[slope.answer].match(/[0-9.]+/)[0]),100-2.40*0.0175);
 assert.equal(Number(mandrel.options[mandrel.answer].match(/\d+/)[0]),300*0.95);
});
test('本批施工圖仍有原卷可開啟，且詳解不改圖與答案',()=>{
 for (const n of [24,50,51,52,53,54,56]) {
  const q=qbank.find(q=>q.id==='113-construction-'+n);
  assert.ok(q.diagrams.length>0);
  const pic=readFileSync(q.diagrams[0].src);
  assert.equal(pic.toString('ascii',8,12),'WEBP');
  assert.ok(pic.length>2500);
 }
});
