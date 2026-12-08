const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-79.json');
const bank=require('../data/structure-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
const key={"97-02":"D","98-10":"B","98-35":"A","101-39":"A","102-03":"A","104-19":"B","105-05":"A","105-23":"D","102-11":"B","102-13":"A","102-14":"B","102-26":"D","102-27":"D","103-25":"D","102-31":"D","106-29":"C"};
test('16 題歷屆結構的官方正解、詳解和來源在三種題庫一致',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id),d=draft[id], years=require('../data/'+q.year+'-structure.json');
  const official=key[id.replace('-structure-','-')].charCodeAt(0)-65;
  for(const v of [q,years.find(x=>x.id===id),web.find(x=>x.id===id)]){
   assert.equal(v.answer,official);assert.deepEqual(v.acceptedAnswers,[official]);
   assert.equal(v.explanationStatus,'draft');assert.equal(v.explanationBatch,batch.batchId);
   assert.equal(v.solution,d.solution);assert.deepEqual(v.optionExplanations,d.optionExplanations);
   assert.equal(v.optionExplanations.length,4);assert.equal(v.explanationSources[0].url,v.sourcePdf);
   assert.equal(v.explanationSources[1].url,v.answerSource);assert.match(v.explanationSources[2].url,/^https:/);
  }
 }
});


test('結構圖不變，三道選項修復與公式對應原件',()=>{
 const q=id=>bank.find(x=>x.id===id);
 for(const id of batch.questionIds){
  const {src}=q(id).diagrams[0];assert.equal(readFileSync(src).toString('ascii',8,12),'WEBP');
 }
 assert.deepEqual(q('98-structure-10').options,['圖示 A','圖示 B','圖示 C','圖示 D']);
 assert.deepEqual(q('98-structure-35').options,['0','4','4.8','6.4']);
 assert.deepEqual(q('106-structure-29').options,['36','12','24','30']);
 assert.match(q('102-structure-26').solution,/PL\/6/);
 assert.match(q('104-structure-19').solution,/32 kN/);
 assert.match(q('105-structure-23').solution,/5 kN/);
});
test('結構原創 189–196 為待覆核，五個計算結果與選項一致',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-structure-'+(189+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,webItems.find(y=>y.id===x.id));
 }
 assert.equal(parseFloat(q[0].options[0]),Number(Math.sqrt(12).toFixed(2)));
 assert.equal(parseFloat(q[1].options[1]),Number((.625*50*5*(1/100000+1/200000)*1000).toFixed(3)));
 assert.deepEqual(q[2].options[2].match(/[0-9]/g).map(Number),[150/30,(165-135)/(35-25)]);
 assert.equal(parseFloat(q[3].options[3]),3*.25/.15);
 assert.equal(parseFloat(q[6].options[2]),160*(4/8)**2);
});
