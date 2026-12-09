const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-83.json');
const bank=require('../data/structure-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
const key={"98-19":"A","98-39":"A","101-20":"C","103-08":"A","103-30":"D","104-38":"D","105-22":"B","106-21":"D","97-20":"D","98-13":"D","99-07":"D","99-15":"A","103-31":"B","104-22":"C","104-31":"C","105-29":"A"};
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



test('保留歷屆結構圖，與原圖校訂的選項及數學式一致',()=>{
 const q=id=>bank.find(x=>x.id===id);
 for(const id of batch.questionIds){
  assert.equal(q(id).textStatus,'native');
  const {src}=q(id).diagrams[0];
  assert.equal(readFileSync(src).toString('ascii',8,12),'WEBP');
 }
 const fixes={"98-structure-19":{"question":"下圖所示桿件，自由端 a 點受 2P 力作用，a 點垂直向下伸長量為 δₐᵥ＝KPL/(AE)，試問 K 值為何？","options":["4/3","1","2/3","1/3"]},"98-structure-39":{"options":["20","20√2","40","40√2"]},"98-structure-13":{"question":"一頂端為定向支承之梁，若於頂部產生 Δ＝1 位移所需之底部固端彎矩為 M₁，如圖①所示，當一切條件不變惟梁長度倍增 2L 如圖②所示，則其對應之底部固端彎矩為：","options":["2M₁","4M₁","M₁/2","M₁/4"]},"99-structure-07":{"options":["Δ","2Δ","4Δ","8Δ"]},"103-structure-31":{"options":["9EI_c/H³","15EI_c/H³","18EI_c/H³","24EI_c/H³"]},"104-structure-22":{"question":"下圖構架中，A 點為固定端，C 點為輥支承（roller），若 B 點無法傳遞軸力（見下圖）時，則 A 點之彎矩為："},"104-structure-31":{"question":"下圖構架中，A 點為固定端，C 點為輥支承（roller），若 B 點構造無法傳遞彎矩，則 C 點之垂直反力為："},"105-structure-29":{"options":["M_A＝4Pℓ/9（逆針向）、M_D＝16Pℓ/9（逆針向）","M_A＝4Pℓ/9（逆針向）、M_D＝16Pℓ/9（順針向）","M_A＝2Pℓ/9（順針向）、M_D＝10Pℓ/9（逆針向）","M_A＝5Pℓ/9（順針向）、M_D＝16Pℓ/9（逆針向）"]},"106-structure-21":{"options":["ac 和 ce","ad 和 bd","ad 和 be","ae 和 ce"]}};
 for(const [id,fields] of Object.entries(fixes)) {
  for(const [key,value] of Object.entries(fields)) assert.deepEqual(q(id)[key],value);
 }
 assert.match(q('105-structure-22').solution,/AB 沒有軸向長度改變/);
 assert.match(q('104-structure-22').solution,/順時針 5L/);
});
test('結構原創 197–204 獨立待覆核，核對五個計算',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-structure-'+(197+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,webItems.find(y=>y.id===x.id));
 }
 const md=-40*20/(20+30);
 assert.equal(q[0].options[0],'−'+Math.abs(md)+'、−'+Math.abs(md/2)+' kN·m');
 assert.equal(parseFloat(q[1].options[1]),.30*25*4*2);
 assert.equal(Number(q[4].options[0]),1/(2*.05));
 assert.equal(Number(q[5].options[1]),250000/1e6+300000/500000);
 assert.ok(q[6].options[2].includes('＋'+(32+6)));
});
