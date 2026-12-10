const { test }=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const expected={"102-construction-72":{"options":["部位 1、2、3、4 均應具有防火時效","部位 2 及部位 3 應具有遮煙性","部位 1 應具有防火時效性能，可以不具阻熱性","部位 4 應具有防火時效性能，可以不具阻熱性"]}};
const bank=()=>vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
test('圖面標籤不混入原卷選項：垂直豎穴防火區劃',()=>{
 for(const [id,fields] of Object.entries(expected)){
  for(const rows of [require('../data/construction-bank.json'),require('../data/'+id.split('-')[0]+'-construction.json'),bank()]){
   const q=rows.find(x=>x.id===id);assert.ok(q,id);
   assert.deepEqual(Array.from(q.options),fields.options,id);
   assert.deepEqual(Array.from(q.acceptedAnswers),[3],id);assert.equal(q.answer,3,id);assert.equal(q.manualTranscription,true,id);
   assert.match(q.diagrams[0].src,/102-72.webp$/,id);
  }
 }
});
