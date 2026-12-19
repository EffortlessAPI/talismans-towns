// The town's tables compute in the running app, by their own engine, and say what the stored rulebook's engine says
// after every change.
//
// The tables are written from the live rows by the platform, and their engine is the TypeScript written for their
// fields (app/lib/tables-engine.mjs). This walks a running app through the kinds of change a person makes and, after
// each, holds the two computations to each other: the stored rulebook's own (statements and rule applications, GET
// /api/town-admin/tables/Statements?computed=1) and the tables' (GET /api/tables/facts, read through their
// ERBFactSources rows). They share no formula.
//
// - as the town stands; with a rule switched off; with a fact stated; with a fact taken away;
// - with a kind of fact the build never saw (a symmetric property added in the concept form, and a fact of it): the
//   tables gain a table, so their engine is written and compiled again for them (the catalog's rulebook-to-typescript:
//   this needs the `effortless` command and the network), and the Symmetric rule holds for the new kind in both;
// - the classes the stored rulebook defines (ClassDefinitions) are in the tables' answer, and move with the setting.
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

test('after every kind of change, the tables\' engine and the stored rulebook\'s engine say the same', { timeout: 15 * 60 * 1000 }, async () => {
  const port = 43873;
  const app = await startApp({ port, engine: 'typescript' });
  try {
    const defined = new Set((await app.api('GET', '/api/town-admin/tables/ClassDefinitions')).rows.map((r) => r.ClassDefinitionId));
    assert.ok(defined.size >= 3, 'the stored rulebook defines its classes as rows');
    // What the stored rulebook's own engine holds: the links and the class memberships among its statements.
    const stored = async () => {
      const statements = (await app.api('GET', '/api/town-admin/tables/Statements?computed=1')).rows.filter((s) => s.Holds === true);
      return { links: new Set(statements.filter((s) => s.Property !== 'isA' && s.ObjectThing).map((s) => `${s.Subject} ${s.Property} ${s.ObjectThing}`)),
        classes: new Set(statements.filter((s) => s.Property === 'isA').map((s) => `${s.Subject} isA ${s.ObjectThing}`)) };
    };
    const tables = async () => {
      const said = await app.api('GET', '/api/tables/facts');
      return { said, links: new Set(said.links.map((l) => `${l.subject} ${l.property} ${l.object}`)),
        classes: new Set(said.classes.filter((c) => !defined.has(c.class)).map((c) => `${c.individual} isA ${c.class}`)),
        members: (name) => said.classes.filter((c) => c.class === name).map((c) => c.individual).sort() };
    };
    let held = 0;
    const same = async (where) => {
      const [a, b] = [await tables(), await stored()];
      const differ = [...[...a.links].filter((x) => !b.links.has(x)).map((x) => `only the tables: ${x}`), ...[...b.links].filter((x) => !a.links.has(x)).map((x) => `only the stored rulebook: ${x}`),
        ...[...a.classes].filter((x) => !b.classes.has(x)).map((x) => `only the tables: ${x}`), ...[...b.classes].filter((x) => !a.classes.has(x)).map((x) => `only the stored rulebook: ${x}`)];
      assert.deepEqual(differ, [], `${where}: ${differ.slice(0, 10).join('; ')}`);
      held += b.links.size + b.classes.size;
      return a;
    };

    // ---- as the town stands, and its engine is the build's when the fields are the build's
    const first = await same('as the town stands');
    assert.ok(first.said.links.length > 10 && first.said.ms < 1000, `the tables hold ${first.said.links.length} links, computed in ${first.said.ms} ms`);
    assert.ok(first.said.links.some((l) => l.concluded && l.rules.length) && first.said.links.some((l) => l.stated), 'a link says whether it was stated or concluded, and by which kinds of rule');

    // ---- a rule switched off, and on again
    await app.api('POST', '/api/rules/symmetric/switch', { on: false });
    const off = await same('Symmetric off');
    assert.ok(off.links.size < first.links.size, 'with Symmetric off the tables conclude fewer links');
    assert.equal(off.said.fields, first.said.fields, 'a rule\'s switch is a row: the same engine answers');
    await app.api('POST', '/api/rules/symmetric/switch', { on: true });

    // ---- a fact stated, then taken away
    const people = (await app.api('GET', '/api/town-admin/tables/Things')).rows.filter((t) => t.Kind === 'individual').map((t) => t.ThingId);
    const pair = people.flatMap((a) => people.map((b) => [a, b])).find(([a, b]) => a !== b && !first.links.has(`${a} isFriendOf ${b}`) && !first.links.has(`${b} isFriendOf ${a}`));
    assert.ok(pair, 'two individuals of the town who are not friends yet');
    await app.api('POST', '/api/facts', { subject: pair[0], property: 'isFriendOf', object: pair[1] });
    const friends = await same('a friendship stated');
    assert.ok(friends.links.has(`${pair[1]} isFriendOf ${pair[0]}`), 'the tables conclude the friendship the other way round');
    await app.api('POST', `/api/facts/${encodeURIComponent(`${pair[0]}|isFriendOf|${pair[1]}`)}/switch`, { on: false });
    const gone = await same('the friendship taken away');
    assert.ok(!gone.links.has(`${pair[1]} isFriendOf ${pair[0]}`));

    // ---- a kind of fact the build never saw: the tables gain a table, and their engine is made again for them
    await app.api('POST', '/api/concepts/edit', [
      { op: 'addProperty', name: 'isCousinOf', label: 'is cousin of' },
      { op: 'patch', table: 'ERBTables', key: 'isCousinOf', values: { IsSymmetric: true } },
      { op: 'insert', table: 'isCousinOf', values: { Subject: pair[0], Object: pair[1] } }]);
    const cousins = await same('a symmetric kind of fact added while the app runs');
    assert.notEqual(cousins.said.fields, first.said.fields, 'the tables\' fields changed with the ontology');
    assert.equal(cousins.said.madeBy, 'this app', 'so their engine was written and compiled here');
    assert.ok(cousins.links.has(`${pair[0]} isCousinOf ${pair[1]}`) && cousins.links.has(`${pair[1]} isCousinOf ${pair[0]}`), 'the Symmetric rule holds for the new kind in the tables');
    await app.api('POST', '/api/rules/symmetric/switch', { on: false });
    const plain = await same('the new kind, with Symmetric off');
    assert.ok(!plain.links.has(`${pair[1]} isCousinOf ${pair[0]}`));
    await app.api('POST', '/api/rules/symmetric/switch', { on: true });

    // ---- the classes the stored rulebook defines move with the setting, which is a row
    const world = (await app.api('GET', '/api/town-admin/tables/Graphs')).rows[0];
    const sizes = {};
    for (const size of [1, 99]) {
      await app.api('PATCH', `/api/town-admin/tables/Graphs/rows/${encodeURIComponent(world.GraphId)}`, { BigSchoolMinSize: size });
      const now = await same(`a big school has at least ${size} students`);
      sizes[size] = now.members('BigSchool');
    }
    assert.ok(sizes[1].length > 0 && sizes[99].length === 0, `a school is big at 1 (${sizes[1].join(', ')}) and none is at 99`);
    assert.ok(held > 150, `only ${held} facts were held: the test proves too little`);
  } finally { app.stop(); }
});
