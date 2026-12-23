/* 作答卡介面：只讀取既有的 queue／answers，不改動計分、紀錄或流程。 */
(() => {
  "use strict";
  const quiz = $("quiz");

  // 一格一題。模擬練習未交卷前只顯示「已答」，不透露對錯。
  function stateOf(answer, revealed) {
    if (!answer) return "";
    if (!revealed) return "filled";
    if (answer.allAward || answer.excludeFromAccuracy) return "notice";
    return answer.correct ? "correct" : "incorrect";
  }
  function buildSheet(finished) {
    const sheet = element("div", "", "answer-sheet");
    sheet.setAttribute("aria-hidden", "true");
    sheet.style.setProperty("--cells", Math.min(queue.length, queue.length > 40 ? 40 : 20));
    queue.forEach((_, i) => {
      const cell = element("i", "");
      cell.dataset.state = stateOf(answers[i], finished || !exam);
      if (!finished && i === index) cell.dataset.current = "true";
      sheet.append(cell);
    });
    return sheet;
  }
  const signature = finished =>
    [finished, exam, index, queue.length, answers.map(a => (a.correct ? 1 : 0)).join("")].join("|");

  function render() {
    const card = quiz.querySelector(":scope > .question-card");
    const done = quiz.querySelector(":scope > .completion-card");
    const host = card || done;
    if (!host || !queue.length) return;
    const key = signature(!!done);
    if (host.dataset.sheet !== key) {
      host.dataset.sheet = key;
      host.querySelector(":scope > .answer-sheet")?.remove();
      const anchor = card ? card.querySelector(".quiz-progress") : done.querySelector(".completion-metrics");
      if (anchor) anchor.after(buildSheet(!!done));
    }
    // 答錯時直接攤開解析；答對維持收合，不打斷節奏。
    const result = card?.querySelector(':scope > .feedback[data-result="incorrect"]');
    if (result && !result.dataset.opened) {
      result.dataset.opened = "true";
      const explanation = result.querySelector(".inline-explanation, details.original-solution");
      if (explanation) explanation.open = true;
    }
    document.body.classList.toggle("knows-exclude", history.length >= 10);
  }
  new MutationObserver(render).observe(quiz, {
    childList: true, subtree: true, attributes: true, attributeFilter: ["data-answered"],
  });
  render();

  // 首次選用原創題：設定已由 study-ux 儲存，重新載入後才下載原創題庫。
  document.addEventListener("practice-source-change", () => {
    if ($("question-source").value !== "original" || originalBank.length) return;
    const help = $("question-source-help");
    $("start").disabled = true;
    if (!originalsDeferred) {
      help.textContent = "原創題庫沒有載入成功。請確認網路後重新整理，或先改用考古題。";
      return;
    }
    help.textContent = "正在載入原創題庫（約 8 MB），完成後會回到這裡。";
    setTimeout(() => location.reload(), 60);
  });
  if ($("question-source").value === "original" && !originalBank.length) {
    $("question-source-help").textContent = "原創題庫沒有載入成功。請確認網路後重新整理，或先改用考古題。";
  }
  $("question-source").addEventListener("change", () => {
    if ($("question-source").value === "official") $("start").disabled = false;
  });
})();
