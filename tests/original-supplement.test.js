const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=(p)=>fs.readFileSync(p,'utf8');
const json=(p)=>JSON.parse(read(p));
const base='data/original-bank';
const supplement='data/original-supplement';
test('original archive and supplement load before the app in dependency order',()=>{
  const tags=[...read('index.html').matchAll(/<script\b[^>]+src="([^"]+)"[^>]*>/g)];
  const i=tags.findIndex(x=>x[1].startsWith(base+'.js?'));
  assert.ok(i>=0);
  assert.equal(tags[i][1],base+'.js?v=study-20261207-195');
  const version=read('index.html').match(/<meta name="app-version" content="([^"]+)">/)[1];
  assert.equal(tags[i+1][1],supplement+'.js?v='+version);
  const app=tags.findIndex(x=>x[1].startsWith('app.js?'));
  assert.ok(app>i+1);
  for (const tag of tags.slice(i,i+2)) assert.doesNotMatch(tag[0],/\b(?:async|type="module")\b/);
});
test('each supplemental record appends to the archived bank without changing IDs, order or source',()=>{
  const archive=json(base+'.json'), extra=json(supplement+'.json');
  const expected=[...archive,...extra];
  const context=vm.createContext({});
  vm.runInContext(read(base+'.js'),context);
  vm.runInContext(read(supplement+'.js'),context);
  assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(originalBank)',context)),expected);
  assert.equal(new Set(expected.map(q=>q.id)).size,expected.length);
  const counts=new Map();
  for (const q of archive) counts.set(q.slug,Math.max(counts.get(q.slug)||0,q.questionNo));
  for (const q of extra) {
    const next=counts.get(q.slug)+1;
    assert.equal(q.questionNo,next);
    assert.equal(q.id,'original-'+q.slug+'-'+String(next).padStart(3,'0'));
    assert.equal(q.source,'original');assert.equal(q.reviewStatus,'unreviewed');
    assert.match(q.sourceNote,/非官方考題.*待專家覆核/);
    assert.ok(q.explanationSources.every(x=>x.url.startsWith('https://')));
    assert.equal(new Set(q.options).size,4);
    assert.equal(q.optionExplanations.length,4);
    counts.set(q.slug,next);
  }
  const manifest=json('data/original-release-20261207-196.json');
  for(const id of manifest.questionIds) assert.ok(extra.some(q=>q.id===id));
});
