const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-81.json');
const bank=require('../data/environment-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
const key={"97-01":"A","97-11":"D","99-30":"B","99-38":"B","100-33":"C","103-30":"B","106-26":"A","107-38":"B","98-15":"C","99-27":"C","99-33":"A","104-24":"B"};
test('12 題歷屆環控的官方正解、詳解和來源在三種題庫一致',()=>{
 assert.equal(batch.count,12);assert.equal(new Set(batch.questionIds).size,12);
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

test('歷屆環控保留原卷單位及版本，解析另行說明',()=>{
 const q=(y,n)=>bank.find(x=>x.id===y+'-environment-'+n);
 assert.match(q(97,'01').options[0],/kg\/m²/);
 assert.match(q(97,'01').solution,/1.7 kgf\/cm²/);
 assert.match(q(97,'11').solution,/90 公分.*80 公分/);
 assert.match(q(104,24).solution,/民國110年/);
 assert.match(q(107,38).solution,/2016 年版/);
});
test('環控原創 193–200 待覆核，來源與三個數值核對',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-environment-'+(193+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,webItems.find(y=>y.id===x.id));
 }
 assert.match(q[0].options[0],new RegExp((12.4*.97-10).toFixed(2)));
 assert.equal(parseFloat(q[3].options[3]),74-3*Math.log2(80/20));
 assert.match(q[7].options[3],new RegExp(String(89+32-95-22)));
});
