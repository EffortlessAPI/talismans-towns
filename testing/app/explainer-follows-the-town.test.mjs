// What the explainer opens behind a value is computed by the town's tables AS THEY ARE, not as the last build wrote them.
//
// Owner, 2026-12-19, of a town to which the conversation had added a kind of fact (occupation, said of a Person) and a newcomer who has one:
// the card said "Person, concluded", and the explainer behind it said "is person concluded = blank, is person = blank, is stated person =
// blank": "both blank ... and yet somehow it concludes true. This feels pretty big bug, no?" The town was right (the domain of occupation makes
// him a Person, on every engine); the explainer was the build's, whose formulas have no occupation, run over this town's rows.
//
// The explainer of the tables is made for the fields the town has, as each engine's part is (lib/tables-engine.mjs): the build's while the
// fields are the build's, else one the catalog writes the first time it is asked for. The page takes it in place (the explainer's own
// stamp.json), and no mark opens before the explainer is this town's.
//
//   node --test testing/app/explainer-follows-the-town.test.mjs        (calls the catalog: a minute or two the first time)
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change, townOf, CARD, showCard } from './town.mjs';

const PORT = 43893;
const BASE = `http://127.0.0.1:${PORT}/town-tables/explainer/rulebook-explainer-dag`;

test('the explainer behind a conclusion is the town\'s own: a kind of fact added while the app runs is in its rules and in what it computes', { timeout: 10 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const stamp = async () => { const r = await fetch(`${BASE}/stamp.json`); assert.ok(r.ok, `stamp.json answered ${r.status}: ${await r.clone().text()}`); return (await r.json()).stamp; };
  const text = async (file) => (await fetch(`${BASE}/${file}`, { cache: 'no-store' })).text();
  const page = await openPage(`http://127.0.0.1:${PORT}${CARD}`, { timeoutMs: 180000 });
  try {
    const before = await stamp();
    assert.ok(!/"Occupation"/.test(await text(`embedded-graph.js?v=${before}`)), 'the town has no occupation yet');

    // A kind of fact the build's tables have no field for, said of a newcomer. It is said of a Person, so whoever has one is a Person.
    await app.api('POST', '/api/concepts/edit', [{ op: 'addColumn', table: 'Person', name: 'occupation', label: 'occupation', datatype: 'string' }]);
    await change(app, { op: 'join', label: 'Mr. Carter' }, { op: 'state', subject: 'MrCarter', property: 'occupation', value: 'mechanic' }, { op: 'rule', rule: 'domain', on: true });
    const town = await townOf(app);
    assert.ok(town.isA.some((m) => m.individual === 'MrCarter' && m.class === 'Person' && m.concluded && !m.stated), 'the town concludes that he is a Person');

    // The explainer served is another one now, and it knows the new kind of fact: in its rules and in the TypeScript its witness runs.
    const after = await stamp();
    assert.notEqual(after, before, 'the explainer is made again for the fields the town has now');
    assert.ok(/"Occupation"/.test(await text(`embedded-graph.js?v=${after}`)), 'its rules name the new field');
    assert.ok(/Occupation/.test(await text('typescript/erb_sdk.ts')), 'and so does the engine its witness computes with');

    // In the page: what opens behind "Person, concluded" computes what the town computes.
    await showCard(page, 'MrCarter');
    const icon = '.person[data-id="MrCarter"] [data-class="Person"] .why-icon';
    await page.until(`document.querySelector(${JSON.stringify(icon)}) && window.EffortlessExplainer`, 'the icon of the concluded class');
    const at = await page.run(`(() => { const r = document.querySelector(${JSON.stringify(icon)}).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; })()`);
    await page.hover(2, 2);
    await page.hover(at[0] - 10, at[1]);
    await page.hover(at[0], at[1]);
    const witness = `(() => { const c = document.querySelector('.dag-hovercard-shell .dag-hovercard'); const tree = c && c.querySelector('.dag-w-tree'); return tree ? tree.textContent.replace(/\\s+/g, ' ') : null; })()`;
    const said = await page.until(`(() => { const t = ${witness}; return t && !/is person concluded = blank/.test(t) ? t : null; })()`, 'a witness that does not say "is person concluded = blank"');
    assert.match(said, /is person concluded/, 'the card is about the conclusion');
    assert.ok(!/is person = blank/.test(said), `and the value it came from is not blank either: ${said}`);
    assert.equal(await page.run(`window.__EFFORTLESS_EXPLAINER__.stamp`), after, 'the page holds the explainer the server serves');
    console.log(`# what the card says behind "Person, concluded": ${said.slice(0, 400)}`);

    // The change taken back, the explainer is the one of before.
    await app.api('POST', '/api/edits/undo');
    await app.api('POST', '/api/edits/undo');
    assert.equal(await stamp(), before, 'with the kind of fact gone the explainer is the earlier one again');
  } finally { await page.close(); app.stop(); }
});
