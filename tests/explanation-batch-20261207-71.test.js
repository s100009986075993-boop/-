const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-71.json');
const cur=require('../data/curated-explanations.json'), qbank=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
test('本批十六題的歷屆原卷答案、詳解與各種題庫版本一致',()=>{
 assert.equal(manifest.count,16);
 assert.equal(new Set(manifest.questionIds).size,16);
 const expected=[2,1,2,3,1,3,1,1,0,2,2,1,0,3,1,2];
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
});
test('結構八題保留來源與草稿，四題算式獨立複算',()=>{
 const all=require('../data/original-bank.json');
 for(let i=0;i<8;i++){
  const q=all.find(q=>q.id==='original-structure-'+(173+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
  assert.equal(q.explanationStatus,'draft');assert.equal(q.answer,i%4);
  assert.equal(q.optionExplanations.length,4);
  assert.match(q.explanationSources[0].url,/^https:/)
 }
 const [flow,stagger,area,water]=[173,174,175,176].map(n=>all.find(q=>q.id==='original-structure-'+n));
 assert.equal(parseFloat(flow.options[flow.answer]),80000*120000/60000000*150/2/1000);
 assert.match(stagger.options[stagger.answer],new RegExp(Math.min((180-22)*10,(180-2*22+40**2/(4*50))*10).toLocaleString('en-US')));
 assert.equal(parseFloat(area.options[area.answer].replace('＋','')),(2*120/2-1*60/2)/30000);
 assert.match(water.options[water.answer],new RegExp((130-40)+'、'+(130-115)));
});
test('八題桁架、梁與構架圖留在作答頁，檔案可讀',()=>{
 for (const id of ['107-structure-06','107-structure-08','107-structure-10','109-structure-01','109-structure-09','109-structure-16','109-structure-32','109-structure-34']) {
  const q=qbank.find(q=>q.id===id);
  assert.ok(q.diagrams.length>0);
  const pic=readFileSync(q.diagrams[0].src);
  assert.equal(pic.toString('ascii',8,12),'WEBP');
  assert.ok(pic.length>2500);
 }
});
test('修正掃描卷公式、圖序與選項文字，不改正解索引',()=>{
 const get=id=>qbank.find(q=>q.id===id);
 assert.match(get('98-structure-06').question,/繪於壓力側/);
 assert.equal(get('98-structure-23').options[2],'M₃＝M₁(P₁/P)＋M₂(P₂/P)');
 assert.equal(get('99-structure-03').options[1],'M₁＋M₂/2');
 assert.deepEqual(get('106-structure-28').options,['2√2','4√2','3√2','√2']);
 assert.match(get('109-structure-32').question,/\(π\/L\)²/);
});
