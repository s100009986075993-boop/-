const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');
const {isRetiredOriginal}=require('../original-model.js');const retired=require('../data/retired-originals.js');
const files=fs.readdirSync('data').filter(f=>/^original-(bank|supplement(-\d+)?)\.json$/.test(f));
const all=files.flatMap(f=>JSON.parse(fs.readFileSync('data/'+f,'utf8')));
test('下架清單的題號都存在且限營建法規與實務，題目仍保留在題庫檔',()=>{
  const m=new Map(all.map(q=>[q.id,q]));
  assert.ok(retired.size>0);
  for(const id of retired){assert.ok(m.has(id),id);assert.equal(m.get(id).subject,'營建法規與實務',id);}
});
test('只有清單內的題目視為下架；清單未載入時全部照常',()=>{
  const id=[...retired][0];
  assert.equal(isRetiredOriginal({id},retired),true);
  assert.equal(isRetiredOriginal({id:'original-structure-001'},retired),false);
  assert.equal(isRetiredOriginal({id}),false);
});
test('抽題與題數統計都略過下架題，查閱題庫不受影響',()=>{
  const app=fs.readFileSync('app.js','utf8');
  assert.match(app,/function activePracticeBank\(\)\{[^\n]*!isRetiredOriginal\(q\)/);
  assert.match(app,/const builtInBank=\[\.\.\.demo,\.\.\.allOfficialBank,\.\.\.originalBank\]/);
  assert.match(fs.readFileSync('index.html','utf8'),/retired-originals\.js[^\n]*\n<\/template>/);
});
