// The reasoning, beyond what her page wires. Every rule is applied to everything known, three times over
// (Statements.HoldsAfterRound1, HoldsAfterRound2 and Holds; Graphs.Rounds), the way her page's own reasoner loops, and
// Graphs.IsComplete counts the rule applications whose premises hold and whose conclusion does not. Three rounds since
// 2026-12-08 (owner: "we're only ever using 3"; her five rules never conclude anything after the second), set by
// tools/set-rounds.py. Until 2026-12-01 the rules ran in three
// fixed strata (inverse and symmetric, then the chain, then domain and range), and wiring that fed an earlier
// stratum gave a wrong answer without a word: each test below is one such wiring, on every engine.
//
// Run: node --test testing/app/rounds.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { PROJECT, everyRuleOff, startApp } from '../her-app/lib.mjs';

const ENGINES = ['typescript', 'postgres', 'owl'];
const PORT = 43291;

// A property like an existing one, added the way the ontology form adds a row.
async function addProperty(app, id, like, changes = {}) {
  const { rows } = await app.api('GET', '/api/town-admin/tables/Properties');
  const template = rows.find((r) => r.PropertyId === like);
  const sortOrder = Math.max(...rows.map((r) => r.SortOrder)) + 1;
  await app.api('POST', '/api/town-admin/tables/Properties/rows', { ...template, PropertyId: id, Label: id, SortOrder: sortOrder, ...changes });
}
const addAxiom = (app, kind, property, first, second = null) => app.api('POST', '/api/town-admin/tables/PropertyAxioms/rows',
  { PropertyAxiomId: kind === 'inverse' || kind === 'chain' ? `${kind}:${property}` : `${kind}:${property}~${first}`, Kind: kind, Property: property, First: first, Second: second });
const rules = async (app, ...ids) => { for (const id of ids) await app.api('POST', `/api/rules/${id}/switch`, { on: true }); };
const statements = async (app) => Object.fromEntries((await app.api('GET', '/api/town-admin/tables/Statements?computed=1')).rows.map((r) => [r.StatementId, r]));
const graph = async (app) => (await app.api('GET', '/api/page')).graph;

// The rounds are fields the tool writes, and it says how many there are (the town's tables need none: their transitive rule is a closure).
test('the rulebook applies every rule three times over, as its tool says', () => {
  const run = spawnSync('python3', [path.join(PROJECT, 'tools', 'set-rounds.py')], { encoding: 'utf8' });
  assert.equal(run.status, 0, `${run.stdout}${run.stderr}`);
  assert.match(run.stdout, /applies every rule 3 times\./);
});

for (const engine of ENGINES) {
  test(`${engine}: a rule reads what another rule concluded, whichever rule that was`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // isSpouseOf is symmetric; give it an inverse. Martin is spouse of Clara is the one stated fact.
      await addProperty(app, 'isPartnerOf', 'isChildOf', { Label: 'is partner of', IsUserAddable: false });
      await addAxiom(app, 'inverse', 'isSpouseOf', 'isPartnerOf');
      await rules(app, 'symmetric', 'inverse');
      const s = await statements(app);
      assert.equal(s['Clara|isSpouseOf|Martin'].Holds, true, 'the symmetric rule, from the stated fact');
      assert.equal(s['Clara|isPartnerOf|Martin'].Holds, true, 'the inverse rule, from the stated fact');
      // The inverse of what the symmetric rule concluded: a second round. The three strata never reached it.
      assert.equal(s['Martin|isPartnerOf|Clara'].Holds, true, 'the inverse rule, from the symmetric rule\'s conclusion');
      assert.equal(s['Martin|isPartnerOf|Clara'].ConcludedRound, 2);
      assert.equal(s['Clara|isPartnerOf|Martin'].ConcludedRound, 1);
      const g = await graph(app);
      assert.equal(g.is_complete, true, 'nothing is left to conclude');
      assert.equal(g.count_of_pending_conclusions, 0);
    } finally { app.stop(); }
  });

  test(`${engine}: an ancestor is an ancestor as far as three rounds reach, and one link further is counted, never passed over`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // Otto > Martin > Donny is her page's; two more generations make a line of five: four links, which three rounds
      // reach (a parent is an ancestor in the first round, two links in the second, four in the third).
      for (const [parent, child] of [['Donny', 'Milo'], ['Milo', 'Liam']]) {
        await app.api('POST', '/api/facts', { subject: parent, property: 'isParentOf', object: child });
      }
      await rules(app, 'subproperty', 'transitive');
      const ancestorsOn = (page) => page.edges.filter((e) => e.property === 'isAncestorOf').map((e) => `${e.subject_label} > ${e.object_text}`).sort();
      const along = (line) => line.flatMap((a, i) => line.slice(i + 1).map((d) => `${a} > ${d}`)).concat('Otto > Tessa', 'Martin > Tessa').sort();
      let page = await app.api('GET', '/api/page');
      assert.deepEqual(ancestorsOn(page), along(['Otto', 'Martin', 'Donny', 'Milo', 'Liam']), 'every pair along the line, and no other');
      assert.ok(page.edges.every((e) => e.property !== 'isAncestorOf' || e.is_conclusion), 'each is a conclusion: nobody stated an ancestor');
      assert.equal(page.things.find((t) => t.label === 'Otto').count_of_descendants, 5);
      assert.equal(page.graph.is_complete, true, 'four links need three rounds; three are applied');
      // The card names the rule and the two facts it read.
      const far = page.conclusions.find((c) => c.target_subject_label === 'Otto' && c.target_property_label === 'is ancestor of' && c.target_object_text === 'Liam');
      assert.match(far.card_text, /^Worked out by the transitive rule from “Otto is ancestor of \w+” and “\w+ is ancestor of Liam”\.$/);
      assert.equal(far.by_added_rule, true, 'and the page marks it as a rule this rebuild added');
      // With the transitive rule off, a parent is still an ancestor and nothing further.
      await app.api('POST', '/api/rules/transitive/switch', { on: false });
      assert.equal(ancestorsOn(await app.api('GET', '/api/page')).length, 5, 'one per parent link');
      // One generation more: Otto is an ancestor of Token five links away, which a fourth round would conclude.
      // Everything else along the line holds; that one is not known here, and the page says a conclusion is missing.
      await app.api('POST', '/api/rules/transitive/switch', { on: true });
      await app.api('POST', '/api/facts', { subject: 'Liam', property: 'isParentOf', object: 'Token' });
      page = await app.api('GET', '/api/page');
      const line = ['Otto', 'Martin', 'Donny', 'Milo', 'Liam', 'Token'];
      assert.deepEqual(ancestorsOn(page), along(line).filter((pair) => pair !== 'Otto > Token'));
      assert.equal(page.graph.is_complete, false);
      assert.equal(page.graph.count_of_pending_conclusions, 1, 'exactly the one fact');
      assert.equal((await statements(app))['Otto|isAncestorOf|Token'].PendingUnit, 1, 'and the rulebook knows which');
    } finally { app.stop(); }
  });

  test(`${engine}: what three rounds do not reach is counted and said, never passed over`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // q1 is a kind of q2, q2 of q3, q3 of q4, q4 of q5: four steps from one stated fact, one more than the rounds.
      for (let i = 1; i <= 5; i++) await addProperty(app, `q${i}`, 'isChildOf', { Label: `q${i}`, IsUserAddable: i === 1 });
      for (let i = 1; i <= 4; i++) await addAxiom(app, 'subproperty', `q${i}`, `q${i + 1}`);
      await app.api('POST', '/api/facts', { subject: 'Otto', property: 'q1', object: 'Martin' });
      await rules(app, 'subproperty');
      const s = await statements(app);
      for (let i = 2; i <= 4; i++) {
        assert.equal(s[`Otto|q${i}|Martin`].Holds, true, `q${i} follows`);
        assert.equal(s[`Otto|q${i}|Martin`].ConcludedRound, i - 1);
      }
      assert.equal(s['Otto|q5|Martin'].Holds, null, 'q5 follows too, and three rounds do not reach it: not known here');
      assert.equal(s['Otto|q5|Martin'].PendingUnit, 1, 'and the rulebook knows it is missing');
      const g = await graph(app);
      assert.equal(g.is_complete, false);
      assert.equal(g.count_of_pending_conclusions, 1, 'exactly the one fact');
    } finally { app.stop(); }
  });
}

// Subclass (2026-12-02): a class a reader adds, here a kind of Student, which is a kind of her Person (the seed's own
// Student, 2026-12-04); a member of it is concluded to be a Student and then a Person, on every engine. With the rule
// off, nothing is concluded.
for (const engine of ENGINES) {
  test(`${engine}: the subclass rule concludes membership of the broader class`, async () => {
    const app = await startApp({ engine, port: PORT });
    try {
      // The tests' town has every rule on (Subclass too, and Domain and range concludes that Dax, a friend, is a Person): off first, so that
      // what is concluded below is the Subclass rule's own work.
      await everyRuleOff(app.api);
      const { rows } = await app.api('GET', '/api/town-admin/tables/Things');
      assert.equal(rows.find((r) => r.ThingId === 'Student')?.SubClassOf, 'Person', 'the seed\'s Student is a kind of Person');
      const sortOrder = Math.max(...rows.map((r) => r.SortOrder)) + 1;
      await app.api('POST', '/api/town-admin/tables/Things/rows', { ThingId: 'FourthGrader', Label: 'Fourth grader', Kind: 'class', SortOrder: sortOrder, SubClassOf: 'Student' });
      // Her form offers no class to state, so the candidate fact the class brought is stated in the admin, as tab 2 does.
      await app.api('PATCH', `/api/town-admin/tables/Statements/rows/${encodeURIComponent('Dax|isA|FourthGrader')}`, { IsStated: true, IsListed: true, ActivationSeq: 99 });
      let s = await statements(app);
      assert.notEqual(s['Dax|isA|Student']?.Holds, true, 'with the rule off, Dax is a fourth grader and nothing more');
      assert.notEqual(s['Dax|isA|Person']?.Holds, true);
      await rules(app, 'subclass');
      s = await statements(app);
      assert.equal(s['Dax|isA|Student'].Holds, true, 'a fourth grader is a kind of Student');
      assert.equal(s['Dax|isA|Person'].Holds, true, 'and a Student a kind of Person');
      assert.equal(s['Dax|isA|Person'].IsConclusion, true, 'and it is a conclusion, not a stated fact');
      assert.equal((await graph(app)).is_complete, true, 'nothing left to conclude');
    } finally {
      app.stop();
    }
  });
}
