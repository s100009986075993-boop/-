# 原創題庫｜現行維護規格

原創題是 AI 練習草稿，非官方試題；維持 `reviewStatus: unreviewed` 與 `explanationStatus: draft`，除非有實際覆核證據。每題保留四選項、參考答案、假設、解題與選項理由；法規須核實版本與來源。原創作答、計分與官方題庫分離；模擬完成前不得揭答。

## 分卷與統計

主庫 `data/original-bank.json`，補充卷 `data/original-supplement.json` 及編號補充卷。各卷同名 JavaScript 依序載入；凍結卷及快取版本保持不變，前卷缺載不得跳接。新增題跨卷查重、延續各科題號，使用同一資料生成 JSON/JS。維持既有 ID、順序、來源、計分、筆記及續練。

基準提交 `9ab08c6d790485d8837d352de03fdd8b60e6ad23` 的 32 個題庫 JSON 陣列合計 19,741 筆（主庫 7,553、第一補充卷 488、第 2–30 卷各 400、第 31 卷 100）。此為歷史快照，不是即時題數；跨卷唯一性仍須驗證。發布前執行 `npm test` 與實際作答測試，核對批次清單、載入順序及缺卷情境。歷史原文見 [題庫歷史](docs/question-bank-history.md)。
