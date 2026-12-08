const {test}=require('node:test'), assert=require('node:assert/strict');
const {readFileSync}=require('node:fs'), {runInNewContext}=require('node:vm');
const manifest=require('../data/explanation-batch-20261207-75.json');
const cur=require('../data/curated-explanations.json'),bank=require('../data/structure-bank.json');
const browser=JSON.parse(runInNewContext(readFileSync('data/structure-bank.js','utf8')+';JSON.stringify(officialBank)'));
const expected={'102-18':'A','102-21':'B','102-24':'B','102-29':'A','102-30':'D','103-19':'B','103-26':'D','105-24':'D','103-29':'D','104-11':'A','104-13':'A','104-14':'B','104-17':'D','104-21':'D','105-26':'A','105-30':'D'};
test('16 題結構詳解保留本屆官方正解與圖面，網站資料與各年資料一致',()=>{
  assert.equal(manifest.count,16);assert.equal(new Set(manifest.questionIds).size,16);
  assert.equal(Object.keys(expected).length,16);
  for(const id of manifest.questionIds){
    const canonical=bank.find(q=>q.id===id), d=cur[id], yr=require('../data/'+canonical.year+'-structure.json');
    const key=expected[id.replace('-structure-','-')].charCodeAt(0)-65;
    for(const q of [canonical,yr.find(q=>q.id===id),browser.find(q=>q.id===id)]){
      assert.equal(q.answer,key);assert.deepEqual(q.acceptedAnswers,[key]);
      assert.equal(q.explanationStatus,'draft');assert.equal(q.explanationBatch,manifest.batchId);
      assert.equal(q.solution,d.solution);assert.equal(q.explanationSummary,d.explanationSummary);
      assert.deepEqual(q.optionExplanations,d.optionExplanations);assert.equal(q.optionExplanations.length,4);
      assert.equal(q.explanationSources[0].url,q.sourcePdf);assert.equal(q.explanationSources[1].url,q.answerSource);
      const fig=readFileSync(q.diagrams[0].src);assert.equal(fig.toString('ascii',8,12),'WEBP');assert.ok(fig.length>2000);
    }
  }
});
test('六題原卷轉錄保留公式、根號及圖面，去除混入的圖中文字',()=>{
  const get=id=>bank.find(q=>q.id===id);
  assert.match(get('102-structure-21').question,/π²EI／\(K·L\)²/);
  assert.deepEqual(get('102-structure-24').options,['wL/2 向上','3wL/8 向上','wL/3 向上','4wL/9 向上']);
  assert.match(get('102-structure-30').question,/Aᵥ＝2\.54 cm²/);
  assert.ok(get('104-structure-11').question.endsWith('內力為：'));
  assert.ok(get('104-structure-13').question.endsWith('排列順序為：'));
  assert.match(get('104-structure-21').options[3],/^√2 P/);
  assert.equal(420*4.2-100*4.2**2/2,882);
  assert.equal(2.54*2800*63/12,37338);
  assert.equal(32-5*5,7);
});
test('原創 181–188 維持獨立未覆核標示並正確計算',()=>{
 const list=require('../data/original-bank.json');
 const displayed=JSON.parse(runInNewContext(readFileSync('data/original-bank.js','utf8')+';JSON.stringify(originalBank)'));
 const q=Array.from({length:8},(_,i)=>list.find(x=>x.id==='original-structure-'+(181+i)));
 assert.deepEqual(q.map(x=>x.answer),[0,1,2,3,0,1,2,3]);
 for(const x of q){
  assert.equal(x.source,'original');assert.equal(x.explanationStatus,'draft');assert.equal(x.reviewStatus,'unreviewed');
  assert.equal(x.optionExplanations.length,4);assert.match(x.explanationSources[0].url,/^https:/);
  assert.deepEqual(x,displayed.find(y=>y.id===x.id));
 }
 assert.equal(parseFloat(q[0].options[q[0].answer]),6*18000*.012/6**2);
 assert.match(q[3].options[q[3].answer],new RegExp(24-(-18)+' mm'));
 assert.match(q[4].options[q[4].answer],new RegExp((1+.3)*20+' kN'));
});
