const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-04.json');
const curated=require('../data/curated-explanations.json');
const annual={112:require('../data/112-environment.json'),113:require('../data/113-environment.json'),114:require('../data/114-environment.json')};
const env=require('../data/environment-bank.json');
const live=vm.runInNewContext(fs.readFileSync('data/environment-bank.js','utf8')+';JSON.stringify(environmentBank)');
test('十題環控詳解與逐份試卷及瀏覽器資料一致',()=>{
  const browser=JSON.parse(live);
  const expected=[0,2,1,3,2,1,2,0,3,2];
  assert.equal(manifest.count,10);
  assert.equal(new Set(manifest.questionIds).size,10);
  for(const [i,id] of manifest.questionIds.entries()){
    const q=env.find(r=>r.id===id);
    for(const r of [q,annual[q.year].find(r=>r.id===id),browser.find(r=>r.id===id)]){
      assert.equal(r.explanationBatch,manifest.batchId);
      assert.equal(r.explanationStatus,'draft');
      assert.equal(r.answer,expected[i]);
      assert.deepEqual(r.acceptedAnswers,[r.answer]);
      assert.equal(r.solution,curated[id].solution);
      assert.equal(r.explanationSummary,curated[id].explanationSummary);
      assert.deepEqual(r.optionExplanations,curated[id].optionExplanations);
      assert.equal(r.explanationSources[0].url,r.sourcePdf);
      assert.equal(r.explanationSources[1].url,r.answerSource);
    }
  }
});
