const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=(p)=>fs.readFileSync(p,'utf8');
const json=(p)=>JSON.parse(read(p));
const base='data/original-bank';
const supplement='data/original-supplement';
const secondVolume='data/original-supplement-2';
const thirdVolume='data/original-supplement-3';
const fourthVolume='data/original-supplement-4';
const fifthVolume='data/original-supplement-5';
const nextVolume='data/original-supplement-6';
test('original archive and supplement load before the app in dependency order',()=>{
  const tags=[...read('index.html').matchAll(/<script\b[^>]+src="([^"]+)"[^>]*>/g)];
  const i=tags.findIndex(x=>x[1].startsWith(base+'.js?'));
  assert.ok(i>=0);
  assert.equal(tags[i][1],base+'.js?v=study-20261207-195');
  const version=read('index.html').match(/<meta name="app-version" content="([^"]+)">/)[1];
  assert.equal(tags[i+1][1],supplement+'.js?v=study-20261207-200');
  assert.equal(tags[i+2][1],secondVolume+'.js?v=study-20261207-204');
  assert.equal(tags[i+3][1],thirdVolume+'.js?v=study-20261207-208');
  assert.equal(tags[i+4][1],fourthVolume+'.js?v=study-20261207-212');
  assert.equal(tags[i+5][1],fifthVolume+'.js?v=study-20261207-216');
  assert.equal(tags[i+6][1],nextVolume+'.js?v='+version);
  const app=tags.findIndex(x=>x[1].startsWith('app.js?'));
  assert.ok(app>i+6);
  for (const tag of tags.slice(i,i+7)) assert.doesNotMatch(tag[0],/\b(?:async|type="module")\b/);
});
test('each supplemental record appends to the archived bank without changing IDs, order or source',()=>{
  const archive=json(base+'.json'), first=json(supplement+'.json'), second=json(secondVolume+'.json'), third=json(thirdVolume+'.json'), fourth=json(fourthVolume+'.json'), fifth=json(fifthVolume+'.json'), sixth=json(nextVolume+'.json');
  const extra=[...first,...second,...third,...fourth,...fifth,...sixth];
  const expected=[...archive,...extra];
  const context=vm.createContext({});
  vm.runInContext(read(base+'.js'),context);
  vm.runInContext(read(supplement+'.js'),context);
  vm.runInContext(read(secondVolume+'.js'),context);
  vm.runInContext(read(thirdVolume+'.js'),context);
  vm.runInContext(read(fourthVolume+'.js'),context);
  vm.runInContext(read(fifthVolume+'.js'),context);
  vm.runInContext(read(nextVolume+'.js'),context);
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
  for (const batch of ['196','200','201','204','205','208','209','212','213','216','217']) {
    const manifest=json('data/original-release-20261207-'+batch+'.json');
    for (const id of manifest.questionIds)
      assert.ok((batch==='217' ? sixth : ['213','216'].includes(batch) ? fifth : ['209','212'].includes(batch) ? fourth : ['205','208'].includes(batch) ? third : ['201','204'].includes(batch) ? second : first).some(q=>q.id===id));
  }
  assert.equal(first.length,488);
  assert.equal(second.length,400);
  assert.equal(third.length,400);
  assert.equal(fourth.length,400);
  assert.equal(fifth.length,400);
  assert.ok(sixth.length>=100);
});
test('a later volume does not append when an earlier volume did not load',()=>{
  for (const files of [[],[base]]) {
    const context=vm.createContext({});
    for (const vol of files) vm.runInContext(read(vol+'.js'),context);
    vm.runInContext(read(secondVolume+'.js'),context);
    vm.runInContext(read(thirdVolume+'.js'),context);
    vm.runInContext(read(fourthVolume+'.js'),context);
    vm.runInContext(read(fifthVolume+'.js'),context);
    vm.runInContext(read(nextVolume+'.js'),context);
    assert.equal(vm.runInContext('typeof originalBank === "undefined" ? 0 : originalBank.length',context),files.length ? 7553 : 0);
  }
  const archived=vm.createContext({});
  vm.runInContext(read(base+'.js'),archived);
  vm.runInContext(read(supplement+'.js'),archived);
  vm.runInContext(read(thirdVolume+'.js'),archived);
  vm.runInContext(read(fourthVolume+'.js'),archived);
  vm.runInContext(read(fifthVolume+'.js'),archived);
  vm.runInContext(read(nextVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),8041);
  vm.runInContext(read(secondVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),8441);
  vm.runInContext(read(fourthVolume+'.js'),archived);
  vm.runInContext(read(fifthVolume+'.js'),archived);
  vm.runInContext(read(nextVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),8441);
  vm.runInContext(read(thirdVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),8841);
  vm.runInContext(read(fifthVolume+'.js'),archived);
  vm.runInContext(read(nextVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),8841);
  vm.runInContext(read(fourthVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),9241);
  vm.runInContext(read(nextVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),9241);
  vm.runInContext(read(fifthVolume+'.js'),archived);
  assert.equal(vm.runInContext('originalBank.length',archived),9641);
});
