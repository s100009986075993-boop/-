const test = require("node:test");
const assert = require("node:assert/strict");
const { handlePracticeKey } = require("../practice-keys");

function fixture({ answered = false, hidden = false, modal = false, roleModal = null, selectedText = false } = {}) {
  const clicks = [];
  const visible = extra => ({
    closest: () => null, getClientRects: () => [1], matches: () => false, ...extra,
  });
  const options = Array.from({length:4}, (_, i) => visible({ click: () => clicks.push(i + 1) }));
  const next = visible({ click: () => clicks.push("next") });
  const submit = visible({ click: () => clicks.push("submit") });
  const group = { dataset: { answered: answered ? "true" : undefined }, querySelectorAll: selector => {
    assert.equal(selector, "button.option"); return options;
  } };
  const card = visible({
    closest: () => hidden ? {} : null,
    querySelector: selector => selector === ".question-options" ? group
      : selector === "button.next-question" ? next : submit,
  });
  const document = {
    activeElement: null,
    querySelector: selector => selector === "dialog[open]" ? (modal ? {} : null)
      : selector === "#practice #quiz .question-card" ? card : null,
    querySelectorAll: () => roleModal ? [roleModal] : [],
    defaultView: { getComputedStyle: el => ({ visibility: el.visibility ?? "visible" }) },
  };
  return { document, options, next, group, card, clicks };
}

function press(document, key, extra = {}) {
  const event = { key, preventDefault() { this.defaultPrevented = true; }, ...extra };
  const handled = handlePracticeKey(event, document);
  return { handled, prevented: !!event.defaultPrevented };
}

test("1–4 click only the actual answer options; Enter cannot submit a choice", () => {
  const f = fixture();
  for (const key of ["1", "2", "3", "4"]) assert.deepEqual(press(f.document, key), {handled:true, prevented:true});
  assert.deepEqual(press(f.document, "Enter"), {handled:false, prevented:false});
  assert.deepEqual(press(f.document, "5"), {handled:false, prevented:false});
  assert.deepEqual(f.clicks, [1,2,3,4]);
});

test("Enter advances only once rendered in an answered question", () => {
  const f = fixture({answered:true});
  assert.equal(press(f.document, "2").handled, false);
  assert.deepEqual(press(f.document, "Enter"), {handled:true, prevented:true});
  f.next.matches = () => true;
  assert.equal(press(f.document, "Enter").handled, false);
  assert.deepEqual(f.clicks, ["next"]);
});

test("eliminated, unavailable, CSS-hidden and non-practice targets are inert", () => {
  const f = fixture();
  f.options[0].matches = () => true;
  f.options[1].visibility = "hidden";
  f.options[2].getClientRects = () => [];
  f.options.pop();
  for (const key of ["1", "2", "3", "4"]) assert.deepEqual(press(f.document, key), {handled:false, prevented:false});
  assert.deepEqual(f.clicks, []);
  assert.equal(press(fixture({hidden:true}).document, "1").handled, false);
  const empty = fixture();
  empty.document.querySelector = () => null;
  assert.equal(press(empty.document, "1").handled, false);
});

test("modifier keys, repeat, composition and cancelled events do not interfere", () => {
  const f = fixture();
  for (const fields of [{altKey:true}, {ctrlKey:true}, {metaKey:true}, {shiftKey:true},
    {repeat:true}, {isComposing:true}, {keyCode:229}, {defaultPrevented:true}]) {
    assert.equal(press(f.document, "1", fields).handled, false);
  }
  assert.deepEqual(f.clicks, []);
});

test("editable, native-interactive and modal contexts retain the keyboard", () => {
  const f = fixture();
  const remoteControl = { closest() { return {}; } };
  const editable = { isContentEditable:true };
  assert.deepEqual(press(f.document, "1", {target:remoteControl}), {handled:false, prevented:false});
  assert.equal(press(f.document, "2", {composedPath:() => [{},editable]}).handled, false);
  f.document.activeElement = remoteControl;
  assert.equal(press(f.document, "2").handled, false);
  assert.equal(press(fixture({modal:true}).document, "1").handled, false);
  assert.equal(press(fixture({roleModal:{closest:()=>null,getClientRects:()=>[1]}}).document, "1").handled, false);
  assert.equal(press(fixture({roleModal:{closest:()=>({}),getClientRects:()=>[]}}).document, "1").handled, true);
  assert.deepEqual(f.clicks, []);
});
