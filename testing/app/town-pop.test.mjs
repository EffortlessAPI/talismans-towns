// The town's ontology in one pop-up beside a stop (owner, 2026-12-13): who is in the town, which properties a fact can be stated
// with (each in the ontology or not), the rules, the settings, the two towns to start again from (the full town, which is version 1,
// and the basic one), and Leave town, which empties all of it. A property taken out keeps its facts in her ontology, none in effect:
// ticked again, they are back.
//
// Run: node --test testing/app/town-pop.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { townOf, change, isIn, holds, linksOf, are, ruleIsOn, CLASS_SWITCHES } from './town.mjs';

const PORT = 43471;
const statement = async (app, id) => (await app.api('GET', '/api/town-admin/tables/Statements')).rows.find((r) => r.StatementId === id);
test('a property taken out of the ontology keeps its facts, none in effect; put back, they are there again', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    assert.ok(holds(await townOf(app), 'Donny', 'isFriendOf', 'Dax'), 'the seed: Donny is friend of Dax');
    await change(app, { op: 'property', property: 'isFriendOf', on: false });
    const out = await townOf(app);
    assert.equal(isIn(out, 'isFriendOf'), false);
    assert.equal(linksOf(out, 'isFriendOf').length, 0, 'no friendship holds in the town');
    assert.equal((await statement(app, 'Donny|isFriendOf|Dax')).IsStated, true, 'the rulebook keeps the fact, stated');
    assert.equal((await app.api('GET', '/api/town-admin/tables/Properties')).rows.find((r) => r.PropertyId === 'isFriendOf').IsOutOfOntology, true, 'and says the property is not in the ontology');
    await change(app, { op: 'property', property: 'isFriendOf', on: true });
    assert.ok(holds(await townOf(app), 'Donny', 'isFriendOf', 'Dax'), 'ticked again, the friendship is back');
  } finally { app.stop(); }
});

test('the full town is version 1 with everything on; the basic town is her family, with the rest kept switched off', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  try {
    const full = await townOf(app);
    assert.ok(full.rules.every((r) => r.IsEnabled === true) && CLASS_SWITCHES.every((k) => full.world[k] === true), 'every rule is on in version 1');
    assert.ok(full.properties.every((r) => isIn(full, r.PropertyId)), 'and every property');
    // (who says a fact of a kind: a link's subject, or whoever says a value)
    const said = (t, p) => [...t.links.filter((l) => l.property === p && l.stated).map((l) => l.subject), ...t.values.filter((v) => v.property === p).map((v) => v.individual)].sort();
    const EXTRA = ['hasAddress', 'hasFavoriteColor', 'isJuggler', 'isSiblingOf'];
    assert.deepEqual(said(full, 'isSiblingOf'), ['Donny'], 'siblings');
    assert.deepEqual(said(full, 'isJuggler'), ['Tessa'], 'a juggler');
    assert.equal(said(full, 'hasAddress').length, 6, 'everybody\'s address');
    assert.ok(full.individuals.some((r) => r.id === 'BremenHigh'));

    const resets = (await app.api('GET', '/api/town/resets')).resets.map((r) => r.id);
    assert.deepEqual(resets, ['full-town', 'basic-town', 'empty-town']);
    await app.api('POST', '/api/town/reset/basic-town');
    const basic = await townOf(app);
    assert.ok(!basic.individuals.some((r) => r.id === 'BremenHigh'), 'Bremen High has left');
    assert.deepEqual(EXTRA.map((p) => said(basic, p).length), [0, 0, 0, 0], 'no colour, address, juggler or sibling holds');
    assert.deepEqual(basic.properties.filter((r) => !isIn(basic, r.PropertyId)).map((r) => r.PropertyId).sort(), EXTRA);
    assert.equal(are(basic, 'BigSchool').length, 0, 'the basic town has no big school (her page has none)');
    assert.equal(ruleIsOn(basic, 'chain'), false, 'the bells and whistles are off');
    assert.equal((await statement(app, 'Tessa|isJuggler|true')).IsStated, true, 'the juggler is kept in the rulebook');
    assert.ok((await app.api('GET', '/api/town-admin/changes')).unsavedTotal > 0, 'unsaved, like any change');

    await app.api('POST', '/api/town/reset/full-town');
    const again = await townOf(app);
    assert.deepEqual(EXTRA.map((p) => said(again, p)), EXTRA.map((p) => said(full, p)), 'the full town is back');
    assert.ok(again.individuals.some((r) => r.id === 'BremenHigh'));
  } finally { app.stop(); }
});

// Found by the owner (2026-12-13): Donny stated a Student was counted in "Stated facts 3" and not listed under What is stated, which
// listed only the links. Every stated fact is listed: a class stated of somebody, a value (an age, a grade level, a role), and a value
// of a property the model has no column for (a favorite color); the list is as long as the town's own count of stated facts.
test('What is stated lists every stated fact, not only the links: as many lines as the count says', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/v2/graph.html?frame=graph&backend=typescript`);
  try {
    await page.size(1300, 1000);
    await page.until(`document.querySelector('#graph [data-node="Martin"]') && document.querySelectorAll('#stated li').length`, 'the graph and what is stated');
    const lines = () => page.run(`[...document.querySelectorAll('#stated li')].map((li) => [...li.querySelectorAll('.triple > *')].map((e) => e.textContent.trim()).join(' '))`);
    const said = await lines();
    for (const line of ['Donny is a Person', 'Donny has grade level 4', 'Donny has role Student', 'Donny has favorite color royalblue', 'Tessa is juggler true', 'Bremen High is a School']) assert.ok(said.includes(line), `${line}, in ${JSON.stringify(said)}`);
    const count = Number((await townOf(app)).totals.CountOfStatedFacts);
    assert.equal(said.length, count, 'as many lines as the count of stated facts');
    // Stated on Donny's card, Student is listed at once.
    await change(app, { op: 'state', subject: 'Donny', property: 'isA', object: 'Student' });
    await page.run(`window.dispatchEvent(new MessageEvent('message', { data: { type: 'erb-look' }, origin: location.origin })); true`);
    await page.until(`[...document.querySelectorAll('#stated li')].some((li) => [...li.querySelectorAll('.triple > *')].map((e) => e.textContent.trim()).join(' ') === 'Donny is a Student')`, 'Donny is a Student, listed');
  } finally { await page.close(); app.stop(); }
});
