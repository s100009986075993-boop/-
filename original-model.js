function isOriginalQuestion(q) {
  return q?.source === "original";
}
function isOriginalAttempt(a) {
  return (
    a?.questionSource === "original" ||
    (typeof a?.id === "string" && a.id.startsWith("original-"))
  );
}
// 已下架（考試範圍外）的原創題不再出題、不計入題數；題目仍留在題庫，舊紀錄與筆記照常可查。
function isRetiredOriginal(q, retired) {
  const ids = retired || (typeof retiredOriginalIds === "undefined" ? null : retiredOriginalIds);
  return !!ids && ids.has(q?.id);
}
if (typeof module !== "undefined")
  module.exports = { isOriginalQuestion, isOriginalAttempt, isRetiredOriginal };
