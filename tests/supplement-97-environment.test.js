const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const year=require('../data/97-environment.json'), canonical=require('../data/environment-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)'));
test('97年環控第22題，在三種題庫都附原卷換氣計算條件且保持官方答案',()=>{
 for(const [n,a,alt] of [[22,1,/2000.*100.*均勻混合/]]) {
  const id='97-environment-'+n,path='assets/native-environment/97-'+n+'.webp';
  for(const bank of [year,canonical,browser]){
   const q=bank.find(x=>x.id===id);
   assert.equal(q.sourcePage,3);assert.equal(q.answer,a);assert.deepEqual(q.acceptedAnswers,[a]);
   assert.equal(q.diagrams.length,1);
   assert.equal(q.diagrams[0].src,path);
   assert.equal(q.diagrams[0].kind,'question-supplement');
   assert.match(q.diagrams[0].alt,alt);
  }
  const image=readFileSync(path);assert.equal(image.toString('ascii',8,12),'WEBP');assert(image.length>1000);
 }
});
