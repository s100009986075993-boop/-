const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const picture=['圖示 A','圖示 B','圖示 C','圖示 D'];
const cases=[
 ['100-construction-38',6,2,[[2]],{"question": "超過三十五公尺以上之建築物，考慮耐風壓性能，開口裝設平板玻璃，計算玻璃面積 A 之公式以何者為宜？（p：風壓（kgf/m²），t：玻璃板厚（mm），α：板玻璃種別係數）", "options": ["A ≤ 30α/p", "A ≤ p/30α(t+t/4)", "A ≤ 30α(t+t²/4)/p", "A ≤ p/30α(t+t²/4)"]}],
 ['103-construction-14',2,0,[[0],[1],[2],[3]],{options:['玻璃纖維','保麗龍板','纖維隔音板','岩棉']}],
 ['104-construction-33',5,0,[[0],[1],[2],[3]],{options:picture}],
 ['106-construction-29',3,1,[[1]],{options:picture}],
 ['111-construction-52',5,1,[[1],[3],[1,3]],{options:picture}],
 ['114-construction-73',12,1,[[1],[2],[1,2]],{question:"建築物之地下層開挖所造成之塌陷如圖所示，當該地屬於透水性良好的土壤，由於開挖時基地內的抽水降低水位，使得基地內外的水頭差而產生滲流現象，而後滲流水的壓力將開挖面內的土砂舉起產生堆積，並造成地面塌陷。此種現象稱為：",options:['上舉','隆起','砂湧','管湧']}],
];
test('保留原卷圖示，修正 OCR 串字不變更官方計分',()=>{
const bank=require('../data/construction-bank.json');
const view=vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
for(const [id,page,a,sets,expected] of cases){
 const annual=require('../data/'+id.split('-')[0]+'-construction.json');
 for(const records of [bank,annual,view]){
  const q=records.find(q=>q.id===id);
  assert.ok(q.manualTranscription===true,id);
  assert.deepEqual(Array.from(q.options),expected.options,id);
  if(expected.question)assert.equal(q.question,expected.question,id);
  assert.equal(q.sourcePage,page,id);assert.equal(q.answer,a,id);
  assert.deepEqual(Array.from(q.acceptedSelections,x=>Array.from(x)),sets,id);
  if(!['100-construction-38','103-construction-14'].includes(id))assert.ok(q.diagrams[0].src.endsWith(id.split('-')[0]+'-'+id.split('-')[2]+'.webp'),id);
 }
}
});
