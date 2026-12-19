// The town as tables is a form of the running app like the other three: out to a file format and back.
//
// The tables are written from the live rows by the platform (app/lib/tables.mjs: the catalog tool's runtime), formulas
// included; nothing is kept of them between requests. What a file of them says comes back two ways, both the
// platform's: the ontology they state, laid over the live rows the way an OWL file is, and what their one Reasoning
// row says (which rules are on, which properties are part of the ontology, each setting).
//
// - the tables of the running app are what the platform writes from its rows, and name the places their facts hold;
// - Excel, both ways: the workbook unedited comes back as no change, and one cell edited as that one change;
// - LinkML data, both ways: a rule switched off, a property taken out of the ontology and a setting changed in the
//   tables' one row are the stored rulebook's rule switch, property and setting afterwards;
// - a definition (a row of the tables' ClassDefinitions) edited there is the stored rulebook's definition afterwards.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { startApp, tempDir } from '../her-app/lib.mjs';

const EDIT_ONE_TEXT = `
import sys, zipfile
src, dst, old, new = sys.argv[1:5]
zin = zipfile.ZipFile(src)
hits = 0
with zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
    for info in zin.infolist():
        data = zin.read(info.filename)
        if info.filename == 'xl/sharedStrings.xml':
            text = data.decode('utf-8')
            hits = text.count('>' + old + '<')
            data = text.replace('>' + old + '<', '>' + new + '<').encode('utf-8')
        zout.writestr(info, data)
if hits != 1:
    sys.exit(f'expected the text once in the workbook, found it {hits} times')
`;
const bytes = (file) => { const b = fs.readFileSync(file); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };

async function job(base, kind, body) {
  const answer = await fetch(`${base}/api/town-admin/jobs/${kind}`, { method: 'POST', ...(body ? { body } : { headers: { 'content-type': 'application/json' } }) });
  const started = await answer.json();
  assert.equal(answer.status, 200, started.error);
  for (;;) {
    const now = await (await fetch(`${base}/api/town-admin/jobs/${kind}`)).json();
    if (!now.running) return now;
    await new Promise((r) => setTimeout(r, 250));
  }
}
const download = async (base, kind, file) => {
  const res = await fetch(`${base}/api/town-admin/jobs/${kind}/download${file ? `?file=${file}` : ''}`);
  assert.equal(res.status, 200, `the finished ${kind} downloads`);
  return Buffer.from(await res.arrayBuffer());
};

test('the tables of the running app: written from its rows, out to Excel and LinkML and back', { timeout: 10 * 60 * 1000 }, async () => {
  const port = 43871;
  const app = await startApp({ port, engine: 'typescript', env: { XLSX_IMPORT_TIMEOUT_MS: '120000' } });
  try {
    const base = `http://127.0.0.1:${port}`;
    // ---- the tables themselves
    const tables = await (await fetch(`${base}/api/tables/rulebook.json`)).json();
    assert.ok(tables.ERBFactSources?.data.length > 5 && tables.Reasoning?.data.length === 1, 'the tables say where their facts hold, and have their one row of switches');
    const people = await app.api('GET', '/api/town-admin/tables/Things');
    const individuals = people.rows.filter((r) => r.Kind === 'individual');
    assert.equal(tables.Individuals.data.length, individuals.length, 'an individual of the tables for each of the town');
    for (const source of tables.ERBFactSources.data) {
      const table = tables[source.TableName];
      assert.ok(table && table.schema.some((f) => f.name === source.HoldsField), `${source.Term}: ${source.TableName}.${source.HoldsField} is a field of the tables`);
    }

    // ---- Excel, both ways
    const dir = tempDir('towns-tables-');
    const out = await job(base, 'tables-export');
    assert.equal(out.ok, true, out.error);
    const original = path.join(dir, 'tables.xlsx'), edited = path.join(dir, 'edited.xlsx');
    fs.writeFileSync(original, await download(base, 'tables-export'));
    const same = await job(base, 'tables-import', bytes(original));
    assert.equal(same.ok, true, same.error);
    assert.equal(same.result.changes.total, 0, `the tables' workbook, unedited, changes nothing: ${JSON.stringify(same.result.changes.tables)}`);
    // One cell: somebody's label, a text the workbook holds once.
    const labelled = individuals.find((r) => r.Label && r.Label !== r.ThingId && individuals.filter((x) => x.Label === r.Label).length === 1);
    assert.ok(labelled, 'the tests\' town has an individual whose label is not its id');
    const after = `${labelled.Label} (edited in Excel)`;
    const edit = spawnSync('python3', ['-c', EDIT_ONE_TEXT, original, edited, labelled.Label, after], { encoding: 'utf8' });
    assert.equal(edit.status, 0, edit.stderr);
    const back = await job(base, 'tables-import', bytes(edited));
    assert.equal(back.ok, true, back.error);
    assert.equal((await app.api('GET', `/api/town-admin/tables/Things`)).rows.find((r) => r.ThingId === labelled.ThingId).Label, after, 'the label edited in the workbook is the individual\'s label');
    assert.deepEqual(Object.keys(back.result.changes.tables), ['Things'], `one cell of the workbook is one change of the town: ${JSON.stringify(back.result.changes.tables)}`);
    await app.api('POST', '/api/town-admin/discard');

    // ---- LinkML data, both ways: what the tables' one row says
    const linkml = await job(base, 'tables-linkml-export');
    assert.equal(linkml.ok, true, linkml.error);
    const data = JSON.parse((await download(base, 'tables-linkml-export', 'data')).toString('utf8'));
    const world = Object.values(data).find((rows) => Array.isArray(rows) && rows.length === 1 && 'SymmetricIsOn' in rows[0])?.[0];
    assert.ok(world, 'the LinkML data holds the tables\' one row of switches');
    const before = { rules: (await app.api('GET', '/api/town-admin/tables/Rules')).rows, properties: (await app.api('GET', '/api/town-admin/tables/Properties')).rows,
      world: (await app.api('GET', '/api/town-admin/tables/Graphs')).rows[0] };
    assert.equal(before.rules.find((r) => r.RuleId === 'symmetric').IsEnabled, true, 'the tests\' town has the Symmetric rule on');
    assert.equal(world.SymmetricIsOn, true);
    world.SymmetricIsOn = false;
    world.IsFriendOfIsIn = false;
    world.BigSchoolMinSize = before.world.BigSchoolMinSize + 1;
    const taken = await job(base, 'tables-linkml-import?name=data.json', Buffer.from(JSON.stringify(data)));
    assert.equal(taken.ok, true, taken.error);
    const now = { rules: (await app.api('GET', '/api/town-admin/tables/Rules')).rows, properties: (await app.api('GET', '/api/town-admin/tables/Properties')).rows,
      world: (await app.api('GET', '/api/town-admin/tables/Graphs')).rows[0] };
    assert.equal(now.rules.find((r) => r.RuleId === 'symmetric').IsEnabled, false, 'the rule switched off in the tables is off in the stored rulebook');
    assert.deepEqual(now.rules.filter((r) => r.RuleId !== 'symmetric').map((r) => [r.RuleId, r.IsEnabled]), before.rules.filter((r) => r.RuleId !== 'symmetric').map((r) => [r.RuleId, r.IsEnabled]), 'no other rule moved');
    assert.equal(now.properties.find((p) => p.PropertyId === 'isFriendOf').IsOutOfOntology, true, 'the property taken out in the tables is out of the ontology');
    assert.equal(now.world.BigSchoolMinSize, before.world.BigSchoolMinSize + 1, 'the setting changed in the tables is the town\'s setting');
    await app.api('POST', '/api/town-admin/discard');

    // ---- a definition: the tables hold the classes the stored rulebook defines as rows, and a row edited there is the stored row changed
    const definitions = async () => (await app.api('GET', '/api/town-admin/tables/ClassDefinitions')).rows;
    const stored = await definitions();
    assert.deepEqual(tables.ClassDefinitions.data.map((d) => d.ClassDefinitionId).sort(), stored.map((d) => d.ClassDefinitionId).sort(), 'the tables hold every definition as a row');
    const held = Object.values(data).find((rows) => Array.isArray(rows) && rows.some((r) => r.ClassDefinitionId === 'BigSchoolStudent'));
    assert.ok(held, 'the LinkML data holds the definitions');
    const rider = held.find((r) => r.ClassDefinitionId === 'BigSchoolStudent');
    assert.equal(rider.SomeValuesFrom, 'BigSchool', 'At a big school: attends some Big school');
    world.SymmetricIsOn = true; delete world.IsFriendOfIsIn; world.IsFriendOfIsIn = true; world.BigSchoolMinSize = before.world.BigSchoolMinSize;
    rider.SomeValuesFrom = 'School';
    const redefined = await job(base, 'tables-linkml-import?name=data.json', Buffer.from(JSON.stringify(data)));
    assert.equal(redefined.ok, true, redefined.error);
    const after2 = await definitions();
    assert.equal(after2.find((d) => d.ClassDefinitionId === 'BigSchoolStudent').SomeValuesFrom, 'School', 'the definition edited in the tables is the stored rulebook\'s definition');
    const others = (rows) => rows.filter((d) => d.ClassDefinitionId !== 'BigSchoolStudent');
    assert.deepEqual(others(after2), others(stored), 'and no other definition moved, the closed-world one among them');
    assert.deepEqual(Object.keys(redefined.result.changes.tables), ['ClassDefinitions'], `one definition edited is one change of the town: ${JSON.stringify(redefined.result.changes.tables)}`);
  } finally { app.stop(); }
});
