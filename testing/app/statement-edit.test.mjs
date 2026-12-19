// Changing a stated fact's subject, property or object in the ontology editor (a row of Statements) states the new fact and takes
// the old one back, as Add fact and the concept form do: every candidate fact has a row of its own, keyed by its three parts.
// Until 2026-12-11 the row was patched in place: "Donny|attends|BremenElementary" came to say Bremen High while the row
// keyed for that fact stayed unstated, so the next change to the town unstated the edited row and left it naming the wrong school.
//
// Run: node --test testing/app/statement-edit.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

test('Donny is friend of Dax, changed to Tessa in the ontology editor, is a new statement; the old row is as it was', async () => {
  const app = await startApp({ engine: 'typescript', port: 43309 });
  try {
    const row = async (id) => (await app.api('GET', '/api/town-admin/tables/Statements')).rows.find((r) => r.StatementId === id);
    assert.equal((await row('Donny|isFriendOf|Dax')).IsStated, true, 'the seed states it');
    const res = await app.api('PATCH', `/api/town-admin/tables/Statements/rows/${encodeURIComponent('Donny|isFriendOf|Dax')}`, { ObjectThing: 'Tessa' });
    assert.equal(res.row.StatementId, 'Donny|isFriendOf|Tessa', 'the answer is the row of the new fact');
    const old = await row('Donny|isFriendOf|Dax'), now = await row('Donny|isFriendOf|Tessa');
    assert.equal(old.ObjectThing, 'Dax', 'the old row still says what its key says');
    assert.notEqual(old.IsStated, true, 'and is no longer stated');
    assert.equal(now.IsStated, true, 'the new fact is stated');
    assert.equal(now.ObjectThing, 'Tessa');
    const friends = (await app.api('GET', '/api/town')).links.filter((l) => l.property === 'isFriendOf' && l.stated).map((l) => `${l.subject}|${l.object}`);
    assert.ok(friends.includes('Donny|Tessa') && !friends.includes('Donny|Dax'), `the town's tables say Donny and Tessa are friends, and no longer Donny and Dax: ${friends.join(', ')}`);
  } finally { app.stop(); }
});
