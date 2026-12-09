const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'),{runInNewContext}=require('node:vm');
const {isCorrect}=require('../study');
const batch=require('../data/explanation-batch-20261207-86.json');
const bank=require('../data/construction-bank.json'),curated=require('../data/curated-explanations.json');
const web=(s,v)=>JSON.parse(runInNewContext(readFileSync('data/'+s+'-bank.js','utf8')+';JSON.stringify('+v+')'));
const inBrowser=web('construction','constructionBank');
const key={'111-03':'C','111-05':'C','111-16':'D','111-26':'A','111-44':'D','111-49':'D','111-66':'C','111-68':'D','111-43':'D','111-57':'B','111-70':'D','112-05':'B','112-06':'B','112-36':'C','112-47':'D','112-52':'C'};
test('構造施工新增16題，正解與原卷來源在三種題庫一致',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id);const years=require('../data/'+q.year+'-construction.json');
  const a=key[id.replace('-construction-','-')].charCodeAt(0)-65;
  for(const x of [q,inBrowser.find(x=>x.id===id),years.find(x=>x.id===id)]){
   assert.equal(x.answer,a);assert.deepEqual(x.acceptedSelections,[[a]]);assert.ok(isCorrect(x,[a]));
   assert.equal(x.solution,curated[id].solution);assert.equal(x.optionExplanations.length,4);
   assert.equal(x.explanationStatus,'draft');assert.equal(x.explanationBatch,batch.batchId);
   assert.equal(x.explanationSources[0].url,x.sourcePdf);assert.equal(x.explanationSources[1].url,x.answerSource);
   assert.ok(x.explanationSources.slice(2).every(s=>s.url.startsWith('https://')));
  }
 }
});
test('施工原創189–196保持待覆核、逐項解釋及獨立計分',()=>{
 const ob=require('../data/original-bank.json');const shadow=web('original','originalBank');
 const items=Array.from({length:8},(_,i)=>ob.find(x=>x.id==='original-construction-'+(189+i)));
 assert.deepEqual(items.map(q=>q.answer),[0,1,2,3,0,1,2,3]);
 assert.equal(parseFloat(items[1].options[1]),0.24*2400/0.60);
 const start=Math.max(3,5),finish=Math.max(10,start+6);
 assert.equal(items[4].options[0],`乙第${start}天、整體第${finish}天`);
 for(const q of items){
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');assert.equal(q.optionExplanations.length,4);
  assert.ok(q.explanationSources.length&&q.explanationSources.every(s=>s.url.startsWith('https://')));
  assert.deepEqual(q,shadow.find(x=>x.id===q.id));assert.equal(bank.some(x=>x.id===q.id),false);
 }
});
