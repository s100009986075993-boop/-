const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-50.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,1,3,1,2,2,2,0,0,2,1,3,0,2,0,0];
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
 const o=require('../data/original-bank.json').filter(q=>q.slug==='construction'&&q.questionNo>=117&&q.questionNo<=124);
 assert.deepEqual(o.map(q=>q.answer),[0,1,2,3,0,1,2,3]);
 const f=360*.25; assert.equal(o[0].options[0],`水泥${360-f} kg、飛灰${f} kg，水膠比${162/360}`);
 assert.equal(o[1].options[1],`中心溫度合格，但中心與表面溫差超限${66-41-20}°C。`);
 const lift=cur['103-environment-11']; assert.match(lift.solution,/現行第115條仍保留/); assert.doesNotMatch(lift.solution,/未保留/);

});
