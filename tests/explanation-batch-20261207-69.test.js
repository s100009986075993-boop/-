const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-69.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/environment-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[1,0,0,0,3,2,2,2,0,0,3,1,1,0,2,0];
 manifest.questionIds.forEach((id,i)=>{
   const canonical=qbank.find(q=>q.id===id),d=cur[id],year=require('../data/'+canonical.year+'-environment.json');
   for(const q of [canonical,year.find(q=>q.id===id),browser.find(q=>q.id===id)]) {
     assert.equal(q.answer,expected[i]); assert.deepEqual(q.acceptedAnswers,[q.answer]);
     assert.equal(q.explanationBatch,manifest.batchId); assert.equal(q.explanationStatus,'draft');
     assert.equal(q.explanationSummary,d.explanationSummary); assert.equal(q.solution,d.solution);
     assert.deepEqual(q.optionExplanations,d.optionExplanations);
     assert.equal(q.explanationSources[0].url,q.sourcePdf); assert.equal(q.explanationSources[1].url,q.answerSource);
   }
 });
});
test('環控八題保留來源與草稿，需量費與熱阻獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-environment-'+(169+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }
 const demand=all.find(q=>q.id==='original-environment-169');
 assert.equal(Number(demand.options[demand.answer].replace(/[^0-9]/g,'')),(180-Math.max(160,170))*220);
 const q=qbank.find(q=>q.id==='101-environment-30');
 const u=cm=>1/(0.043+0.143+(cm/100)/0.028);
 assert.ok(u(2)>1 && u(2.5)<1);
 assert.match(q.solution,/2\.2792/);
});
test('翼牆圖與熱阻輸入在作答前可讀，原答案仍不靠附圖洩露',()=>{
 for (const [id,page,asset,alt] of [
  ['100-environment-04',1,'100-04',/圖 A 至 D/],
  ['101-environment-30',3,'101-30',/0\.028/],
 ]) {
  const {sourcePage,diagrams}=qbank.find(q=>q.id===id);
  assert.equal(sourcePage,page);
  assert.equal(diagrams.length,1);
  const [{src,alt:label,kind}]=diagrams;
  assert.equal(kind,'question-supplement');
  assert.equal(src,'assets/native-environment/'+asset+'.webp');
  assert.match(label,alt);
  const img=readFileSync(src);
  assert.equal(img.toString('ascii',8,12),'WEBP');
  assert.ok(img.length>5000);
 }
});
test('三題原卷轉錄修正不改答序，作答時能讀出選項',()=>{
 const byid=id=>qbank.find(q=>q.id===id);
 assert.match(byid('97-environment-19').question,/室外熱環境條件亦相同/);
 assert.equal(byid('97-environment-19').options[2],'（乙）和（丙）之熱傳透率相等');
 assert.match(byid('99-environment-39').options[3],/材料使用$/);
 assert.deepEqual(byid('101-environment-20').options,['4＞2＞3＞1','4＞3＞2＞1','2＞3＞4＞1','4＞2＞1＞3']);
});
