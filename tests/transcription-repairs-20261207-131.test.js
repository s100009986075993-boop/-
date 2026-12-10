const {test}=require('node:test');
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const cases=[
 ['100-construction-36',6,3,['構件①③','構件②③','構件④⑤','構件⑤⑥']],
 ['105-construction-64',9,2,['圖示 A','圖示 B','圖示 C','圖示 D']],
 ["100-construction-28",4,3,["①","②","③","④"]],
 ["99-construction-80",8,1,["①③","②③","②④","①④"]],
 ["103-construction-80",12,1,["②移至現地之中喬木　③現地保留之大喬木　④地被植物　⑤蔓籐植物","①移至現地之中喬木　③中灌木　④地被植物　⑤蔓籐植物","①移至現地之中喬木　②現地保留之大喬木　④蔓籐植物　⑤地被植物","②移至現地之中喬木　③中灌木　④地被植物　⑤蔓籐植物"]],
 ["104-construction-64",11,2,["①室內消防栓箱　②室外消防栓箱　③懸吊自動滅火器　④手提滅火器","①室內消防栓箱　②室外消防栓箱　③懸吊自動滅火器　⑤水霧頭","①室外消防栓箱　②室內消防栓箱　③水霧頭　④手提滅火器","①室外消防栓箱　②室內消防栓箱　④手提滅火器　⑤水霧頭"]]
];
test('原卷工程圖示與選項標號保真',()=>{
 const bank=require('../data/construction-bank.json');
 const view=vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
 for(const [id,page,key,opts] of cases)for(const rows of [bank,view,require('../data/'+id.split('-')[0]+'-construction.json')]){
  const q=rows.find(x=>x.id===id);assert.deepEqual(Array.from(q.options),opts,id);
  assert.equal(q.sourcePage,page,id);assert.equal(q.answer,key,id);
  assert.deepEqual(Array.from(q.acceptedAnswers),[key],id);assert.equal(q.manualTranscription,true,id);
  assert.ok(q.diagrams[0].src.endsWith(id.split('-')[0]+'-'+id.split('-')[2]+'.webp'),id);
 }
});
