const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-78.json');
const bank=require('../data/construction-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
const key={"108-09":"C","108-24":"A","108-52":"D","109-53":"B","109-54":"B","110-20":"C","110-22":"C","110-61":"A","109-60":"B","109-61":"A","109-62":"B","110-07":"D","110-55":"B","111-02":"A","111-55":"C","111-62":"B"};
test('16 題歷屆施工的官方正解、詳解和來源在三種題庫一致',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id),d=draft[id], years=require('../data/'+q.year+'-construction.json');
  const official=key[id.replace('-construction-','-')].charCodeAt(0)-65;
  for(const v of [q,years.find(x=>x.id===id),web.find(x=>x.id===id)]){
   assert.equal(v.answer,official);assert.deepEqual(v.acceptedAnswers,[official]);
   assert.equal(v.explanationStatus,'draft');assert.equal(v.explanationBatch,batch.batchId);
   assert.equal(v.solution,d.solution);assert.deepEqual(v.optionExplanations,d.optionExplanations);
   assert.equal(v.optionExplanations.length,4);assert.equal(v.explanationSources[0].url,v.sourcePdf);
   assert.equal(v.explanationSources[1].url,v.answerSource);assert.match(v.explanationSources[2].url,/^https:/);
  }
 }
});

test('留存昇降機及梯扶手原圖，鋼筋詳解不混用間距',()=>{
 const q=id=>bank.find(x=>x.id===id);
 for (const id of ['110-construction-55','111-construction-55']) {
  const d=q(id).diagrams[0];
  assert.equal(readFileSync(d.src).toString('ascii',8,12),'WEBP');
 }
 assert.match(q('110-construction-20').solution,/25 mm.*1.25/);
 assert.match(q('110-construction-55').solution,/135 公分/);
 assert.match(q('110-construction-61').solution,/D36/);
});
test('施工原創 173–180 獨立標記待覆核，選項理由與來源齊備',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-construction-'+(173+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,webItems.find(y=>y.id===x.id));
 }
});
