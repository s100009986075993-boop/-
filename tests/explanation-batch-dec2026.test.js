const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const batch = require('../data/explanation-batch-20261207.json');
const drafts = require('../data/curated-explanations.json');
const bank = require('../data/structure-bank.json');
const topics = require('../data/structure-topics.js');

test('本批40題的章節、短解、詳解與官方答題索引同步到所有版本', () => {
  assert.equal(batch.status, 'draft');
  assert.equal(batch.count, 40);
  assert.equal(new Set(batch.questionIds).size, batch.count);
  const browser = vm.runInNewContext(
    fs.readFileSync(path.join(__dirname, '../data/structure-bank.js'), 'utf8') + '\n;officialBank;',
  );
  for (const id of batch.questionIds) {
    const curated = drafts[id];
    const current = bank.find(q => q.id === id);
    const yearly = require(`../data/${current.year}-structure.json`).find(q => q.id === id);
    const site = browser.find(q => q.id === id);
    for (const q of [current, yearly, site]) {
      assert.equal(q.answer, curated.answerIndex, id);
      assert.deepEqual(Array.from(q.acceptedAnswers), [q.answer], id);
      assert.equal(q.explanationStatus, 'draft', id);
      assert.equal(q.explanationBatch, batch.batchId, id);
      for (const key of ['chapter', 'chapterDetail', 'explanationSummary', 'solution', 'memoryTip']) {
        assert.equal(q[key], curated[key], id);
        assert.ok(q[key]?.trim(), id);
      }
      assert.deepEqual(Array.from(q.optionExplanations), curated.optionExplanations, id);
      assert.equal(q.optionExplanations.length, 4, id);
      assert.equal(q.explanationSources[0].url, q.sourcePdf, id);
      assert.equal(q.explanationSources[1].url, q.answerSource, id);
      assert.ok(['mechanics', 'systems'].includes(topics[id].lane), id);
    }
  }
});

test('數值詳解代表題以獨立重算檢核，不把同一合力誤當同一撓度', () => {
  const q = id => bank.find(record => record.id === id);
  assert.ok(Math.abs(2 * 2e6 * 1e-7 * 500 - 200) < 1e-10);
  assert.equal(120000 * 3000 / (200000 * 300), 6);
  const L = 5, P = 10, w = 2;
  const displacementRatio = (P * L**3 / 48) / (5 * w * L**4 / 384);
  assert.ok(Math.abs(displacementRatio - 1.6) < 1e-10);
  const section = 60 * 120**2 / 6;
  const yieldMoment = 50 * section / 1e6;
  assert.equal(yieldMoment, 7.2);
  assert.ok(P * L / 4 > yieldMoment && w * L**2 / 8 < yieldMoment);
  for (const [id, key, result] of [
    ['103-structure-27', '200 kgf', 2],
    ['107-structure-16', '6 mm', 2],
    ['110-structure-26', '8/5', 0],
    ['110-structure-27', '7.2 kN·m', 0],
  ]) {
    assert.equal(q(id).answer, result, id);
    assert.ok(q(id).explanationSummary.includes(key), id);
  }
});
