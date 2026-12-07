const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const root = resolve(__dirname, '..');

const banks = [
  ['structure', 'officialBank'],
  ['environment', 'environmentBank'],
  ['law', 'lawBank'],
  ['construction', 'constructionBank'],
  ['original', 'originalBank'],
];

test('瀏覽器實際使用的題庫和可下載 JSON 逐題一致，兩種題庫不混用 ID', () => {
  const seen = new Set();
  for (const [slug, variable] of banks) {
    const base = resolve(root, 'data', slug + '-bank');
    const js = readFileSync(base + '.js', 'utf8');
    const downloaded = JSON.parse(readFileSync(base + '.json', 'utf8'));
    const published = JSON.parse(vm.runInNewContext(js + '\nJSON.stringify(' + variable + ');'));
    assert.deepEqual(published, downloaded, slug);
    for (const q of published) {
      assert.equal(seen.has(q.id), false, q.id);
      seen.add(q.id);
      assert.equal(q.id.startsWith('original-'), slug === 'original', q.id);
    }
  }
});
