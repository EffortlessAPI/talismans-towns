// The menu a drop from one individual onto another opens (beside a stop, on the graph): it is there when the pointer is let go, and its kinds of link
// are always in the same order (by what they say), whichever way the menu was opened.
//
// Run: node --test testing/app/link-menu.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

test('a drop onto another individual opens the menu at once, and its links are in order', async () => {
  const app = await startApp({ engine: 'typescript', port: 43283 });
  const page = await openPage('http://127.0.0.1:43283/v2/graph.html?frame=graph');
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelector('#graph [data-node="Otto"]') && document.querySelector('#graph [data-node="Dax"]')`, 'the graph');
    const ring = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Otto"] .ring').getBoundingClientRect(); return [r.right - 2, r.y + r.height / 2]; })()`);
    const to = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Dax"] .shape').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.drag(ring[0], ring[1], to[0], to[1]);
    // Straight away: no further movement of the pointer.
    const menu = await page.run(`(() => { const m = document.getElementById('link-menu'); return m && !m.hidden ? [...m.querySelectorAll('[data-link-as]:not([data-link-instead])')].map((b) => b.textContent.replace(/^Otto | Dax$/g, '')) : null; })()`);
    assert.ok(menu && menu.length > 3, `the menu is up when the pointer is let go: ${menu}`);
    const sorted = [...menu].sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
    assert.deepEqual(menu, sorted, `in the same order every time: ${menu}`);
  } finally { await page.close(); app.stop(); }
});

// Add property (owner, 2026-12-18: "When we drag and drop a property from one node to another in the town graph - it pops up the predicates that are enabled. It
// should also add an 'Add Property' button - that brings up a choice of currently disabled predicates. And then it should use/choose that new predicate in
// order to complete the edge."): the menu offers what the town does not have yet, and the one chosen is switched on and states this very link.
test('the menu\'s Add property lists the links the town does not have, and the one chosen is switched on and used for the link', async () => {
  const app = await startApp({ engine: 'typescript', port: 43284 });
  const page = await openPage('http://127.0.0.1:43284/v2/graph.html?frame=graph');
  try {
    await page.size(1300, 900);
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'property', property: 'isFriendOf', on: false }] });
    await page.until(`document.querySelector('#graph [data-node="Otto"]') && document.querySelector('#graph [data-node="Dax"]')`, 'the graph');
    const drop = async () => {
      const ring = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Otto"] .ring').getBoundingClientRect(); return [r.right - 2, r.y + r.height / 2]; })()`);
      const to = await page.run(`(() => { const r = document.querySelector('#graph [data-node="Dax"] .shape').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
      await page.drag(ring[0], ring[1], to[0], to[1]);
      await page.until(`document.getElementById('link-menu') && !document.getElementById('link-menu').hidden`, 'the menu');
    };
    await drop();
    const kinds = () => page.run(`[...document.querySelectorAll('#link-menu [data-link-as]:not([data-link-instead])')].map((b) => b.textContent)`);
    assert.ok(!(await kinds()).some((t) => /friend/.test(t)), 'is friend of is not in the town, so it is not among the kinds');
    await page.run(`document.querySelector('#link-menu [data-link-add]').click()`);
    const absent = await page.run(`[...document.querySelectorAll('#link-menu [data-link-enable]')].map((b) => b.textContent)`);
    assert.ok(absent.some((t) => /friend/.test(t)), `Add property lists what the town does not have: ${absent}`);
    await page.run(`[...document.querySelectorAll('#link-menu [data-link-enable]')].find((b) => /friend/.test(b.textContent)).click()`);
    const until = Date.now() + 15000; let linked = false;
    while (!linked && Date.now() < until) {
      const t = await app.api('GET', '/api/town');
      linked = t.properties.find((r) => r.PropertyId === 'isFriendOf').IsOutOfOntology !== true && t.links.some((l) => l.property === 'isFriendOf' && l.stated && [l.subject, l.object].sort().join() === 'Dax,Otto');
      if (!linked) await new Promise((r) => setTimeout(r, 250));
    }
    assert.ok(linked, 'is friend of is in the town now, and Otto and Dax are friends');
  } finally { await page.close(); app.stop(); }
});
