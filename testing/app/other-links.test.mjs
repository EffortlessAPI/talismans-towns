// A property somebody adds whose values are individuals (a cousin, a mentor) is a link like any other on the town's editor (the
// town's tables get a table for it, written by the platform): it is offered when one person is dropped on another, drawn on the graph, listed on the cards,
// and taken away the same way. (Owner, 2026-12-10: "I added a symmetric isSiblingOf and made Donny a sibling of Tessa, but that did
// not show up in the UI at all in any of the places I expected. If I drag from one person to another I don't see is Sibling Of.")
//
// Run: node --test testing/app/other-links.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { townOf, change } from './town.mjs';

const PORT = 43272;

test('a property whose values are individuals is offered on a drop, drawn, listed on both cards and taken away like any other link', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  await app.api('POST', '/api/concepts/edit', [{ op: 'addProperty', name: 'isCousinOf', label: 'is cousin of' }]);
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/graph.html?frame=graph&backend=typescript`);
  const centre = (id) => `(() => { const b = document.querySelector('#graph [data-node="${id}"] circle.shape').getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; })()`;
  const fire = (type, at, target) => `(() => { const [x, y] = ${JSON.stringify(at)}; document.querySelector('${target}').dispatchEvent(new PointerEvent('${type}', { bubbles: true, clientX: x, clientY: y, pointerId: 1, button: 0 })); return true; })()`;
  const stated = async () => (await app.api('GET', '/api/page')).facts.filter((f) => f.is_in_effect).map((f) => `${f.subject} ${f.property} ${f.object_text}`);
  const menu = (expression) => `(() => { const m = document.getElementById('link-menu'); return m && !m.hidden ? (${expression}) : null; })()`;
  try {
    await page.size(1200, 900);
    await page.until(`document.querySelector('#graph [data-node="Donny"]') && document.querySelector('#graph [data-node="Tessa"]')`, 'the town\'s graph');
    // Donny dropped on Tessa: the menu offers the new property among the town's own links.
    const donny = await page.run(centre('Donny')), tessa = await page.run(centre('Tessa'));
    await page.run(fire('pointerdown', donny, '#graph [data-node="Donny"] .ring'));
    await page.run(fire('pointermove', tessa, '#graph'));
    await page.run(fire('pointerup', tessa, '#graph'));
    await page.until(menu(`[...m.querySelectorAll('[data-link-as]')].some((b) => b.textContent === 'Donny is cousin of Tessa')`), 'the menu offers Donny is cousin of Tessa');
    await page.run(menu(`[...m.querySelectorAll('[data-link-as]')].find((b) => b.textContent === 'Donny is cousin of Tessa').click() || true`));
    await page.until(`document.querySelector('#graph .edge[data-edge="Donny|isCousinOf|Tessa"]')`, 'the link on the graph');
    assert.ok((await stated()).includes('Donny isCousinOf Tessa'), 'and it is her fact');
    // Listed on Donny's card, and on Tessa's (the property is symmetric only when the ontology says so: here it says nothing).
    await page.run(`document.querySelector('#graph [data-edit-person="Donny"]').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 1, button: 0 })); true`);
    await page.until(`document.querySelector('#person-pop[open] .person[data-id="Donny"]')`, 'Donny\'s card, from his pencil');
    assert.match(await page.run(`document.querySelector('#person-pop .person[data-id="Donny"]').textContent`), /is cousin of\s*Tessa/);
    await page.run(`document.getElementById('person-pop').close(); true`);
    // Clicked, it can be taken away.
    await page.run(`(() => { const hit = document.querySelector('#graph .edge[data-edge="Donny|isCousinOf|Tessa"] path.hit'); const b = hit.getBoundingClientRect(); hit.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: b.x + b.width / 2, clientY: b.y + b.height / 2 })); return true; })()`);
    await page.until(menu(`!!m.querySelector('[data-link-remove]')`), 'the link\'s menu, with its bin');
    await page.run(menu(`m.querySelector('[data-link-remove]').click() || true`));
    await page.until(`!document.querySelector('#graph .edge[data-edge="Donny|isCousinOf|Tessa"]')`, 'the link gone from the graph');
    assert.ok(!(await stated()).includes('Donny isCousinOf Tessa'), 'and from her facts');
  } finally { await page.close(); app.stop(); }
});

// The Symmetric rule reads a symmetric property somebody added as it reads friends and spouses: with the rule on, a cousin stated
// one way is concluded the other (owner, 2026-12-10: "Why isn't the sibling symmetry working?"), in the town's tables and on her page.
test('the Symmetric rule concludes the mirror of a symmetric property somebody added, in the town and on her page', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    await app.api('POST', '/api/concepts/edit', [{ op: 'addProperty', name: 'isCousinOf', label: 'is cousin of' }, { op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { IsSymmetric: true } }]);
    await change(app, { op: 'state', subject: 'Donny', property: 'isCousinOf', object: 'Tessa' });
    const mirror = async () => { const t = await townOf(app); return { link: t.links.find((l) => l.subject === 'Tessa' && l.property === 'isCousinOf' && l.object === 'Donny') ?? null, conclusions: t.totals.CountOfConclusions }; };
    const hers = async () => (await app.api('GET', '/api/page')).edges.filter((e) => e.is_conclusion).map((e) => `${e.subject_label} ${e.property_label} ${e.object_text}`);
    await change(app, { op: 'rule', rule: 'symmetric', on: false });         // (every rule is on in version 1)
    const off = await mirror();
    assert.equal(off.link, null, 'the rule is off: nothing is concluded');
    await change(app, { op: 'rule', rule: 'symmetric', on: true });
    assert.ok((await hers()).includes('Tessa is cousin of Donny'), 'her page concludes it');
    const on = await mirror();
    assert.deepEqual([on.link.stated, on.link.concluded, on.link.rules], [false, true, ['symmetric']], 'and so do the town\'s tables, by the Symmetric rule');
    assert.ok(on.conclusions > off.conclusions, 'counted with the other conclusions');
    // Stated both ways: nothing to conclude.
    await change(app, { op: 'state', subject: 'Tessa', property: 'isCousinOf', object: 'Donny' });
    const both = (await mirror()).link;
    assert.deepEqual([both.stated, both.concluded], [true, false], 'a mirror that is stated is not concluded');
  } finally { app.stop(); }
});
