const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-76.json');
const bank=require('../data/law-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/law-bank.js','utf8')+';JSON.stringify(lawBank)'));
const key={'104-19':'C','104-23':'B','105-31':'C','106-28':'D','106-31':'B','107-61':'D','107-73':'D','107-74':'D','108-45':'A','108-51':'A','109-58':'A','109-60':'C','109-61':'A','109-62':'B','111-51':'C','111-52':'A'};
test('16 題歷屆法規在三種題庫保留最終官方答案及詳解來源',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id),d=draft[id], byYear=require('../data/'+q.year+'-law.json');
  const official=key[id.replace('-law-','-')].charCodeAt(0)-65;
  for(const v of [q,byYear.find(x=>x.id===id),web.find(x=>x.id===id)]){
   assert.equal(v.answer,official);assert.deepEqual(v.acceptedAnswers,[official]);
   assert.equal(v.explanationStatus,'draft');assert.equal(v.explanationBatch,batch.batchId);
   assert.equal(v.solution,d.solution);assert.deepEqual(v.optionExplanations,d.optionExplanations);
   assert.equal(v.optionExplanations.length,4);assert.equal(v.explanationSources[0].url,v.sourcePdf);
   assert.equal(v.explanationSources[1].url,v.answerSource);assert.match(v.explanationSources[2].url,/^https:/);
  }
 }
});
test('法規詳解區分不同條次、考試版本及數字門檻',()=>{
 const get=x=>draft[x.replace('-','-law-')];
 assert.match(get('104-19').solution,/第50條.*第51條/);
 assert.match(get('104-23').solution,/第34條.*第23條/);
 assert.match(get('105-31').solution,/開業建築師.*1:200/);
 assert.match(get('108-45').solution,/第2條/);
 assert.match(get('108-51').solution,/正好一半不算超過/);
 assert.match(get('109-58').solution,/合併平均.*恰好90%/);
 assert.match(get('109-61').regulation,/第3款.*實施年限/);
 assert.match(get('111-51').solution,/114年版.*題示已完工者/);
});
test('原創 133–140 分開保留待覆核狀態與文化資產保存法條文',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 for(const [i,n] of [17,19,20,21,24,26,32,34].entries()){
  const q=data.find(x=>x.id==='original-law-'+(133+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');assert.equal(q.explanationStatus,'draft');
  assert.equal(q.answer,i%4);assert.match(q.question,new RegExp('第'+n+'條'));
  assert.equal(new URL(q.explanationSources[0].url).searchParams.get('flno'),String(n));
  assert.ok(q.solution.length>60);assert.equal(q.optionExplanations.length,4);
  assert.deepEqual(q,webItems.find(x=>x.id===q.id));
 }
});
