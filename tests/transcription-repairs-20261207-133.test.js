const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
test('斗砌牆：選項 B 的三個圈號與原卷圖一致，官方答案不變',()=>{
 const id='105-construction-22';
 const browser=vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
 for(const bank of [require('../data/construction-bank.json'),require('../data/105-construction.json'),browser]){
  const q=bank.find(x=>x.id===id);assert.ok(q);
  assert.equal(q.options[1],'其構築方式各地做法不盡相同，②④⑤是照片案例可能的做法');
  assert.equal(q.answer,3);assert.deepEqual(Array.from(q.acceptedSelections,s=>Array.from(s)),[[3]]);
  assert.equal(q.manualTranscription,true);assert.match(q.diagrams[0].src,/105-22\.webp$/);
 }
});
