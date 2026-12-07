const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const batch = require('../data/explanation-batch-20261207-02.json');
const drafts = require('../data/curated-explanations.json');
const bank = require('../data/environment-bank.json');
const site = vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../data/environment-bank.js'),'utf8') + '\n;environmentBank;');

test('16 new environment explanations are complete and mirrored without changing scoring', () => {
  assert.equal(batch.count, 16);
  assert.equal(new Set(batch.questionIds).size, 16);
  for (const id of batch.questionIds) {
    const json = bank.find(q => q.id === id);
    const annual = require('../data/' + json.year + '-environment.json').find(q => q.id === id);
    for (const q of [json,annual,site.find(q => q.id === id)]) {
      const d = drafts[id];
      assert.equal(q.answer, d.answerIndex, id);
      assert.deepEqual(Array.from(q.acceptedAnswers), [q.answer], id);
      assert.equal(q.explanationBatch, batch.batchId, id);
      assert.equal(q.explanationStatus, 'draft', id);
      for (const field of ['solution','chapter','chapterDetail','explanationSummary']) {
        assert.ok(q[field].trim());
        assert.equal(q[field], d[field], id);
      }
      assert.deepEqual(Array.from(q.optionExplanations), d.optionExplanations, id);
      assert.equal(q.explanationSources[0].url, q.sourcePdf, id);
      assert.equal(q.explanationSources[1].url, q.answerSource, id);
    }
  }
});

test('numerical solutions independently compute the official choices', () => {
  for (const [id, result, index] of [
    ['112-06', Math.round(80 + 10 * Math.log10(3)), 1],
    ['112-25', 6.5 * 1500 * .3, 1],
    ['112-28', (11 - 2 + 1) * 5 * 4 * .25, 2],
    ['113-06', 2.5 * 200 * 3 / 60, 2],
    ['113-07', 15 * 60 / 3600 / 2, 1],
    ['113-15', +( (2.4 * .1 + (15 - 2.4) * .2) / 15 ).toFixed(2), 2],
    ['114-17', .161 * 7000 / 1127, 0],
    ['114-28', 50 * 3 * 3 / 3600 / .1, 1],
  ]) {
    const q = bank.find(x => x.id === id.replace('-','-environment-'));
    assert.equal(q.answer, index);
    assert.equal(Number.parseFloat(q.options[index]), result);
  }
  assert.ok(Math.abs((2000/2500) * (18/20) - .72) < 1e-9);
});
