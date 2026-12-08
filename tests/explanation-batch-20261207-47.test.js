const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-47.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[0,0,0,0,1,0,3,1,3,0,0,2,2,1,1,3];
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
 const orig=require('../data/original-bank.json').filter(q=>q.slug==='structure'&&q.questionNo>=125&&q.questionNo<=132);
 assert.deepEqual(orig.map(q=>q.answer),[0,1,2,3,0,1,2,3]);
 assert.ok(orig.every(q=>q.explanationStatus==='draft'&&q.reviewStatus==='unreviewed'&&q.optionExplanations.length===4));
 const values=[2*600/(2*3*(1.5-1)), +(Math.log(10/5)/2).toFixed(3), -(200/200000)*.3*40];
 assert.equal(orig[0].options[0], values[0]+' kPa');
 assert.equal(orig[1].options[1], values[1].toFixed(3));
 assert.equal(orig[2].options[2], '−'+Math.abs(values[2]).toFixed(3)+' mm');

});
