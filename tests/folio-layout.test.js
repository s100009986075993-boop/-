const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const html=readFileSync('index.html','utf8');
const app=readFileSync('app.js','utf8');
const ux=readFileSync('study-ux.js','utf8');
test('folio prioritizes existing practice and review without new data flow',()=>{
  assert.match(html,/href="folio\.css\?v=folio-20261210-b"/);
  assert.match(html,/src="practice-keys\.js\?v=folio-20261210-b"/);
  const progress=html.slice(html.indexOf('id="progress"'),html.indexOf('id="knowledge"'));
  assert.ok(progress.indexOf('id="review-summary"')<progress.indexOf('id="full-backup-export"'));
  assert.match(app,/answer-comparison/);
  assert.match(app,/displayReviewOrder\(completed\)/);
  assert.match(ux,/is-docked-next/);
  assert.match(html,/id="study-action-button"/);
});
