const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'),{runInNewContext}=require('node:vm');
const {isCorrect}=require('../study');
const b=require('../data/explanation-batch-20261207-85.json');
const env=require('../data/environment-bank.json'),con=require('../data/construction-bank.json');
const bank=[...env,...con], curated=require('../data/curated-explanations.json');
const web=(s,v)=>JSON.parse(runInNewContext(readFileSync('data/'+s+'-bank.js','utf8')+';JSON.stringify('+v+')'));
const live=[...web('environment','environmentBank'),...web('construction','constructionBank')];
const key={'98-environment-01':1,'98-environment-16':1,'104-environment-28':0,'105-environment-03':2,'113-environment-21':3,'97-environment-30':0,'97-environment-15':0,'110-construction-35':0,'110-construction-50':2,'110-construction-52':2,'112-construction-57':1};
test('環控與施工十一題詳解可追溯且三種資料一致',()=>{
 assert.equal(b.count,11);assert.deepEqual(new Set(b.questionIds),new Set(Object.keys(key)));
 for(const id of b.questionIds){
  const q=bank.find(x=>x.id===id);const s=id.split('-').slice(0,2).join('-');
  for(const item of [q,require('../data/'+s+'.json').find(x=>x.id===id),live.find(x=>x.id===id)]){
   assert.equal(item.answer,key[id]);assert.equal(item.solution,curated[id].solution);
   assert.equal(item.optionExplanations.length,4);assert.equal(item.explanationBatch,b.batchId);
   assert.equal(item.explanationSources[0].url,item.sourcePdf);assert.equal(item.explanationSources[1].url,item.answerSource);
  }
 }
});
test('98-16、104-28歷屆更正保留原給分組合，題圖和轉錄可讀',()=>{
 for(const [id,sets] of [['98-environment-16',[[1],[2]]],['104-environment-28',[[0],[1],[0,1]]]]){
   const q=env.find(x=>x.id===id);assert.deepEqual(q.acceptedSelections,sets);
   for(let mask=0;mask<16;mask++){let picks=[0,1,2,3].filter(i=>mask&(1<<i));
    assert.equal(isCorrect(q,picks),sets.some(s=>String(s)===String(picks)));
   }
 }
 const q=env.find(x=>x.id==='105-environment-03');
 assert.equal(q.options[q.answer],'③＞①＞②＞④');assert.equal(readFileSync(q.diagrams[0].src).toString('ascii',8,12),'WEBP');
 assert.match(env.find(x=>x.id==='97-environment-30').solution,/W\/m²/);
 assert.equal(env.find(x=>x.id==='113-environment-21').textStatus,'native');
});
test('環控原創201–208獨立待覆核、解析及算值一致',()=>{
 const ob=require('../data/original-bank.json');const shadow=web('original','originalBank');
 const items=Array.from({length:8},(_,i)=>ob.find(x=>x.id==='original-environment-'+(201+i)));
 assert.deepEqual(items.map(q=>q.answer),[0,1,2,3,0,1,2,3]);
 for(const q of items){
  assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');assert.equal(q.optionExplanations.length,4);assert.deepEqual(q,shadow.find(x=>x.id===q.id));assert.equal(bank.some(x=>x.id===q.id),false);
 }
 assert.match(items[0].options[0],new RegExp(Math.round(10*Math.log10(4))+' dB'));
 assert.equal(parseFloat(items[1].options[1]),15+8*(.5**2));
 assert.equal(parseFloat(items[2].options[2]),1.5*(20/60)*240*125/1000);
 assert.equal(parseFloat(items[3].options[3].normalize("NFKC")),Math.round(10*Math.log10(8/4)));
});
