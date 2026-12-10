const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const cases = [
 ['104-construction-65',11,0,['①平行 ②垂直 ③斜交 ④多方向','①多方向 ②斜交 ③垂直 ④平行','①垂直 ②平行 ③多方向 ④斜交','①平行 ②垂直 ③多方向 ④斜交']],
 ['105-construction-33',5,2,['基礎下方裝設橡膠隔震墊的建築物①，與一般建築物②相較，地震來襲時的搖動方式不同','③、④均為有效的隔震裝置安裝方式','如④的做法，於中間層安裝隔震裝置，不能達到良好隔震效果','隔震裝置須做適當的防火包覆']]
];
test('施工原卷的符號和參考圖號在三份題庫皆清楚且不改給分',()=>{
 const merged=require('../data/construction-bank.json');
 const view=vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
 for(const [id,page,answer,options] of cases){
  const annual=require(`../data/${id.split('-')[0]}-construction.json`);
  for(const rows of [merged,annual,view]){
   const row=rows.find(q=>q.id===id);
   assert.deepEqual(Array.from(row.options),options,id);
   assert.deepEqual(Array.from(row.acceptedAnswers),[answer],id);
   assert.equal(row.answer,answer,id);
   assert.equal(row.sourcePage,page,id);
   assert.ok(row.diagrams[0].src.endsWith(id.split('-')[0]+'-'+id.split('-')[2]+'.webp'),id);
  }
 }
});
