// Idempotent, append-only migration of the Dec 2026 authored practice pack.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const rows = require("./original-dec2026-rows.cjs");
const base = path.resolve(__dirname, "../data");
const json = path.join(base, "original-bank.json");
const bank = JSON.parse(fs.readFileSync(json, "utf8"));
const subjects = { structure: "建築結構", environment: "建築環境控制", construction: "建築構造與施工" };
const firstNo = { structure: 41, environment: 41, construction: 1 };
const mit = ["MIT OpenCourseWare：Solid Mechanics", "https://ocw.mit.edu/courses/1-050-solid-mechanics-fall-2004/"];
const energyplus = ["美國能源部 EnergyPlus：Engineering Reference", "https://energyplus.net/assets/nrel_custom/pdfs/pdfs_v24.1.0/EngineeringReference.pdf"];
const lighting = ["美國能源部：Daylighting", "https://www.energy.gov/cmei/articles/energy-101-daylighting"];
const noise = ["美國 OSHA 技術手冊：Noise", "https://www.osha.gov/otm/section-3-health-hazards/chapter-5"];
const envelope = ["WBDG：Moisture Management", "https://legacy.wbdg.org/resources/moisture-management"];
const concrete = ["美國 FHWA：水泥混凝土養護指南・引言", "https://www.fhwa.dot.gov/publications/research/infrastructure/pavements/pccp/02099/chapt1.cfm"];
const wood = ["美國林務署《Wood Handbook》：木材濕度與物理性質", "https://research.fs.usda.gov/treesearch/62243"];
const sealant = ["WBDG：Joint Sealants（國外接縫概念延伸）", "https://www.wbdg.org/dod/ufgs/ufgs-07-92-00"];
const metal = ["美國鍍鋅協會：異種金屬接觸腐蝕", "https://galvanizeit.org/design-and-fabrication/design-considerations/dissimilar-metals-in-contact"];
const nist = ["NIST：建築外殼熱完整性與氣密指南", "https://www.wbdg.org/FFC/NIST/nist4821.pdf"];
function source(slug, chapter, i) {
  if (slug === "structure") return [mit];
  if (slug === "environment") {
    if (chapter === "照明與採光") return [lighting];
    if (chapter === "音環境") return [noise];
    if (chapter === "日射與遮陽") return [lighting, nist];
    if (chapter === "熱環境與外殼") return [energyplus, nist];
    return [energyplus];
  }
  if (chapter === "混凝土與施工查驗") return [concrete];
  if (chapter === "木構造與含水率") return [wood];
  if (chapter === "接縫與飾面") return [sealant];
  if (chapter === "金屬與構造") return i === 9 ? [metal] : [mit];
  if (chapter === "窗牆與氣密") return [nist, envelope];
  return [envelope];
}
const intro = {
  structure: new Set([0, 3, 4, 5, 6, 8, 12, 18]),
  environment: new Set([0, 5, 6, 8, 10, 15, 16, 17]),
  construction: new Set([0, 1, 2, 5, 6, 10, 11, 12, 16])
};
const entries = Object.entries(rows).flatMap(([slug, pack]) => pack.map(([chapter, question, unit, raw, solution, wrongReasons, calculation], i) => {
  const n = firstNo[slug] + i;
  const id = `original-${slug}-${String(n).padStart(3, "0")}`;
  const answer = i % 4;
  const rotate = (a) => a.map((_, j) => a[(j - answer + a.length) % a.length]);
  assert.equal(raw.length, 4, id);
  assert.equal(wrongReasons.length, 3, id);
  assert.equal(new Set(raw).size, 4, id);
  const options = rotate(raw).map(v => unit ? `${v} ${unit}` : String(v));
  const optionExplanations = rotate([`正確：${solution}`, ...wrongReasons]);
  return {
    id, slug, source: "original", questionNo: n, year: 0,
    subject: subjects[slug], chapter, question, options, answer,
    solution, explanation: solution, optionExplanations,
    explanationStatus: "draft", reviewStatus: "unreviewed",
    difficulty: intro[slug].has(i) ? "基礎" : "中等",
    createdAt: "2026-12-07",
    regulation: "自編條件下的基礎原理與簡化模型；不作為現行法規、工地規範或個案施工指示。",
    explanationSources: source(slug, chapter, i).map(([title, url]) => ({title, url})),
    sourceNote: "本題為獨立自編草稿，非考古題或官方答案，尚待專家覆核。連結供原理延伸閱讀，不是本題原文，也不限於題設條件。",
    ...(calculation ? { calculation, choiceValues: rotate(raw) } : {})
  };
}));
const ids = new Map(bank.map((q) => [q.id, q]));
for (const q of entries) {
  const old = ids.get(q.id);
  if (old) assert.deepEqual(old, q, `Refusing to overwrite ${q.id}`);
  else { bank.push(q); ids.set(q.id, q); }
}
assert.equal(bank.length, 160);
assert.equal(new Set(bank.map(q => q.question)).size, 160);
const data = JSON.stringify(bank, null, 2);
fs.writeFileSync(json, data + "\n");
fs.writeFileSync(path.join(base, "original-bank.js"), "// AI original practice drafts. Not official examination questions.\nconst originalBank = " + data + ";\n");
console.log(`original bank: ${bank.length} total; ${entries.length} this pack; ${entries.filter(q=>q.calculation).length} independently testable calculations`);
