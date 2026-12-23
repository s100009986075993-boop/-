const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const html=readFileSync('index.html','utf8');
const template=html.match(/<template id="original-files">([\s\S]*?)<\/template>/);
test('原創題庫只放在 template，首頁不會自動下載',()=>{
  assert.ok(template);
  const files=[...template[1].matchAll(/src="([^"?]+)/g)].map(m=>m[1]);
  assert.ok(files.length>=37);
  for(const file of files)assert.ok(existsSync(file),file);
  assert.doesNotMatch(html.replace(template[0],''),/<script src="data\/original-/);
  assert.ok(html.indexOf(template[0])<html.indexOf('src="app.js'));
});
test('作答卡在模擬練習中不顯示對錯',()=>{
  const js=readFileSync('sheet.js','utf8');
  assert.match(js,/if \(!revealed\) return "filled"/);
  assert.match(js,/finished \|\| !exam/);
});
