const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {combinationStatements,isCorrect}=require('../study');
const fixes=require('../data/combination-transcription-fixes.json');
test('165題組合題完整保留原題分項，年度、整合JSON與瀏覽器資料一致',()=>{
 assert.equal(Object.keys(fixes).length,165);
 for(const [slug,variable] of [['structure','officialBank'],['environment','environmentBank'],['law','lawBank'],['construction','constructionBank']]){
  const bank=require(`../data/${slug}-bank.json`);
  const browserBank=vm.runInNewContext(fs.readFileSync(`data/${slug}-bank.js`,'utf8')+`;${variable}`);
  for(const [id,fix] of Object.entries(fixes)){
   const q=bank.find(q=>q.id===id);if(!q)continue;
   assert.equal(q.question,fix.question,id);
   assert.equal(browserBank.find(q=>q.id===id).question,q.question,id);
   assert.equal(require(`../data/${id.split('-')[0]}-${slug}.json`).find(q=>q.id===id).question,q.question,id);
   for(const option of q.options){
    const markers=option.match(/[①-⑳]/g)||[];
    assert.ok(markers.length,id);
    const statements=combinationStatements(q,option);
    assert.equal(statements.length,markers.length,id);
    statements.forEach(statement=>assert.ok(statement.length>=3,id));
   }
  }
 }
});
test('分項對照保留順序且不把組合題變成多選題',()=>{
 const q=require('../data/97-construction.json').find(q=>q.id==='97-construction-39');
 assert.deepEqual(combinationStatements(q,q.options[1]),['① 高壓水泥磚','③ 泡沫混凝土','② 五皮柏油油毛氈','④ 結構混凝土']);
 assert.ok(isCorrect(q,q.answer));assert.equal(isCorrect(q,[0,1,2,3]),false);
 assert.deepEqual(combinationStatements({question:'一般單選題'},'①②'),[]);
});

test('新增149題原卷圈號與分項修復可重建，含六題圖解選項',()=>{
 const repair=require('../data/combination-repair-20261103.json');const graphics=require('../data/combination-graphic-fixes.json');
 assert.equal(repair.questionIds.length,149);assert.equal(new Set(repair.questionIds).size,149);assert.equal(Object.keys(graphics).length,6);
 for(const id of repair.questionIds){const slug=id.split('-')[1],fix=fixes[id]||graphics[id];assert.ok(fix,id);
  const bank=require(`../data/${slug}-bank.json`),q=bank.find(q=>q.id===id);assert.equal(q.question,fix.question,id);assert.deepEqual(q.options,fix.options,id);
  const year=require(`../data/${id.split('-')[0]}-${slug}.json`).find(q=>q.id===id);assert.deepEqual(year.options,q.options,id);
  const variable={structure:'officialBank',environment:'environmentBank',law:'lawBank',construction:'constructionBank'}[slug];
  const client=vm.runInNewContext(fs.readFileSync(`data/${slug}-bank.js`,'utf8')+`;${variable}`).find(q=>q.id===id);assert.deepEqual(Array.from(client.options),q.options,id);
  if(graphics[id])assert.ok(q.diagrams.length,id);
 }
 const q=require('../data/106-law.json').find(q=>q.id==='106-law-41');assert.match(q.question,/①都市土地/);assert.match(q.question,/②非都市土地/);assert.match(q.question,/③國家公園土地/);assert.deepEqual(q.options,['①③','①②','②③','①②③']);assert.equal(q.answer,1);
});
test('PDF正規化保留圈號，也保留普通數字及全形數字的正常用途',()=>{
 const {execFileSync}=require('node:child_process');const result=execFileSync('python3',['-c',"import sys;sys.path.insert(0,'scripts');from native_questions import clean;assert clean('①② １２ cm2')=='①② 12 cm²';assert clean('12')=='12';assert clean('\\ue000\\ue001')=='①②'"],{encoding:'utf8'});assert.equal(result,'');
});

test('九題轉錄勘誤在年度、整合及瀏覽器資料一致，不改官方答案',()=>{
 const repairs=require('../data/transcription-repairs-20261207-109.json');
 const keys={'99-structure-30':2,'104-structure-23':3,'100-construction-08':1,'100-construction-46':0,'104-construction-27':1,'104-construction-41':2,'104-construction-61':2,'105-construction-70':0,'107-construction-60':1};
 assert.deepEqual(Object.keys(repairs).sort(),Object.keys(keys).sort());
 const browser={};
 for(const [slug,name] of [['structure','officialBank'],['construction','constructionBank']]){
  browser[slug]=vm.runInNewContext(fs.readFileSync(`data/${slug}-bank.js`,'utf8')+`;${name}`);
 }
 for(const [id,repair] of Object.entries(repairs)){
  const [year,slug]=id.split('-');
  const froms=[require(`../data/${year}-${slug}.json`),require(`../data/${slug}-bank.json`),browser[slug]];
  for(const bank of froms){
   const row=JSON.parse(JSON.stringify(bank.find(q=>q.id===id)));
   for(const [k,v] of Object.entries(repair))assert.deepEqual(row[k],v,id);
   assert.equal(new Set(row.options).size,4,id);
   assert.equal(row.answer,keys[id],id);
   assert.deepEqual(row.acceptedAnswers,[keys[id]],id);
   if(repair.diagrams)assert.ok(fs.existsSync(repair.diagrams[0].src));
  }
 }
});

test('105年施工第71與72題選項圈號符合原卷且保留A單一官方答案',()=>{
 const bank=require('../data/construction-bank.json');
 const annual=require('../data/105-construction.json');
 const view=vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
 const values={
  '105-construction-71':['③④①②','④①②③','③④②①','①②③④'],
  '105-construction-72':['①②③','②③④','①③④','①②④'],
 };
 for(const [id,options] of Object.entries(values)){
  assert.deepEqual(fixes[id].options,options,id);
  for(const source of [bank,annual,view]){
   const row=source.find(x=>x.id===id);
   assert.deepEqual(Array.from(row.options),options,id);
   assert.equal(row.answer,0,id);
   assert.deepEqual(Array.from(row.acceptedAnswers),[0],id);
   assert.equal(row.sourcePage,10,id);
  }
 }
});

test('兩道鋼構原卷選項不混入圖示標籤或缺字，且官方給分不變',()=>{
 const client=vm.runInNewContext(fs.readFileSync('data/construction-bank.js','utf8')+';constructionBank');
 const merged=require('../data/construction-bank.json');
 const cases=[
  ['98-construction-58',['提供光滑的接觸面以利接合','確保鋼版接觸面的摩擦係數','避免產生間隙導致銹蝕','避免影響螺栓的剪力強度'],1],
  ['107-construction-52',['預力螺栓','預力鋼鍵','剪力釘','火藥植筋'],2],
 ];
 for (const [id,options,answer] of cases) {
  const annual=require(`../data/${id.split('-')[0]}-construction.json`);
  for (const bank of [annual,merged,client]) {
   const row=bank.find(q=>q.id===id);assert.deepEqual(Array.from(row.options),options,id);
   assert.equal(row.answer,answer,id);assert.deepEqual(Array.from(row.acceptedAnswers),[answer],id);
   assert.equal(row.textStatus,'native',id);assert.ok(row.diagrams.length,id);
  }
 }
});

test('102年法規第9題堆疊分數轉為可讀選項，不改官方答案',()=>{
 const id='102-law-09';
 const client=vm.runInNewContext(fs.readFileSync('data/law-bank.js','utf8')+';lawBank');
 for (const bank of [require('../data/102-law.json'),require('../data/law-bank.json'),client]) {
  const q=bank.find(x=>x.id===id);
  assert.deepEqual(Array.from(q.options),['1/6','1/8','1/10','1/12']);
  assert.equal(q.answer,2);assert.deepEqual(Array.from(q.acceptedAnswers),[2]);
 }
});
