const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const batch=require('../data/explanation-batch-20261207-82.json');
const bank=require('../data/construction-bank.json'),draft=require('../data/curated-explanations.json');
const web=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
const key={"103-17":"C","103-74":"D","104-69":"B","105-67":"B","105-69":"D","105-80":"B","106-71":"B","106-72":"D","110-62":"C","110-73":"B","110-74":"B","111-11":"D","111-38":"D","111-60":"A","111-74":"A","112-58":"C"};
test('16 題歷屆施工的官方正解、詳解和來源在三種題庫一致',()=>{
 assert.equal(batch.count,16);assert.equal(new Set(batch.questionIds).size,16);
 for(const id of batch.questionIds){
  const q=bank.find(x=>x.id===id),d=draft[id], years=require('../data/'+q.year+'-construction.json');
  const official=key[id.replace('-construction-','-')].charCodeAt(0)-65;
  for(const v of [q,years.find(x=>x.id===id),web.find(x=>x.id===id)]){
   assert.equal(v.answer,official);assert.deepEqual(v.acceptedAnswers,[official]);
   assert.equal(v.explanationStatus,'draft');assert.equal(v.explanationBatch,batch.batchId);
   assert.equal(v.solution,d.solution);assert.deepEqual(v.optionExplanations,d.optionExplanations);
   assert.equal(v.optionExplanations.length,4);assert.equal(v.explanationSources[0].url,v.sourcePdf);
   assert.equal(v.explanationSources[1].url,v.answerSource);assert.match(v.explanationSources[2].url,/^https:/);
  }
 }
});


test('施工詳解保留衝擊音原圖、原卷用字及程序責任',()=>{
 const q=id=>bank.find(x=>x.id===id);
 const d=q('112-construction-58').diagrams[0];
 assert.equal(readFileSync(d.src).toString('ascii',8,12),'WEBP');
 assert.match(q('112-construction-58').solution,/0.5 cm.*60 kg/);
 assert.equal(q('111-construction-74').options[0],'建照執照之申請');
 assert.match(q('111-construction-74').solution,/指法定名稱「建造執照」/);
 assert.match(q('105-construction-69').solution,/200 mm.*100 mm/);
});
test('施工原創 181–188 獨立待覆核，來源與算式一致',()=>{
 const data=require('../data/original-bank.json');
 const webItems=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>data.find(x=>x.id==='original-construction-'+(181+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.reviewStatus,'unreviewed');assert.equal(x.explanationStatus,'draft');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,webItems.find(y=>y.id===x.id));
 }
 assert.deepEqual(q[0].options[0].match(/\d+/g).map(Number),[600*(1+.05),180-600*(.05-.01)]);
 assert.match(q[1].options[1].replace(/\s+/g,""),new RegExp('第'+Math.max(4+5,4+3+1)+'天'));
});
