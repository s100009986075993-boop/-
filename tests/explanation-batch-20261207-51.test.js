const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-51.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,3,3,1,1,3,3,2,0,1,3,2,2,0,3,3];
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
 const o=require('../data/original-bank.json').filter(q=>q.slug==='structure'&&q.questionNo>=133&&q.questionNo<=140);
 assert.deepEqual(o.map(q=>q.answer),[0,1,2,3,0,1,2,3]);
 const area=Math.round(2*120*6/Math.sqrt(2)); assert.equal(o[0].options[0],area.toLocaleString('en-US')+' mm²');
 assert.equal(o[1].options[1], (1000*600*.03**2/2).toFixed(0)+' J');
 assert.equal(o[2].options[2],(40000/(Math.PI*10**2)).toFixed(1)+' MPa');

});
