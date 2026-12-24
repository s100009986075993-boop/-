const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');
const root=path.join(__dirname,'..');
test('發布清單涵蓋首頁引用的所有樣式與程式檔',()=>{
  const py=fs.readFileSync(path.join(root,'scripts/publish_pages.py'),'utf8');
  assert.match(py,/root\.glob\('\*\.css'\)/);assert.match(py,/root\.glob\('\*\.js'\)/);
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  const refs=[...html.matchAll(/(?:href|src)="([^":?#]+\.(?:css|js))/g)].map(m=>m[1]);
  assert.ok(refs.length>4);
  for(const f of refs){assert.ok(fs.existsSync(path.join(root,f)),f);assert.ok(!f.includes('/')||/^(data|assets)\//.test(f),f);}
});
