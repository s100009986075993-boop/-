const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const year=require('../data/104-structure.json'), canonical=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
test('104年結構第27題，在三種題庫都附共用梁圖且保持官方答案',()=>{
 for(const [n,a,alt] of [[27,1,/共用簡支梁/]]) {
  const id='104-structure-'+n,path='assets/native-structure/104-'+n+'.webp';
  for(const bank of [year,canonical,browser]){
   const q=bank.find(x=>x.id===id);
   assert.equal(q.sourcePage,6);assert.equal(q.answer,a);assert.deepEqual(q.acceptedAnswers,[a]);
   assert.equal(q.diagrams.length,1);
   assert.equal(q.diagrams[0].src,path);
   assert.equal(q.diagrams[0].kind,'question-supplement');
   assert.match(q.diagrams[0].alt,alt);
  }
  const image=readFileSync(path);assert.equal(image.toString('ascii',8,12),'WEBP');assert(image.length>1000);
 }
});
