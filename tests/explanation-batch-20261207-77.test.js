const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-77.json');
const bank=require('../data/environment-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
const key={'97-05':'B','98-33':'B','99-09':'B','99-40':'B','101-37':'C','103-38':'B','104-07':'C','114-23':'D','99-04':'C','100-26':'B','98-36':'D','101-36':'A','103-20':'C','103-39':'B','105-19':'A','100-37':'C',};
test('16 題歷屆環控的官方正解、詳解和來源在三種題庫一致',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id),d=draft[id], years=require('../data/'+q.year+'-environment.json');
  const official=key[id.replace('-environment-','-')].charCodeAt(0)-65;
  for(const v of [q,years.find(x=>x.id===id),web.find(x=>x.id===id)]){
   assert.equal(v.answer,official);assert.deepEqual(v.acceptedAnswers,[official]);
   assert.equal(v.explanationStatus,'draft');assert.equal(v.explanationBatch,batch.batchId);
   assert.equal(v.solution,d.solution);assert.deepEqual(v.optionExplanations,d.optionExplanations);
   assert.equal(v.optionExplanations.length,4);assert.equal(v.explanationSources[0].url,v.sourcePdf);
   assert.equal(v.explanationSources[1].url,v.answerSource);assert.match(v.explanationSources[2].url,/^https:/);
  }
 }
});
test('風頻圖原圖及給排水題保留，文字欄去除附圖圖例與特殊符號',()=>{
 const q=(y,n)=>bank.find(x=>x.id===y+'-environment-'+n);
 assert.equal(q(99,40).options[3],'放射線的粗細程度表示風速的強弱');
 for(const [y,n] of [[99,40],[104,7],[114,23]]) {
   const d=q(y,String(n).padStart(2,'0')).diagrams[0];
   assert.equal(readFileSync(d.src).toString('ascii',8,12),'WEBP');
 }
 assert.equal(q(114,23).textStatus,'native');
 assert.equal(q(114,23).options[3],'旅館房間－油水分離器');
 assert.match(q(97,'05').solution,/1,000 ppm/);
 assert.match(q(101,37).solution,/耐久化係數/);
});
test('原創 185–192 為獨立待覆核，題源與數值一致',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-environment-'+(185+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,webItems.find(y=>y.id===x.id));
 }
 assert.equal(parseFloat(q[0].options[0]),14+(36-14)*.65);
 assert.equal(Number(q[1].options[1]),357/510);
});
