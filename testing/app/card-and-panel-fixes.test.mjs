// Four small things a film of the first stop found (2026-12-14): a card offers only what is ticked; a ring at the top of the "not linked yet" row can be
// grabbed; the Town panel's header and message never cover the row scrolled under them.
//
// Run: node --test testing/app/card-and-panel-fixes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { townOf, isIn, CARD, showCard } from './town.mjs';

const PORT = 43691;

test('a card offers "has age" only while it is ticked; a ring at the top of the not-linked-yet row is grabbable', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const graph = await openPage(`http://127.0.0.1:${PORT}/v2/graph.html?frame=graph&backend=typescript`);
  const cards = await openPage(`http://127.0.0.1:${PORT}${CARD}`);
  try {
    await graph.size(1300, 1000);
    await app.api('POST', '/api/town/reset/empty-town');
    await graph.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await graph.until(`document.getElementById('join-open') && !document.getElementById('join-open').hidden`, 'the plus');
    for (const who of ['Martin', 'Donny']) {
      await graph.run(`document.getElementById('join-open').click()`);
      await graph.until(`document.querySelector('[data-plus-join="${who}"]')`, `${who} in the plus`);
      await graph.run(`document.querySelector('[data-plus-join="${who}"]').click()`);
      await graph.until(`document.querySelector('#graph [data-node="${who}"]')`, `${who} on the graph`);
    }
    // 3. the ring's top is the ring, not the caption over it
    const hit = await graph.run(`(() => { const r = document.querySelector('#graph [data-node="Martin"] .ring').getBoundingClientRect();
      const el = document.elementFromPoint(r.left + r.width / 2, r.top + 2); return !!(el && el.closest('.ring')); })()`);
    assert.equal(hit, true, 'the top of Martin\'s ring takes the pointer');
    // 1. the card: nothing about age while has age is off
    await cards.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await showCard(cards, 'Martin');
    assert.equal(await cards.run(`document.querySelectorAll('#person-pop .person [data-value]').length`), 0, 'no value box on a card while its property is off');
    assert.equal(await cards.run(`document.querySelectorAll('#person-pop .person [data-name]').length`), 1, 'the name is always there');
  } finally { await graph.close(); await cards.close(); app.stop(); }
});

test('the Town panel\'s header does not cover what is scrolled to the top of it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/graph.html?frame=town&backend=typescript`);
  try {
    await page.size(640, 764);
    await app.api('POST', '/api/town/reset/empty-town');
    await page.run(`location.reload()`);
    await new Promise((r) => setTimeout(r, 1200));
    await page.until(`document.getElementById('town-save-name')`, 'the unsaved row');
    // a saved version puts a message in the header; it is that message that covered the row scrolled under it
    await page.run(`(() => { const n = document.getElementById('town-save-name'); n.value = 'a name'; n.dispatchEvent(new Event('input')); document.getElementById('town-save').click(); })()`);
    await page.until(`(document.getElementById('message')?.textContent || '').trim().length > 0`, 'the message after Save');
    const hits = await page.run(`(() => [...document.querySelectorAll('#town-pop [data-rule], #town-pop [data-define]')].slice(0, 6).map((el) => { const li = el.closest('li') || el;
      li.scrollIntoView({ block: 'start' }); const r = li.getBoundingClientRect(); const hit = document.elementFromPoint(r.left + 6, r.top + r.height / 2); return !!hit && li.contains(hit); }))()`);
    assert.ok(hits.length > 0 && hits.every(Boolean), `each pick scrolled to the top is what a click lands on (${hits})`);
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "The textboxes need to be better aligned - and boolean values need to be checkboxes." On a profile, every value a person says of themselves is a box in one column
// (the same left edge, the same width), and a yes/no value (is juggler) is a tick box that states it when ticked and takes it back when cleared.
test('a profile\'s values line up in one column, and a yes/no value is a tick box', async () => {
  const { startApp } = await import('../her-app/lib.mjs');
  const { openPage } = await import('./browser.mjs');
  const { CARD, showCard, townOf, valueOf } = await import('./town.mjs');
  const port = 43905, app = await startApp({ engine: 'typescript', port });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`);
  try {
    await page.size(380, 700);
    await showCard(page, 'Otto');
    const boxes = await page.run(`[...document.querySelectorAll('#person-pop .person [data-value]')].map((i) => { const r = i.getBoundingClientRect(); return { p: i.dataset.value, type: i.type, left: Math.round(r.left), width: Math.round(r.width) }; })`);
    assert.ok(boxes.length >= 4, `a box for each kind of value: ${JSON.stringify(boxes)}`);
    assert.equal(boxes.find((b) => b.p === 'isJuggler')?.type, 'checkbox', 'is juggler is a tick box');
    const texts = boxes.filter((b) => b.type !== 'checkbox');
    assert.equal(new Set(boxes.map((b) => b.left)).size, 1, `every box starts at one left edge: ${JSON.stringify(boxes)}`);
    assert.equal(new Set(texts.map((b) => b.width)).size, 1, `and the text boxes are one width: ${JSON.stringify(texts)}`);
    await page.click(...(await page.run(`(() => { const r = document.querySelector('#person-pop [data-value="isJuggler"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`)));
    for (let i = 0; i < 40 && valueOf(await townOf(app), 'Otto', 'isJuggler') !== true; i++) await new Promise((r) => setTimeout(r, 150));
    assert.equal(valueOf(await townOf(app), 'Otto', 'isJuggler'), true, 'ticked, it is stated');
    await page.until(`document.querySelector('#person-pop [data-value="isJuggler"]')?.checked === true`, 'and shown ticked');
    await page.click(...(await page.run(`(() => { const r = document.querySelector('#person-pop [data-value="isJuggler"]').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`)));
    for (let i = 0; i < 40 && valueOf(await townOf(app), 'Otto', 'isJuggler') !== null; i++) await new Promise((r) => setTimeout(r, 150));
    assert.equal(valueOf(await townOf(app), 'Otto', 'isJuggler'), null, 'cleared, it is taken back');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "Adding a property should be something that we can add with a boolean - not just number or text." The card's Add a property offers yes / no, and what it adds is a tick box.
test('Add a property on a card offers yes / no, and a yes / no column is what it asks for', async () => {
  const port = 43906, app = await startApp({ engine: 'typescript', port });
  const page = await openPage(`http://127.0.0.1:${port}${CARD}`);
  try {
    await page.size(380, 800);
    await showCard(page, 'Otto');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#person-pop [data-add-property] input[type="radio"]')].map((r) => r.value)`), ['string', 'integer', 'boolean', 'link'], 'text, number, yes / no, a person');
    await page.run(`(() => { window.__sent = []; const f0 = window.fetch; window.fetch = (u, o) => { if (String(u).includes('/api/concepts/edit')) window.__sent.push(String(o?.body)); return f0(u, o); }; return 1; })()`);
    await page.run(`(() => { const f = document.querySelector('#person-pop [data-add-property]'); f.closest('details').open = true; f.querySelector('input[type="text"]').value = 'is hungry'; f.querySelector('input[value="boolean"]').checked = true; f.requestSubmit(); return 1; })()`);
    // What it asks the platform for is a yes / no column (the new column then shows as a tick box on a card: `p.boolean`, held by the first test here).
    await page.until(`window.__sent.some((b) => b.includes('"datatype":"boolean"') && b.includes('isHungry'))`, 'a yes / no column asked for');
  } finally { await page.close(); app.stop(); }
});
