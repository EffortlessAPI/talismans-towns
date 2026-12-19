// Every concluded fact has the explainer's icon (owner, 2026-12-18: "All of the concluded facts need an explainer icon"): in What follows beside a stop, each line
// the rules concluded (and each contradiction, and each class the town defines) ends in a small i that carries the fact's own explainer marker, so pointing at it
// opens the rule and the facts behind it.
//
//   node --test testing/app/concluded-icons.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, CARD, showCard } from './town.mjs';

const PORT = 43896;

test('every line of What follows has the explainer icon, and the icon names the same row as its fact', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelectorAll('#inferences li:not(.none)').length > 3`, 'what follows from the facts');
    const lines = await page.run(`[...document.querySelectorAll('#inferences li:not(.none)')].map((li) => ({ text: li.textContent.trim().slice(0, 60), icons: li.querySelectorAll('.why-icon').length,
      same: [...li.querySelectorAll('.why-icon')].every((i) => { const mark = i.closest('[data-er-dag]'); const fact = li.querySelector('[data-er-dag]'); return !!mark && !!fact && mark.dataset.erRow === fact.dataset.erRow && mark.dataset.erDag === fact.dataset.erDag; }) }))`);
    assert.ok(lines.length > 3);
    assert.deepEqual(lines.filter((l) => l.icons !== 1), [], 'each line has one icon');
    assert.deepEqual(lines.filter((l) => !l.same), [], 'and it says why the same fact holds');
  } finally { await page.close(); app.stop(); }
});

// Pointing at the icon opens the explainer's card, the first time and every time, and it stays while the pointer is on it (owner, on camera,
// 2026-12-18, of "Hash Elementary is a Big school": "oh, and here I'm not even getting it ... Come on ... that's a whole other bug"; and of the
// card opened from the street: "If I hover over the F, it's meant to pop up the information about what makes it a big school ... If I could hover
// over it here, it would show us that it's just stated to be a school"). The icon is the thing pointed at, not a smaller mark beside it; a class
// on a card says why it holds whether it is stated, concluded or worked out; and a card in the street's small frame opens it too.
const centreOf = (sel) => `(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return null; el.scrollIntoView({ block: 'center' }); const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`;
// (the card that is read is .dag-hovercard; the shell round it is a band the pointer may cross without the card going)
const cardShown = `(() => { const c = document.querySelector('.dag-hovercard-shell .dag-hovercard'); if (!c) return null; const r = c.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + 20);
  return { text: c.textContent, box: [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom), innerWidth, innerHeight], onTop: !!top && c.contains(top),
    inside: r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1 && r.width > 100 && r.height > 60 }; })()`;
async function pointsAt(page, sel, what) {
  await page.until(`document.querySelector(${JSON.stringify(sel)}) && window.EffortlessExplainer`, what);
  const at = await page.run(centreOf(sel));
  await page.hover(2, 2);
  await page.hover(at[0] - 12, at[1]);
  await page.hover(at[0], at[1]);
  await page.until(cardShown, `the explainer's card for ${what}`);
  const first = await page.run(cardShown);
  await new Promise((r) => setTimeout(r, 6500));                 // long enough for the page to look at the town again
  const still = await page.run(cardShown);
  assert.ok(still, `the card for ${what} stays while the pointer is on the icon`);
  assert.ok(still.inside && still.onTop, `and it is inside the frame and over everything else, where it can be read (${JSON.stringify([still.box, still.onTop])})`);
  await page.hover(2, 2);
  await page.until(`!document.querySelector('.dag-hovercard-shell')`, 'the card goes when the pointer leaves');
  return first.text;
}

test('pointing at the icon of a class the town works out opens its explainer, in the lists beside a stop', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(900, 900);
    await change(app, { op: 'set', values: { BigSchoolMinSize: 1 } });
    const line = `#defined li [data-er-row="BremenElementary"].why-icon`;
    for (const turn of ['the first time', 'again', 'and again']) {
      const text = await pointsAt(page, line, `Bremen Elementary is a Big school (${turn})`);
      assert.match(text, /BigSchoolMinSize|big school min size/i, 'it says what makes a school big: the setting it reads');
    }
  } finally { await page.close(); app.stop(); }
});

test('on a card in a frame as small as the street\'s, a class that is worked out and one that is stated each say why on their icon', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}${CARD}`);
  try {
    await page.size(380, 520);
    await change(app, { op: 'set', values: { BigSchoolMinSize: 1 } }, { op: 'state', subject: 'BremenElementary', property: 'isA', object: 'School' });
    await showCard(page, 'BremenElementary');
    const worked = await pointsAt(page, `#person-pop .chip.defined[data-defined="BigSchool"] .why-icon`, 'the Big school chip');
    assert.match(worked, /BigSchoolMinSize|big school min size/i);
    const stated = await pointsAt(page, `#person-pop .chip.stated[data-class="School"] .why-icon`, 'the School chip, which is stated');
    assert.match(stated, /stated/i, 'a stated class says it is stated');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "The help popups in the profile pages go away when we try to expand any explanation, because the profile goes away and the whole thing disappears."
// The explainer's card is drawn on the page, outside the profile; a press inside it is the explainer's, and the profile stays.
test('pressing inside the explainer\'s card, opened from a profile, does not close the profile', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}${CARD}`);
  try {
    await page.size(380, 520);
    await change(app, { op: 'set', values: { BigSchoolMinSize: 1 } });
    await showCard(page, 'BremenElementary');
    const sel = `#person-pop .chip.defined[data-defined="BigSchool"] .why-icon`;
    await page.until(`document.querySelector(${JSON.stringify(sel)}) && window.EffortlessExplainer`, 'the Big school chip');
    const at = await page.run(centreOf(sel));
    await page.hover(2, 2); await page.hover(at[0] - 12, at[1]); await page.hover(at[0], at[1]);
    await page.until(cardShown, 'the explainer card');
    const inCard = await page.run(`(() => { const r = document.querySelector('.dag-hovercard-shell .dag-hovercard').getBoundingClientRect(); return [r.left + r.width / 2, r.top + 20]; })()`);
    await page.click(inCard[0], inCard[1]);
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await page.run(`!!document.getElementById('person-pop')?.open`), true, 'the profile is still there after a press in the explainer');
    assert.ok(await page.run(`!!document.querySelector('.dag-hovercard-shell, #effortless-explainer-modal:not(.hidden)')`), 'and so is the explanation');
  } finally { await page.close(); app.stop(); }
});
