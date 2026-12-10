const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const html=readFileSync('index.html','utf8');
test('editorial home leads with the practice entry and visible subject index',()=>{
  assert.match(html,/<link rel="stylesheet" href="editorial\.css\?v=editorial-20261210-a">/);
  assert.match(html,/<h1>建築師備考手冊<\/h1>/);
  assert.match(html,/<details class="subject-catalog" open>/);
  assert.ok(html.indexOf('id="daily-practice-action"')<html.indexOf('id="subject-shortcuts"'));
  assert.ok(html.indexOf('id="subject-shortcuts"')<html.indexOf('id="quick-random"'));
  for(const id of ['resume-button','discard-resume','question-source','quick-random','quick-due','quick-learning','progress','knowledge','references','rooms']) {
    assert.equal([...html.matchAll(new RegExp('id="'+id+'"','g'))].length,1);
  }
  assert.doesNotMatch(html,/class="welcome-drawing"/);
  assert.match(html,/<details class="town-overview">/);
});
