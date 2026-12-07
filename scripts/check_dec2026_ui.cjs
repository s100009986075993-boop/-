// Run the site locally first, then node scripts/check_dec2026_ui.cjs [base URL].
const { chromium, webkit } = require('playwright');
const assert = require('node:assert/strict');

const base = process.argv[2] || 'http://127.0.0.1:3000';
const official = require('../data/structure-bank.json').find(q => q.solution && q.answerSource && !q.allAward && !q.excludeFromAccuracy);
const original = require('../data/original-bank.json')[0];
const staleAttempt = q => ({
  id:q.id, subject:q.subject, chapter:q.chapter, selected:q.answer,
  correct:false, confidence:'guess', at:new Date(Date.now() - 4*864e5).toISOString(),
});
async function until(page, selector) {await page.locator(selector).waitFor({state:'visible'});}
async function startSpecific(page, id, timed = false) {
  await page.evaluate(({id,timed}) => {
    const q = bank.find(q => q.id === id);
    document.getElementById('answerflow').value = 'confirm';
    queue = [q]; answers = []; index = 0; exam = timed;
    deadline = Date.now()+60_000; playMode = timed ? 'exam' : 'random';
    setTab('practice'); show();
  }, {id,timed});
}
async function submit(page) {
  await page.locator('[data-confidence="sure"]').click();
  await page.locator('.option').first().click();
  if (await page.locator('.submit-answer').count()) await page.locator('.submit-answer').click();
}
(async () => {
  const browser = process.env.WEBKIT ? await webkit.launch() : await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox']});
  try {
    for (const width of [320,390,1280]) {
      const page = await browser.newPage({ viewport:{width,height:width===320?568:844}, ...(width<700?{isMobile:true,hasTouch:true}:{}), });
      page.setDefaultTimeout(7500);
      const errors=[]; page.on('pageerror',error=>errors.push(error.message));
      await page.goto(base);
      const cta = page.locator('#daily-practice-action');
      assert.match(await cta.innerText(),/先練 5 題/);
      assert.match(await page.locator('#daily-practice-context').innerText(),/考古／自訂題/);
      const hero = await cta.boundingBox();
      assert.ok(hero && hero.height>=44 && hero.y+hero.height < (width===320?568:844), 'the main action is visible on initial load');
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      assert.equal(await page.locator('#study-actionbar').isVisible(),false,'no second fixed action while the main CTA is visible');
      await cta.focus(); await page.keyboard.press('Enter'); await until(page,'.question-stem');
      assert.equal(await page.locator('.question-stem').evaluate(el=>el===document.activeElement),true);
      const first = await page.evaluate(()=>queue.map(q=>q.id));
      assert.equal(first.length,5);
      await page.reload();
      assert.match(await cta.innerText(),/接續上次練習/);
      assert.match(await page.locator('#daily-practice-context').innerText(),/已答 0 \/ 5 題/);
      await cta.click(); await until(page,'.question-stem');
      assert.deepEqual(await page.evaluate(()=>queue.map(q=>q.id)),first);
      await page.evaluate(()=>endPractice());
      await page.evaluate(()=>{localStorage.setItem('architect-practice-session', '{"version":1,"ids":["missing-question"],"answers":[],"mode":"random","exam":false}');renderReviewDesk();});
      assert.match(await cta.innerText(),/先練 5 題/);
      await page.evaluate(()=>localStorage.removeItem('architect-practice-session'));
      await page.evaluate(attempts=>{history=attempts;renderStats();},[staleAttempt(official),staleAttempt(original)]);
      assert.match(await cta.innerText(),/開始到期複習/);
      assert.match(await page.locator('#daily-practice-context').innerText(),/考古／自訂題 · 有 1 題到期/);
      await page.locator('#question-source').selectOption('original');
      assert.match(await page.locator('#daily-practice-context').innerText(),/AI 原創（非官方） · 有 1 題到期/);
      assert.ok((await page.locator('#question-source option[value=original]').innerText()).includes(String(await page.evaluate(()=>originalBank.length))));
      await cta.click(); await until(page,'.question-stem');
      assert.deepEqual(await page.evaluate(()=>queue.map(q=>q.id)),[original.id]);
      await submit(page);
      assert.equal(await page.locator('.original-solution').count(),1);
      assert.equal(await page.locator('.inline-explanation').count(),0);
      await startSpecific(page,official.id);
      assert.equal(await page.locator('.inline-explanation').count(),0);
      await submit(page);
      assert.equal(await page.locator('.inline-explanation').count(),1);
      assert.equal(await page.locator('.inline-explanation-summary').isVisible(),false);
      await page.locator('.inline-explanation > summary').focus();await page.keyboard.press('Enter');
      await until(page,'.inline-explanation-summary');
      assert.match(await page.locator('.inline-explanation-label').innerText(),/並非官方詳解/);
      const excerpt = await page.locator('.inline-explanation-summary').innerText();
      assert.ok(excerpt.length >= 16 && excerpt.length <= 121);
      assert.equal(await page.locator('.inline-explanation-options').isVisible(),false);
      await page.locator('.inline-explanation-more > summary').click();
      await until(page,'.inline-explanation-options');
      assert.equal(await page.locator('.inline-explanation-options li').count(),4);
      assert.match(await page.locator('.gpt-help h4').innerText(),/選用/);
      await startSpecific(page,official.id,true);
      assert.equal(await page.getByText('查看官方答案／更正表',{exact:true}).count(),0);
      await submit(page);
      assert.equal(await page.locator('.inline-explanation,.answer-rule,.gpt-help,.option.correct').count(),0);
      await page.locator('.next-question').click();
      await page.locator('.exam-review > summary').click();
      assert.equal(await page.locator('.inline-explanation > summary').count(),1);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
      assert.deepEqual(errors,[]);
      console.log('PASS',width,'adaptive priorities, keyboard, source isolation, resume, official draft collapse, original separation and exam privacy');
      await page.close();
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
