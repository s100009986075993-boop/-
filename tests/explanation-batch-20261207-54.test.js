const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-54.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[3,3,2,0,2,1,2,3,2,0,0,3,3,0,1,2];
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
test('新原創維持獨立草稿及核對三種計算',()=>{
 const all=require('../data/original-bank.json');
 const [earth,path,evm]=Array.from({length:8},(_,i)=>{
   const q=all.find(q=>q.id==='original-construction-'+(125+i));
   assert.equal(q.reviewStatus,'unreviewed');
   assert.equal(q.optionExplanations.length,4);
   assert.ok(q.optionExplanations[q.answer].startsWith('正確：'));
   return q.options[q.answer];
 });
 assert.equal(earth,Math.ceil(384*1.20/10)+' 趟');
 assert.equal(path,`總 ${11-3-4} 天、自由 ${4-4} 天`);
 assert.equal(evm,`CPI ${(72/90).toFixed(2)}、SPI ${(72/80).toFixed(2)}，成本效率偏低且進度落後。`);
 assert.equal(qbank.find(q=>q.id==='112-construction-50').originalAnswer,'C');
 assert.equal(qbank.find(q=>q.id==='112-construction-50').answer,1);
});
