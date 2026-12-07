const path = require('node:path');
const slugs = ['structure', 'environment', 'law', 'construction', 'original', 'demo'];
const ids = new Set();
const coverage = {};
for (const slug of slugs) {
  const bank = slug === 'demo' ? require('../study.js').demo : require(path.join(__dirname, '..', 'data', slug + '-bank.json'));
  const missing = [];
  for (const q of bank) {
    if (!q.id || ids.has(q.id)) throw new Error('Missing or duplicate ID: ' + q.id);
    ids.add(q.id);
    if (!q.solution?.trim() || q.optionExplanations?.length !== q.options.length ||
        !q.optionExplanations.every(x => typeof x === 'string' && x.trim())) missing.push(q.id);
  }
  coverage[slug] = { total: bank.length, withDetailedFields: bank.length - missing.length, remaining: missing.length };
  if (process.argv.includes('--ids')) coverage[slug].missing = missing;
}
console.log(JSON.stringify(coverage, null, 2));
