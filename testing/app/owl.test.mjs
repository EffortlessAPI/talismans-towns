// The ontology as real OWL, out of the app and back into it.
//
// The rulebook holds the ontology as rows. More > "Download as OWL" hands the live rows to the platform's
// orchestration/ontology_owl.py and gives the Turtle an ontologist opens in Protege; "Import OWL" takes such a
// file in, as unsaved changes. What the platform tool itself guarantees (each mapping line, each refusal, her
// own Turtle model being a subset of ours) is held by scripts/tests/test_ontology_owl.py; this file holds the
// app's side: the live rows are what is written, a file goes round trip, an import is a reviewable change and a
// refusal changes nothing.
//
// Run: node --test testing/app/owl.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, committedHub, committedTown, tempDir } from '../her-app/lib.mjs';

const PORT = 43292;
const REPO = path.resolve(PROJECT, '../..');
const turtleOf = async (app, query = '') => {
  const res = await fetch(`http://127.0.0.1:${PORT}/api/owl/ontology.ttl${query}`);
  if (!res.ok) throw new Error(`GET /api/owl/ontology.ttl${query}: ${(await res.json()).error}`);
  return { text: await res.text(), type: res.headers.get('content-type'), disposition: res.headers.get('content-disposition') };
};
const importTurtle = async (text) => {
  const res = await fetch(`http://127.0.0.1:${PORT}/api/owl/import`, { method: 'POST', headers: { 'content-type': 'text/turtle' }, body: text });
  return { ok: res.ok, ...(await res.json()) };
};

// This one test is about the committed files: the app's download, from the rows of version 1, is the file the build writes from the committed
// rulebook. So its app runs on the committed files (lib.mjs committedTown), not on the tests' own town as every other test here does: the build
// has no ontology/ file of that town to hold a download against, and the tool refuses a rulebook file with no computed values.
test('the download is the platform tool\'s own writing of the rows, every term in this ontology\'s namespace', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: committedTown() } });
  try {
    const { text, type, disposition } = await turtleOf(app);
    assert.match(type, /^text\/turtle/);
    assert.match(disposition, /^attachment; filename="towns\.ttl"$/);
    // The same file the build writes from the committed rulebook (ontology/): one writer, the platform's.
    const dir = tempDir('towns-owl-');
    const out = path.join(dir, 'file.ttl');
    execFileSync('python3', [path.join(REPO, 'orchestration/ontology_owl.py'), 'export', committedHub(), out]);
    assert.equal(text, fs.readFileSync(out, 'utf8'));
    // Every term is in this ontology's own namespace.
    assert.doesNotMatch(text, /chatgpt\.site|@prefix explainer:/);
    assert.match(text, /@prefix towns: <https:\/\/effortlessapi\.github\.io\/effortless-rulebooks\/ns\/towns#> \./);
    // (the committed town is the default built-in one: its teacher is a Person and a Teacher, a class the town carried)
    assert.match(text, /towns:MsCarter a owl:NamedIndividual, towns:Person, towns:Teacher ;/);
    assert.match(text, /towns:Teacher a owl:Class ;/);
    assert.match(text, /towns:isGrandparentOf a owl:ObjectProperty ;\n    rdfs:label "is grandparent of" ;\n    owl:propertyChainAxiom \( towns:isParentOf towns:isParentOf \) \./);
    assert.match(text, /towns:isAncestorOf a owl:ObjectProperty, owl:TransitiveProperty ;/);
    assert.match(text, /rdfs:subPropertyOf towns:isAncestorOf, schema:children ;/);
  } finally { app.stop(); }
});

test('what is written follows the live rows: a fact stated on the page, and only the axioms of the rules that are on', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    await app.api('POST', '/api/facts', { subject: 'Dax', property: 'attends', object: 'Bremen Elementary' });
    const { text } = await turtleOf(app);
    const dax = text.split('\n\n').find((block) => block.startsWith('towns:Dax a owl:NamedIndividual'));
    assert.match(dax, /\n    towns:attends towns:BremenElementary \.$/, 'the new fact is in the file, on Dax');
    // As a reasoner is asked: with every rule off (version 1 has some on, so Start blank first), no axiom that a rule answers for.
    await app.api('POST', '/api/scenarios/blank/run', {});
    const off = (await turtleOf(app, '?switched=1')).text;
    for (const axiom of ['owl:inverseOf', 'owl:SymmetricProperty', 'owl:TransitiveProperty', 'owl:propertyChainAxiom', 'owl:propertyDisjointWith', 'rdfs:domain', 'rdfs:subPropertyOf towns:']) {
      assert.ok(!off.includes(axiom), `${axiom} is written with its rule off`);
    }
    assert.match(off, /rdfs:range xsd:integer/, 'what a value is stays: it is no rule\'s to switch');
    await app.api('POST', '/api/rules/transitive/switch', { on: true });
    const on = (await turtleOf(app, '?switched=1')).text;
    assert.ok(on.includes('owl:TransitiveProperty') && !on.includes('owl:inverseOf'));
  } finally { app.stop(); }
});

test('a downloaded file imported again changes nothing; an edited one is the matching change, to review', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { text } = await turtleOf(app);
    const same = await importTurtle(text);
    assert.ok(same.ok, same.error);
    assert.equal(same.rows, 0, 'the file says what the rows say');
    assert.equal(same.changes.total, 0);

    // Edited the way an ontologist would in a text editor: a new person, a fact about him, a property made transitive.
    const edited = text
      .replace('towns:Dax a owl:NamedIndividual ;', 'towns:Milo a owl:NamedIndividual ;\n    rdfs:label "Milo" ;\n    towns:isFriendOf towns:Dax .\n\ntowns:Dax a owl:NamedIndividual ;')
      .replace('towns:isFriendOf a owl:ObjectProperty, owl:SymmetricProperty ;', 'towns:isFriendOf a owl:ObjectProperty, owl:SymmetricProperty, owl:TransitiveProperty ;');
    assert.notEqual(edited, text);
    const taken = await importTurtle(edited);
    assert.ok(taken.ok, taken.error);
    assert.ok(taken.rows > 0 && taken.changes.total > 0);
    assert.match(taken.message, /Review/);
    assert.deepEqual(taken.imported.Things.added, ['Milo']);
    const page = await app.api('GET', '/api/page');
    assert.ok(page.things.some((t) => t.label === 'Milo'), 'Milo is in the town');
    assert.ok(page.facts.some((f) => f.subject_label === 'Milo' && f.property_label === 'is friend of' && f.object_text === 'Dax' && f.is_in_effect), 'and his fact is stated');
    const friend = (await app.api('GET', '/api/town-admin/tables/Properties')).rows.find((r) => r.PropertyId === 'isFriendOf');
    assert.equal(friend.IsTransitive, true);
    assert.ok((await app.api('GET', '/api/town-admin/changes')).unsavedTotal > 0, 'unsaved, like an Excel import');
    // The rules read the new axiom at once: Milo, Dax and Donny are friends all round (symmetric, then transitive).
    await app.api('POST', '/api/rules/symmetric/switch', { on: true });
    const after = (await app.api('POST', '/api/rules/transitive/switch', { on: true })).page;
    assert.ok(after.edges.some((e) => e.subject_label === 'Milo' && e.property === 'isFriendOf' && e.object_text === 'Donny' && e.is_conclusion));
    assert.equal(after.graph.is_complete, true);
    // And the file written now, imported, is again no change.
    assert.equal((await importTurtle((await turtleOf(app)).text)).rows, 0, 'a reader\'s unsaved changes are not the file\'s');
    await app.api('POST', '/api/town-admin/discard');
    assert.ok(!(await app.api('GET', '/api/page')).things.some((t) => t.label === 'Milo'), 'Discard puts the town back');
  } finally { app.stop(); }
});

// The classes the rulebook defines (its ClassDefinitions rows: a big school, somebody at one) are in the file an ontologist opens, as the
// equivalences they are, since 2026-12-18 (until then only the model written by hand said them, in a file nobody was shown). The number a
// definition takes from the town's setting is pinned at its value; the individuals are declared distinct, because a least number counts
// them; a definition that counts over the facts in hand (an empty building) is no OWL and is left out. Read back, the file is the same
// rows; a number edited in it is the town's setting; and the file a reasoner is asked to hold the RULES against says no definition.
test('the file says the classes the rulebook defines, and a number edited in it is the town\'s setting', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const world = async () => (await app.api('GET', '/api/town')).world;
    const definitions = async () => (await app.api('GET', '/api/town-admin/tables/ClassDefinitions')).rows;
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 2 } }] });
    await app.api('POST', '/api/town-admin/save', { name: 'Two make a big school' });
    const before = await definitions();
    const { text } = await turtleOf(app);
    assert.match(text, /towns:BigSchool owl:equivalentClass \[ a owl:Class ; owl:intersectionOf \( towns:School \[ a owl:Restriction ; owl:onProperty \[ owl:inverseOf towns:attends \] ; owl:minQualifiedCardinality "2"\^\^xsd:nonNegativeInteger ; owl:onClass towns:Student \] \) \] \./, 'Big school, as OWL says it');
    assert.match(text, /towns:BigSchoolStudent owl:equivalentClass \[ a owl:Restriction ; owl:onProperty towns:attends ; owl:someValuesFrom towns:BigSchool \] \./);
    assert.match(text, /a owl:AllDifferent/, 'the individuals are declared distinct: the definition counts them');
    assert.doesNotMatch(text, /EmptyBuilding/, 'a count over the facts in hand is no OWL');
    assert.doesNotMatch((await turtleOf(app, '?switched=1')).text, /BigSchool|AllDifferent/, 'the file a reasoner holds the rules against says no definition');

    const same = await importTurtle(text);
    assert.ok(same.ok, same.error);
    assert.equal(same.rows, 0, 'read back, the file says what the rows say');
    assert.deepEqual(await definitions(), before);

    const edited = text.replace('owl:minQualifiedCardinality "2"^^xsd:nonNegativeInteger', 'owl:minQualifiedCardinality "4"^^xsd:nonNegativeInteger');
    assert.notEqual(edited, text);
    const taken = await importTurtle(edited);
    assert.ok(taken.ok, taken.error);
    assert.equal((await world()).BigSchoolMinSize, 4, 'the number edited in the file is the town\'s setting');
    assert.deepEqual(await definitions(), before, 'and the definition still takes its number from the setting');
    assert.ok(taken.changes.total > 0, 'an unsaved change, to review');
    assert.match((await turtleOf(app)).text, /owl:minQualifiedCardinality "4"\^\^xsd:nonNegativeInteger/, 'and the file written now says 4');
  } finally {
    app.stop();
  }
});

test('a file that says what this ontology cannot hold is refused whole, in words, and nothing changes', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const { text } = await turtleOf(app);
    const before = (await app.api('GET', '/api/rows'));
    const refused = await importTurtle(text + '\ntowns:Person rdfs:subClassOf [ a owl:Restriction ; owl:onProperty towns:hasGradeLevel ; owl:someValuesFrom xsd:integer ] .\ntowns:Otto owl:sameAs towns:Martin .\n');
    assert.equal(refused.ok, false);
    assert.match(refused.error, /cannot hold/);
    assert.match(refused.error, /sameAs/);
    assert.match(refused.error, /nothing was imported/);
    assert.deepEqual(await app.api('GET', '/api/rows'), before);
    assert.equal((await app.api('GET', '/api/town-admin/changes')).unsavedTotal, 0);
    const notTurtle = await importTurtle('this is not turtle');
    assert.equal(notTurtle.ok, false);
  } finally { app.stop(); }
});

test('the build\'s ontology/ file and the published namespace are the export of the committed rulebook', () => {
  const dir = tempDir('towns-owl-');
  const out = path.join(dir, 'file.ttl');
  execFileSync('python3', [path.join(REPO, 'orchestration/ontology_owl.py'), 'export', committedHub(), out]);
  const expected = fs.readFileSync(out, 'utf8');
  assert.equal(fs.readFileSync(path.join(PROJECT, 'ontology/effortless-rulebook.ttl'), 'utf8'), expected, 'run effortless build (the ontologytoowl step)');
  // A step's folder is not named after a conformance substrate: the harness would grade that substrate against this project.
  const steps = JSON.parse(fs.readFileSync(path.join(PROJECT, 'effortless.json'), 'utf8')).ProjectTranspilers;
  const substrates = new Set(fs.readdirSync(path.join(REPO, 'execution-substrates')));
  const graded = new Set(['effortless-typescript', 'effortless-python', 'effortless-xlsx', 'effortless-owl']);   // the four this project builds to be graded (and postgres-bootstrap, by alias)
  for (const step of steps) {
    const folder = step.RelativePath.split('/').filter(Boolean).pop();
    assert.ok(!substrates.has(folder) || graded.has(folder), `the step ${step.Name} writes into ${step.RelativePath}: a folder named after the conformance substrate ${folder}`);
  }
  assert.equal(fs.readFileSync(path.join(REPO, 'docs/ns/towns/towns.ttl'), 'utf8'), expected, 'run python3 tools/publish-namespace.py');
});

// A published site's Python starts with no rdflib. The export reads its own Turtle to give the file its version
// (ontology_owl.graph_version), so the download needs the packages as much as the import does. Until 2026-12-07
// only the import, Ask HermiT and the OWL engine installed and named them: on a published site "Download as OWL"
// answered 400 with JSON, which the browser saved as a failed "ontology.json", unless one of those had run first.
test('the OWL download works on a Python that has no rdflib of its own, before anything else has asked for it', async () => {
  const real = execFileSync('python3', ['-c', 'import sys; print(sys.executable)'], { encoding: 'utf8' }).trim();
  const tag = execFileSync(real, ['-c', 'import sys; print(sys.implementation.cache_tag)'], { encoding: 'utf8' }).trim();
  const pydeps = path.join(os.tmpdir(), `towns-pydeps-${tag}`);   // the folder engines.mjs installs into for this python3
  const has = () => { try { execFileSync(real, ['-S', '-c', 'import rdflib, pyoxigraph, pyshacl, owlrl'], { env: { ...process.env, PYTHONPATH: pydeps }, stdio: 'ignore' }); return true; } catch { return false; } };
  // What the app installs for itself on a site (engines.mjs); made here once, since the bare Python below has no pip.
  if (!has()) execFileSync(real, ['-m', 'pip', 'install', '--quiet', '--target', pydeps, 'rdflib', 'pyoxigraph', 'pyshacl'], { stdio: 'inherit' });
  const bin = tempDir('towns-bare-python-');
  fs.writeFileSync(path.join(bin, 'python3'), `#!/bin/sh\nexec "${real}" -S "$@"\n`, { mode: 0o755 });   // -S: no site-packages
  assert.throws(() => execFileSync(path.join(bin, 'python3'), ['-c', 'import rdflib'], { stdio: 'ignore', env: { ...process.env, PYTHONPATH: '' } }),
    'this Python still finds rdflib without site-packages: the test proves nothing here');
  const app = await startApp({ port: PORT, engine: 'typescript', env: { PATH: `${bin}${path.delimiter}${process.env.PATH}`, PYTHONPATH: '', LIVE_USE_OWN_COPY: '1' } });
  try {
    const { text, disposition } = await turtleOf(app);
    assert.match(text, /a owl:Ontology/);
    assert.match(disposition, /filename="towns\.ttl"/);
  } finally { await app.stop(); }
});

// A python3 that has the packages of its own uses them and is never handed the installed folder (engines.mjs). Until
// 2026-12-11 one folder served every python3 on the machine and came first on the path: packages another python3 had
// put there (Homebrew's, which has none of its own) were read before 3.13's own, pyshacl could not be imported, and the
// walkthrough film's OWL stop stopped with "OWL needs the Python packages ...". The folder here holds packages that
// cannot be imported, under the old name and the new one.
test('a Python that has the packages of its own uses them, whatever another Python left in the installed folder', async (t) => {
  try { execFileSync('python3', ['-c', 'import rdflib, pyoxigraph, pyshacl, owlrl'], { stdio: 'ignore' }); }
  catch { return t.skip('this python3 has not the packages of its own: the case does not arise here'); }
  const tmp = tempDir('towns-pydeps-left-');
  const tag = execFileSync('python3', ['-c', 'import sys; print(sys.implementation.cache_tag)'], { encoding: 'utf8' }).trim();
  for (const dir of ['towns-pydeps', `towns-pydeps-${tag}`]) {
    for (const pkg of ['rdflib', 'pyshacl']) {
      fs.mkdirSync(path.join(tmp, dir, pkg), { recursive: true });
      fs.writeFileSync(path.join(tmp, dir, pkg, '__init__.py'), 'raise ImportError("a package another python3 left here")\n');
    }
  }
  const app = await startApp({ port: PORT, engine: 'typescript', env: { TMPDIR: `${tmp}/` } });
  try {
    const { text } = await turtleOf(app);
    assert.match(text, /a owl:Ontology/);
  } finally { await app.stop(); }
});

