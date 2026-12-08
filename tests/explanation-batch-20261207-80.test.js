const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-80.json');
const bank=require('../data/law-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/law-bank.js','utf8')+';JSON.stringify(lawBank)'));
const key={"106-55":"A","106-56":"A","107-17":"A","107-19":"D","107-56":"B","109-32":"B","109-33":"A","109-36":"A","99-64":"D","100-56":"A","101-58":"A","105-54":"B","107-16":"C","108-64":"D","109-70":"C","111-65":"C"};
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

test('法規詳解保留施行時點、官方來源及處分構成差異',()=>{
 for(const id of batch.questionIds) {
  const q=bank.find(x=>x.id===id);
  assert.match(q.regulation,new RegExp('民國'+q.year+'年考題'));
  assert.ok(q.explanationSources.some(o=>new URL(o.url.startsWith('https:')?o.url:'https://example.org').hostname==='law.moj.gov.tw'));
 }
 assert.match(draft['106-law-56'].solution,/第52至55條/);
 assert.match(draft['107-law-56'].solution,/第27條.*第46條第2款/);
 assert.match(draft['109-law-32'].solution,/第2項.*職務行為/);
 assert.match(draft['111-law-65'].solution,/資本額十倍/);
});
test('原創 141–148 消防法單獨待覆核，條文與題意一致',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 for(const [i,n] of [6,7,9,10,11,12,13,'13-1'].entries()){
  const q=data.find(x=>x.id==='original-law-'+(141+i));
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');assert.equal(q.explanationStatus,'draft');
  assert.equal(q.answer,i%4);assert.match(q.question,new RegExp('第'+String(n).replace('-1','條之1')+(n==='13-1'?'':'條')));
  const src=new URL(q.explanationSources[0].url);
  assert.equal(src.hostname,'law.moj.gov.tw');assert.equal(src.searchParams.get('pcode'),'D0120001');assert.equal(src.searchParams.get('flno'),String(n));
  assert.ok(q.solution.length>60);assert.equal(q.optionExplanations.length,4);
  assert.deepEqual(q,webItems.find(x=>x.id===q.id));
 }
});
