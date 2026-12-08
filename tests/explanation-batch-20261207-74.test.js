const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-74.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[3,1,1,2,3,3,1,3,1,1,1,1,3,2,3,2];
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
test('施工八題保留來源與草稿，四題算式獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-construction-'+(165+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }

 const qid=n=>all.find(q=>q.id==='original-construction-'+n);
 const option=n=>qid(n).options[qid(n).answer];
 assert.equal(parseFloat(option(165)),24*3**2/2); assert.match(option(165),/1\.00 m/);
 assert.ok(Math.abs(parseFloat(option(166))-100*(1-2.352/2.450))<1e-10);
 assert.equal(parseFloat(option(167)),178-24);
 assert.match(option(168),new RegExp((120-108)/120*100+'%'));
});
test('附錄通行圖確實保留，木材材積按台制獨立驗算',()=>{
 const q=qbank.find(q=>q.id==='112-construction-59');
 assert.equal(q.diagrams[0].src,'assets/native-construction/112-59.webp');
 assert.equal(readFileSync(q.diagrams[0].src).toString('ascii',8,12),'WEBP');
 const wood=qbank.find(q=>q.id==='111-construction-45');
 assert.ok(Math.abs(Number(wood.options[wood.answer])-5*(3/10)*0.6)<1e-12);
});
