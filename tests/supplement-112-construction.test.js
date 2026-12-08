const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const year=require('../data/112-construction.json'), canonical=require('../data/construction-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/construction-bank.js','utf8')+';JSON.stringify(constructionBank)'));
test('兩道印有題表的112年構造施工題，在三種題庫都附原表且保持官方答案',()=>{
 for(const [n,a,alt] of [[79,1,/作業.*前置/],[80,2,/單價分析/]]) {
  const id='112-construction-'+n,path='assets/native-construction/112-'+n+'.webp';
  for(const bank of [year,canonical,browser]){
   const q=bank.find(x=>x.id===id);
   assert.equal(q.sourcePage,10);assert.equal(q.answer,a);assert.deepEqual(q.acceptedAnswers,[a]);
   assert.equal(q.diagrams.length,1);
   assert.equal(q.diagrams[0].src,path);
   assert.equal(q.diagrams[0].kind,'question-supplement');
   assert.match(q.diagrams[0].alt,alt);
  }
  const image=readFileSync(path);assert.equal(image.toString('ascii',8,12),'WEBP');assert(image.length>1000);
 }
});
