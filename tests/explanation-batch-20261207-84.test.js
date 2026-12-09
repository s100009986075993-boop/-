const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-84.json');
const bank=require('../data/law-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/law-bank.js','utf8')+';JSON.stringify(lawBank)'));
const key={"102-23":"B","103-20":"A","110-02":"D","110-04":"B","111-13":"C","111-16":"C","112-16":"D","112-61":"D","97-16":"C","97-65":"C","99-67":"C","101-42":"C","109-57":"C","110-41":"B","111-48":"A","112-44":"D"};
test('16 題歷屆法規保留官方答案與提問，法規詳解及來源一致',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id), d=draft[id], year=require('../data/'+q.year+'-law.json');
  const official=key[id.replace('-law-','-')].charCodeAt(0)-65;
  for(const v of [q,year.find(x=>x.id===id),web.find(x=>x.id===id)]){
   assert.equal(v.answer,official);assert.deepEqual(v.acceptedAnswers,[official]);
   assert.equal(v.explanationStatus,'draft');assert.equal(v.explanationBatch,batch.batchId);
   assert.equal(v.solution,d.solution);assert.deepEqual(v.optionExplanations,d.optionExplanations);
   assert.equal(v.optionExplanations.length,4);assert.equal(v.explanationSources[0].url,v.sourcePdf);
   assert.equal(v.explanationSources[1].url,v.answerSource);
   assert.ok(v.explanationSources.some(s=>s.url.startsWith('https://law.moj.gov.tw/')));
  }
 }
 const caveat=bank.find(x=>x.id==='112-law-16');
 assert.match(caveat.question,/31 條/);assert.match(caveat.solution,/第30條/);
});
test('公寓法規原創 149–156 留在獨立原創銀行、待覆核且條文可追溯',()=>{
 const data=require('../data/original-bank.json');
 const inBrowser=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const clause=['9','14','15','17','22','37','43','59-1'];
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-law-'+(149+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 q.forEach((x,i)=>{
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);
  assert.equal(new URL(x.explanationSources[0].url).searchParams.get('flno'),clause[i]);
  assert.equal(bank.some(y=>y.id===x.id),false);
  assert.deepEqual(x,inBrowser.find(y=>y.id===x.id));
 });
});
