const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-73.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/environment-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,3,1,3,2,1,2,3,2,3,3,2,2,3,2,1];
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
test('環控八題保留來源與草稿，流量、融冰熱與音級差獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-environment-'+(177+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }
 const get=n=>all.find(q=>q.id==='original-environment-'+n);
 for(const [n,expected] of [[177,12*5/3],[178,1800*334/3600]]) {
  const q=get(n);
  assert.equal(parseFloat(q.options[q.answer]),expected);
 }
 const a=get(180);
 assert.equal(Math.round(8+20*Math.log10(2/4)),2);
 assert.equal(a.options[a.answer],'直達聲高2 dB');
});

test('105年學校通風組合窗保留原圖並按面積獨立驗算',()=>{
 const q=qbank.find(x=>x.id==='105-environment-37');
 assert.equal(q.diagrams[0].src,'assets/native-environment/105-37.webp');
 assert.equal(readFileSync(q.diagrams[0].src).toString('ascii',8,12),'WEBP');
 assert.ok(Math.abs(Number(q.options[q.answer])-(2*1.6*1+3.2*2.5)/(2*1.6+3.2))<1e-12);
 assert.match(q.solution,/3\.0.*2\.5/);
});
