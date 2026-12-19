// The town's tables are computed by every engine of the platform, and every engine says the same.
//
// The tables are a rulebook the platform writes from the stored rulebook (app/lib/tables.mjs), so they are run like any
// rulebook: by the generated TypeScript, by the generated Postgres views over a database of the app's own, and by the
// generated OWL and SHACL rules (app/lib/tables-engine.mjs runs lib/engines.mjs over the tables' folder). This holds the
// three to each other on a running app, fact for fact, total for total and cell for cell:
//
// - as the tests' town stands (its fields are not the build's: each engine's part is made by the catalog for them, once
//   on this machine, which needs the `effortless` command and the network);
// - after a rule is switched off, a fact is stated and a setting is changed;
// - the Postgres stop's page (GET /api/tables/view) says which engine computed what it lists;
// - the comparison the header's Compare runs for the stored rulebook, run for the tables (POST /api/tables/conformance):
//   no cell differs between the engines.
//
// Run: node --test testing/tables/tables-engines.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43875;
const ENGINES = ['typescript', 'postgres', 'owl'];

test('the town\'s tables say the same on TypeScript, on Postgres and on the OWL and SHACL rules, after every kind of change', { timeout: 20 * 60 * 1000 }, async () => {
  const app = await startApp({ port: PORT, engine: 'typescript' });
  const ask = async (engine, method, url, body) => {
    const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { method, headers: { 'content-type': 'application/json', 'X-ERB-Backend': engine }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${url} on ${engine}: ${j.error}`);
    return j;
  };
  // What an engine says of the town, in an order that does not depend on the engine.
  const said = async (engine) => {
    const f = await ask(engine, 'GET', '/api/tables/facts');
    assert.equal(f.by, engine, `the tables are computed by the engine asked for (${engine})`);
    const line = (x) => JSON.stringify(x);
    return { ms: f.ms, totals: f.totals,
      links: f.links.map((l) => line([l.subject, l.property, l.object, l.stated, l.concluded])).sort(),
      classes: f.classes.map((c) => line([c.individual, c.class, c.stated, c.concluded])).sort(),
      values: f.values.map((v) => line([v.individual, v.property, String(v.value)])).sort(),
      checks: f.checks.map((c) => line([c.kind, c.terms, c.subject, c.object])).sort() };
  };
  let held = 0;
  const same = async (where) => {
    const first = await said(ENGINES[0]);
    for (const engine of ENGINES.slice(1)) {
      const other = await said(engine);
      for (const part of ['links', 'classes', 'values', 'checks', 'totals']) assert.deepEqual(other[part], first[part], `${where}: ${engine} and ${ENGINES[0]} say different ${part}`);
    }
    held += first.links.length + first.classes.length + first.values.length;
    return first;
  };
  try {
    const start = await same('as the town stands');
    assert.ok(start.links.length > 10 && start.classes.length > 3, `the tables hold ${start.links.length} links and ${start.classes.length} class memberships`);

    await ask('typescript', 'POST', '/api/town/edit', { ops: [{ op: 'rule', rule: 'symmetric', on: false }] });
    const off = await same('Symmetric off');
    assert.ok(off.links.length < start.links.length, 'with Symmetric off every engine concludes fewer links');
    await ask('typescript', 'POST', '/api/town/edit', { ops: [{ op: 'rule', rule: 'symmetric', on: true }] });

    const town = await ask('typescript', 'GET', '/api/town');
    const [a, b] = town.individuals.filter((i) => town.isA.some((m) => m.individual === i.id && m.class === 'Person')).map((i) => i.id);
    await ask('postgres', 'POST', '/api/town/edit', { ops: [{ op: 'state', subject: a, property: 'isSpouseOf', object: b }, { op: 'state', subject: a, property: 'hasFavoriteColor', value: 'teal' }] });
    const stated = await same('a marriage and a color stated');
    assert.ok(stated.links.some((l) => l === JSON.stringify([a, 'isSpouseOf', b, true, false])) && stated.values.some((v) => v === JSON.stringify([a, 'hasFavoriteColor', 'teal'])), 'the fact and the value are in every engine\'s answer');

    const size = town.world.BigSchoolMinSize;
    await ask('owl', 'POST', '/api/town/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 1 } }] });
    const small = await same('a school is big from one student');
    assert.ok(small.classes.some((c) => JSON.parse(c)[1] === 'BigSchool'), 'and every engine says a school is big');
    await ask('typescript', 'POST', '/api/town/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: size } }] });

    // A class the town did not have, a kind of Person, and a newcomer stated to be one: the tables get the class (their fields change, so each
    // engine's part is made for them), and every engine says he is one and concludes that he is a Person.
    await ask('typescript', 'POST', '/api/town/edit', { ops: [{ op: 'join', label: 'Mr. Carter' }, { op: 'class', label: 'Mechanic', subClassOf: 'Person' },
      { op: 'state', subject: 'MrCarter', property: 'isA', object: 'Mechanic' }, { op: 'rule', rule: 'subclass', on: true }] });
    const classed = await same('a class added and somebody stated to be one');
    assert.ok(classed.classes.includes(JSON.stringify(['MrCarter', 'Mechanic', true, false])), 'every engine says he is a Mechanic, as stated');
    assert.ok(classed.classes.includes(JSON.stringify(['MrCarter', 'Person', false, true])), 'and concludes that he is a Person: a Mechanic is a kind of Person');

    // The page of the Postgres stop: every table with its fields and values, and which engine computed them.
    for (const engine of ENGINES) {
      const view = await ask(engine, 'GET', '/api/tables/view');
      assert.equal(view.engine, engine);
      assert.ok(view.computedBy && view.tables.length > 5 && view.tables.every((t) => t.key && Array.isArray(t.rows) && t.fields.length), `${engine}: the tables are listed with their fields and rows`);
      const sources = view.tables.find((t) => t.name === 'ERBFactSources').rows;
      assert.ok(sources.length > 5 && view.classProperty, 'with the contract that says where each fact is stated, and the property a class is said with');
    }

    // The engines compared cell for cell, by the conformance harness's own rule.
    const compared = await ask('typescript', 'POST', '/api/tables/conformance');
    assert.equal(compared.engines.length, ENGINES.length, `every engine is compared (left out: ${compared.skipped.map((s) => `${s.id}: ${s.reason}`).join('; ')})`);
    assert.ok(compared.cells > 500, `${compared.cells} cells compared`);
    assert.deepEqual([compared.differingCount, compared.missingRowCount], [0, 0], `no cell differs between the engines: ${JSON.stringify(compared.differing.slice(0, 5))}`);
    console.log(`# the town's tables: ${held} facts held equal on ${ENGINES.join(', ')}; ${compared.cells} cells compared, none differing`);
  } finally { app.stop(); }
});
