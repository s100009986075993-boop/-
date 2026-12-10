(() => {
  "use strict";
  const ownKeyboard = [
    "a[href]", "button", "input", "textarea", "select", "option", "summary",
    "iframe", "audio[controls]", "video[controls]",
    "[contenteditable]:not([contenteditable='false'])",
    "[tabindex]:not([tabindex='-1'])",
    "[role='button']", "[role='link']", "[role='checkbox']", "[role='combobox']",
    "[role='listbox']", "[role='menuitem']", "[role='radio']", "[role='slider']",
    "[role='spinbutton']", "[role='switch']", "[role='tab']", "[role='textbox']",
  ].join(",");

  function visible(element, doc) {
    if (!element || element.closest("[hidden], [inert], [aria-hidden='true']")) return false;
    if (!element.getClientRects().length) return false;
    const visibility = doc.defaultView?.getComputedStyle(element).visibility;
    return visibility !== "hidden" && visibility !== "collapse";
  }

  function handlePracticeKey(event, doc) {
    if (!doc || event.defaultPrevented || event.isComposing || event.keyCode === 229 ||
        event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return false;
    const number = /^[1-4]$/.test(event.key) ? Number(event.key) : 0;
    if (!number && event.key !== "Enter") return false;
    const managesKeyboard = node => node?.isContentEditable || !!node?.closest?.(ownKeyboard);
    const path = event.composedPath?.() ?? [event.target];
    if (path.some(managesKeyboard) || managesKeyboard(doc.activeElement) ||
        doc.querySelector("dialog[open]") ||
        Array.from(doc.querySelectorAll("[role='dialog'][aria-modal='true'], [role='alertdialog'][aria-modal='true']")).some(dialog => visible(dialog, doc))) return false;

    const card = doc.querySelector("#practice #quiz .question-card");
    if (!visible(card, doc)) return false;
    const options = card.querySelector(".question-options");
    if (!options) return false;
    const answered = options.dataset.answered === "true";
    let action;
    if (number && !answered) action = options.querySelectorAll("button.option")[number - 1];
    if (!number && answered) action = card.querySelector("button.next-question");
    if (!visible(action, doc) || action.matches(":disabled, [aria-disabled='true']")) return false;

    event.preventDefault();
    action.click();
    return true;
  }

  if (typeof module === "object" && module.exports) module.exports = { handlePracticeKey };
  else if (typeof document !== "undefined") {
    document.addEventListener("keydown", event => handlePracticeKey(event, document));
  }
})();
