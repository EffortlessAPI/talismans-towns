// Town Street, the town stop (app/public/v2/street/, served at /v2/street/): who lives with whom and who goes to which
// school on foot or by bus is worked out in the page from what the town answers (GET /api/town: the facts that hold in
// the town's tables, which the platform writes from the stored rulebook). Held here: the rules of the street on answers
// made for the purpose (plan.js, in Node), and the day in a real browser on the real town: who is where at which time,
// who walks and who rides, and the street rearranging itself when the town changes.
//
// Run: node --test testing/app/street.test.mjs   (needs the project built: the tables' generated TypeScript)
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

// plan.js is a page's script that also answers Node (module.exports): read as the page reads it, since the app's folder is a package of ES modules.
const { plan } = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/v2/street/plan.js'), 'utf8'))(module); return module.exports; })();
// A change to the town, said as what it is (POST /api/town/edit): a fact stated or taken back, somebody joining or leaving, a setting.
const change = (app, ...ops) => app.api('POST', '/api/town/edit', { ops });
const fact = (op, subject, property, object) => ({ op, subject, property, object });
const says = (subject, property, value) => ({ op: 'state', subject, property, value });
const townNow = (app) => app.api('GET', '/api/town');
const SPE = 'BremenElementary';
// The street's day is told with one school, Bremen Elementary, the seed also has Bremen High, an empty school, which these tests take out of the town first
// (the street's own rules for an empty school are held in 'a school nobody attends' below, on rows made for the purpose).
async function startOneSchool(options, { notPeople = [] } = {}) {
  const app = await startApp(options);
  // ... and with a school that is big from three students: these days are told with that setting (the seed's own is 2).
  // ... and with physical addresses and juggling out of the town's ontology (version 1 says both; the facts are kept, none in effect): the houses
  // and the afternoons are the street's own. A test that is about one of them puts it back.
  await change(app, { op: 'leave', id: 'BremenHigh' }, { op: 'set', values: { BigSchoolMinSize: 3 } }, ...['hasAddress', 'isJuggler'].map((property) => ({ op: 'property', property, on: false })));
  // ... and the cast stated to be people: with the addresses out nothing concludes it, and the street draws somebody as a person only when the town says they are one.
  await change(app, ...['Otto', 'Martin', 'Clara', 'Donny', 'Tessa', 'Dax'].filter((who) => !notPeople.includes(who)).map((subject) => ({ op: 'state', subject, property: 'isA', object: 'Person' })));
  return app;
}

// A town as it answers (GET /api/town), with only what the street asks about: who is in it, the links that hold, who is of which class, and
// what each says. said: [who, property, what], a class when the property is isA, a link when what is somebody in town, a value otherwise.
// Everybody but the schools and whoever is `bare` has something known about them (a value the street does not read).
function town({ people, schools = [], parents = [], spouses = [], attends = [], big = [], bare = [], said = [], friends = [] }) {
  const ids = [...people, ...schools];
  const link = (property, subject, object) => ({ property, subject, object, stated: true });
  const isA = (cls, individual) => ({ class: cls, individual });
  const links = [...parents.map((p) => ({ subject: p[0], object: p[1] })), ...spouses.map((p) => ({ subject: p[0], object: p[1] })), ...friends.map((p) => ({ subject: p[0], object: p[1] })), ...attends.map((p) => ({ subject: p[0], object: p[1] }))];
  return {
    individuals: ids.map((id) => ({ id, label: id, image: null })),
    links: [...parents.map(([parent, child]) => link('isParentOf', parent, child)), ...spouses.map(([a, b]) => link('isSpouseOf', a, b)),
      ...friends.flatMap(([a, b, mirrored = false]) => (mirrored ? [link('isFriendOf', a, b), { ...link('isFriendOf', b, a), stated: false }] : [link('isFriendOf', a, b)])),
      ...attends.map(([student, school]) => link('attends', student, school)),
      ...said.filter(([, property, what]) => property !== 'isA' && ids.includes(what)).map(([who, property, what]) => link(property, who, what))],
    // Somebody is a person when the town says so: the fixture states Person for everybody the real model's rules would conclude it of (anyone not `bare`, and anyone a link or a
    // value names), and for nobody else.
    isA: [...people.filter((id) => !bare.includes(id) || links.some((l) => l.subject === id || l.object === id) || said.some(([who, property]) => who === id && property !== 'isA')).map((id) => isA('Person', id)),
      ...schools.map((id) => isA('School', id)), ...big.map((id) => isA('BigSchool', id)), ...[...new Set(attends.map(([student]) => student))].map((id) => isA('Student', id)),
      ...attends.filter(([, school]) => big.includes(school)).map(([student]) => isA('BigSchoolStudent', student)),
      ...said.filter(([, property]) => property === 'isA').map(([who, , cls]) => isA(cls, who))],
    values: [...people.filter((id) => !bare.includes(id)).map((id) => ({ property: 'isKnown', individual: id, value: true })),
      ...said.filter(([, property, what]) => property !== 'isA' && !ids.includes(what)).map(([who, property, what]) => ({ property, individual: who, value: what }))],
    definitions: [{ ClassDefinitionId: 'BigSchool', SwitchField: 'BigSchoolIsOn', MinCountFrom: 'Graphs.BigSchoolMinSize' }, { ClassDefinitionId: 'BigSchoolStudent', SwitchField: 'BigSchoolStudentIsOn' }, { ClassDefinitionId: 'EmptyBuilding', SwitchField: 'EmptyBuildingIsOn' }],
    world: { BigSchoolMinSize: 3 },
  };
}
const homes = (p) => p.households.map((h) => [...h.members].sort().join('+')).sort();

// Found while watching the film of a day in the town as an ontologist (2026-12-13): with Otto's own address taken away, the street's note on
// Otto said "no parent, child or spouse in town: a house of their own", while the graph beside it says Otto is parent of Martin. Martin says an
// address of his own (Miller Farm), so the grandparent's note was never made, and Otto was left with a note about nobody being related to him.
test('a grandparent whose child says an address of their own is not told they have nobody in town', () => {
  const p = plan(town({ people: ['Otto', 'Martin', 'Donny'], parents: [['Otto', 'Martin'], ['Martin', 'Donny']], said: [['Martin', 'hasAddress', 'Miller Farm']] }));
  assert.deepEqual(homes(p), ['Donny+Martin', 'Otto']);
  assert.doesNotMatch(p.why.Otto.join(' '), /no parent, child or spouse in town/, 'Martin is Otto\'s child, and is in town');
  assert.match(p.why.Otto.join(' '), /Martin, a child, says they live at Miller Farm/);
});

test('the rules of the street: spouses live together, every child lives with their parents; everybody else has a house of their own', () => {
  const p = plan(town({ people: ['Otto', 'Martin', 'Clara', 'Donny', 'Tessa', 'Dax'], schools: ['School'],
    parents: [['Otto', 'Martin'], ['Martin', 'Donny'], ['Martin', 'Tessa']], spouses: [['Martin', 'Clara']], attends: [['Donny', 'School']] }));
  assert.deepEqual(homes(p), ['Clara+Donny+Martin+Tessa', 'Dax', 'Otto'], 'every child lives with their parents, at school or not (Tessa does not go to one); a grandparent and the child with no parent in town live alone');
  assert.match(p.why.Otto[0], /Martin has a family of their own: a grandparent lives alone/);
  assert.match(p.why.Martin[0], /spouse of Clara: they live together/);
  assert.match(p.why.Tessa[0], /child of Martin: lives at home/);
  assert.match(p.why.Donny[0], /child of Martin and goes to School: lives at home/);
  assert.match(p.why.Dax[0], /no parent/);
  assert.deepEqual(p.schools.map((s) => [s.id, s.students, s.big]), [['School', ['Donny'], false]]);
  // A child joins their parent whether or not the parent is married; the spouse of a child comes along.
  const q = plan(town({ people: ['A', 'B', 'C', 'D'], schools: ['S'], parents: [['A', 'B']], spouses: [['B', 'C']], attends: [['B', 'S']] }));
  assert.deepEqual(homes(q), ['A+B+C', 'D']);
  // Every thing that is not a person is a structure, in the cast's order: a school, or a plain building until something says it is a school.
  assert.deepEqual(p.structures.map((x) => [x.id, x.kind]), [['School', 'school']]);
  const w = plan(town({ people: ['A', 'B', 'Place', 'Hall'], schools: ['School'], attends: [['B', 'Place'], ['A', 'School']] }));
  assert.deepEqual(w.structures.map((x) => [x.id, x.kind]), [['Place', 'building'], ['School', 'school']], 'a place somebody attends is a building, and stays one until it is a school');
  // Spouses ALWAYS live together (owner, 2026-12-13): nothing takes one out of the house, and the children are in it, never at one house or the other.
  const marriedPair = town({ people: ['Martin', 'Clara', 'Donny'], parents: [['Martin', 'Donny']], spouses: [['Martin', 'Clara']] });
  assert.deepEqual(homes(plan(marriedPair, { apart: ['Clara'] })), ['Clara+Donny+Martin'], 'there is no way for the street to keep spouses apart');
  assert.deepEqual(plan(marriedPair).shared, {});
  // A child whose parents are not married and live in two houses is in one or the other, their first parent's first.
  const unmarried = plan(town({ people: ['Martin', 'Clara', 'Donny'], parents: [['Martin', 'Donny'], ['Clara', 'Donny']] }));
  assert.deepEqual(homes(unmarried), ['Clara', 'Donny+Martin']);
  assert.deepEqual(unmarried.shared, { Donny: [unmarried.homeOf.Donny, unmarried.homeOf.Clara] }, 'Donny may be at either house, his own first');
  assert.match(unmarried.why.Donny.join(' '), /their parents live in two houses/);
  // Grandparents live alone: somebody who is a child and a parent lives with their own family.
  const g = plan(town({ people: ['G', 'P', 'Q', 'C'], parents: [['G', 'P'], ['P', 'C']], spouses: [['P', 'Q']] }));
  assert.deepEqual(homes(g), ['C+P+Q', 'G']);
  // An individual with nothing about it is not known to be anything: it waits in the list of unknowns, with a face or without (owner, 2026-12-19: only a thing that IS a
  // building is shown as one).
  const e = plan(town({ people: ['A', 'Annex'], bare: ['Annex'] }));
  assert.deepEqual(e.people.map((x) => x.id), ['A']);
  assert.deepEqual(e.unknowns.map((x) => x.id), ['Annex']);
  assert.deepEqual(e.structures, [], 'and is no building');
  // A child at a big school carries the badge (the model's own AttendsBigSchool); a child at a small one, or at none, does not.
  const b = plan(town({ people: ['A', 'B', 'C'], schools: ['Big', 'Small'], attends: [['A', 'Big'], ['B', 'Small']], big: ['Big'] }));
  assert.deepEqual(b.people.map((x) => [x.id, x.bigSchool]), [['A', true], ['B', false], ['C', false]]);
  // A student (the model's own IsStudent) is marked too, whatever school they are at; somebody who attends nowhere is not.
  assert.deepEqual(b.people.map((x) => [x.id, x.student]), [['A', true], ['B', true], ['C', false]]);
  // A child who attends a place nothing says is a school yet is nobody's schoolchild, and the place is no house; the child still lives with the parent.
  const s = town({ people: ['A', 'B', 'Place'], parents: [['A', 'B']], attends: [['B', 'Place']] });
  assert.deepEqual(homes(plan(s)), ['A+B']);
  assert.deepEqual(plan(s).unknown.map((x) => x.id), ['Place']);
  // A parent whose link does not hold (a rule that is off) is not a parent.
  const t = town({ people: ['A', 'B'], schools: ['S'], parents: [['A', 'B']], attends: [['B', 'S']] });
  t.links = t.links.filter((l) => l.property !== 'isParentOf');
  assert.deepEqual(homes(plan(t)), ['A', 'B']);
});

// Somebody nothing is known about is in no house (owner, 2026-12-17: "When we know nothing about an individual there should be list of unknowns over on the
// right side. don't put them in a house."): a person added from the avatars, with a face and nothing said about them, waits in the list of unknowns until
// something is said (a link, a school, an address, a color, an age). Without a face it is the same (above).
test('somebody nothing is known about is in the list of unknowns, not in a house; anything said about them moves them in', () => {
  const v = town({ people: ['Martin', 'Donny', 'Liam', 'Wendy'], parents: [['Martin', 'Donny']], bare: ['Liam', 'Wendy'], said: [['Wendy', 'hasFavoriteColor', 'red']] });
  for (const r of v.individuals) if (r.id === 'Liam' || r.id === 'Wendy') r.image = `https://example.org/${r.id}.png`;
  const p = plan(v);
  assert.deepEqual(p.unknowns.map((x) => [x.id, x.label, x.image]), [['Liam', 'Liam', 'https://example.org/Liam.png']], 'Liam: a face and nothing else');
  assert.deepEqual(homes(p), ['Donny+Martin', 'Wendy'], 'nobody nothing is known about has a house; a favorite color is something known');
  assert.ok(!p.people.some((x) => x.id === 'Liam') && !p.structures.some((x) => x.id === 'Liam') , 'and is neither a person on the street nor a building');
  // A link is something known: Liam, a friend of Donny's, moves in.
  const f = town({ people: ['Martin', 'Donny', 'Liam'], parents: [['Martin', 'Donny']], bare: ['Liam'], friends: [['Liam', 'Donny', true]] });
  f.individuals.find((r) => r.id === 'Liam').image = 'x.png';
  assert.deepEqual(plan(f).unknowns, []);
  assert.deepEqual(homes(plan(f)), ['Donny+Martin', 'Liam']);
});

// Every house has a number (owner, 2026-12-13: "The addresses should be 101, 102, 103, etc main st. So we put together a house for '101 main st' for anyone with a
// specific house number attribute. And everyone else just gets the next number assigned after any predefined numbers. And the house NUMBER overrides everything else.
// No house numbers then get matched with the same housing arrangements that currently drive the town. But it means that we can put anyone in the same house by just
// explicitly setting their address."). A person's favorite color colours the outside of their picture.
test('every house has a number: an address somebody says is the house and overrides spouses and parents; the others live as they always did and are numbered after the stated ones', () => {
  const people = ['Otto', 'Martin', 'Clara', 'Donny', 'Dax', 'Hannah'], parents = [['Otto', 'Martin'], ['Martin', 'Donny']], spouses = [['Martin', 'Clara']];
  // Nobody says an address: the houses are what they always were, and every one has a number, from 101, in the cast's order.
  const none = plan(town({ people, parents, spouses }));
  assert.deepEqual(homes(none), ['Clara+Donny+Martin', 'Dax', 'Hannah', 'Otto']);
  assert.deepEqual(none.households.map((h) => [h.members.join('+'), h.address]), [['Otto', '101 Main St'], ['Martin+Clara+Donny', '102 Main St'], ['Dax', '103 Main St'], ['Hannah', '104 Main St']]);
  assert.ok(none.people.every((x) => x.address === null && x.color === null), 'nobody says an address or a color: a person has none of their own');
  // The same words are the same house, whatever their case and spacing; the people who say it live in it; the others are numbered after the stated ones (102 is the highest).
  const at = plan(town({ people, parents, spouses, said: [['Dax', 'hasAddress', '101 Main St'], ['Hannah', 'hasAddress', ' 101  main st '], ['Otto', 'hasAddress', '102 Main St']] }));
  assert.deepEqual(homes(at), ['Clara+Donny+Martin', 'Dax+Hannah', 'Otto']);
  assert.equal(at.households.find((h) => h.members.includes('Dax')).address, '101 Main St');
  assert.equal(at.households.find((h) => h.members.includes('Otto')).address, '102 Main St');
  assert.equal(at.households.find((h) => h.members.includes('Martin')).address, '103 Main St', 'a house nobody gave an address is numbered after the stated ones');
  assert.match(at.why.Dax[0], /lives at 101 Main St/);
  // A child who says an address lives there, not with their parents; one who says none still lives with them, in the parent's house.
  const child = plan(town({ people: ['Martin', 'Donny', 'Dax'], parents: [['Martin', 'Donny'], ['Martin', 'Dax']], said: [['Martin', 'hasAddress', '7 Elm St'], ['Dax', 'hasAddress', '9 Oak St']] }));
  assert.deepEqual(homes(child), ['Dax', 'Donny+Martin']);
  assert.equal(child.households.find((h) => h.members.includes('Donny')).address, '7 Elm St', 'the child with no address of their own is at the parent\'s, and the house has its address');
  assert.match(child.why.Dax.join(' '), /says they live at 9 Oak St/);
  // The number comes before a marriage: two addresses for a married couple are two houses, and it is said why.
  const spouses2 = plan(town({ people: ['Martin', 'Clara', 'Donny'], parents: [['Martin', 'Donny']], spouses: [['Martin', 'Clara']], said: [['Martin', 'hasAddress', '1 A St'], ['Clara', 'hasAddress', '2 B St']] }));
  assert.deepEqual(homes(spouses2), ['Clara', 'Donny+Martin'], 'each lives at the address they say');
  assert.deepEqual(spouses2.households.map((h) => h.address), ['1 A St', '2 B St']);
  assert.match(spouses2.why.Clara.join(' '), /spouse of Martin, but they say different addresses/);
  // A spouse with no address of their own lives at the address of the one who has it; the same address puts anybody in one house, married or not.
  const one = plan(town({ people: ['Martin', 'Clara'], spouses: [['Martin', 'Clara']], said: [['Clara', 'hasAddress', '3 C St']] }));
  assert.deepEqual(one.households.map((h) => [h.members.join('+'), h.address]), [['Martin+Clara', '3 C St']]);
  const sameHouse = plan(town({ people: ['Martin', 'Dax', 'Hannah'], said: [['Martin', 'hasAddress', '5 D St'], ['Dax', 'hasAddress', '5 D St']] }));
  assert.deepEqual(sameHouse.households.map((h) => [h.members.join('+'), h.address]), [['Martin+Dax', '5 D St'], ['Hannah', '101 Main St']]);
  // The latest thing somebody says about a favorite color is the current one; a color is on the person's row, and a blank says none.
  const colour = plan(town({ people: ['Donny', 'Dax'], said: [['Donny', 'hasFavoriteColor', 'blue'], ['Donny', 'hasFavoriteColor', 'teal'], ['Dax', 'hasFavoriteColor', '   ']] }));
  assert.deepEqual(colour.people.map((x) => [x.id, x.color]), [['Donny', 'teal'], ['Dax', null]]);
});

// After school the friends who go to a school go to the park, to the right of the houses, and play there; the rest go home (owner, 2026-12-13).
test('friends are friends both ways or by the Symmetric rule, and nobody else', () => {
  const both = plan(town({ people: ['A', 'B', 'C'], friends: [['A', 'B'], ['B', 'A']] }));
  assert.deepEqual(both.friends, { A: ['B'], B: ['A'], C: [] });
  const mirrored = plan(town({ people: ['A', 'B'], friends: [['A', 'B', true]] }));
  assert.deepEqual(mirrored.friends, { A: ['B'], B: ['A'] }, 'a link the Symmetric rule mirrors is both ways');
  const oneWay = plan(town({ people: ['A', 'B'], friends: [['A', 'B']] }));
  assert.deepEqual(oneWay.friends, { A: [], B: [] }, 'with the rule off a one-sided link is no friendship');
});

// Siblings fight each night; friends play at the park every afternoon, at school or not; the juggler goes beside the park, in a clown hat, and ignores them
// (owner, 2026-12-13); a school or any building has the pencil a person has; and the rules are switched under the street as under the town's graph.
test('siblings (is sibling of, said from either end: a parent in common is not enough) and jugglers are in the plan', () => {
  const p = plan(town({ people: ['Martin', 'Donny', 'Tessa', 'Dax'], parents: [['Martin', 'Donny'], ['Martin', 'Tessa']], said: [['Dax', 'isJuggler', 'true'], ['Donny', 'isJuggler', 'false']] }));
  assert.deepEqual(p.siblings, { Martin: [], Donny: [], Tessa: [], Dax: [] }, 'a parent in common says nothing of siblings: only is sibling of does');
  const q = plan(town({ people: ['Martin', 'Donny', 'Tessa', 'Dax'], parents: [['Martin', 'Donny']], said: [['Tessa', 'isSiblingOf', 'Donny']] }));
  assert.deepEqual(q.siblings, { Martin: [], Donny: ['Tessa'], Tessa: ['Donny'], Dax: [] });
  assert.deepEqual(p.people.map((x) => [x.id, x.juggler]), [['Martin', false], ['Donny', false], ['Tessa', false], ['Dax', true]]);
});

test('every afternoon the friends play at the park and the juggler juggles beside it, siblings fight at night, a school has a pencil, and the rules are switched under the street', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43264 });
  const page = await openPage('http://127.0.0.1:43264/v2/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Donny and Dax are friends and neither goes to a school here: both still go to the park. Tessa is a juggler, and Martin's friend.
    await change(app, { op: 'property', property: 'isJuggler', on: true }, fact('state', 'Tessa', 'isFriendOf', 'Martin'));
    await page.until(`window.street && street.layout().players.size >= 3`, 'the ones who go to the park');
    const players = await page.run(`[...street.layout().players].map(([id, g]) => [id, g.juggle]).sort()`);
    assert.deepEqual(players, [['Dax', false], ['Donny', false], ['Tessa', true]], 'Donny and Dax are friends; Tessa juggles, and Martin (her friend) does not go: she ignores her friends, and he has no friend left to play with');
    const park = await page.run(`street.layout().park`);
    const mid = (g) => (0.55 + g.t1 + (0.735 - g.t2)) / 2;
    const gOf = (id) => page.run(`(() => { const g = street.layout().players.get(${JSON.stringify(id)}); return { t1: g.t1, t2: g.t2 }; })()`);
    const donny = await at('Donny', mid(await gOf('Donny')));
    assert.equal(donny.mode, 'park');
    assert.ok(donny.x >= park.x0 - 5 && donny.x <= park.x0 + park.w + 5, 'Donny plays in the park, school or not');
    const tessa = await at('Tessa', mid(await gOf('Tessa')));
    assert.equal(tessa.mode, 'juggle');
    assert.ok(tessa.x > park.x0 + park.w, `the juggler is just to the right of the playground (${tessa.x} > ${park.x0 + park.w})`);
    // Drawn there: a clown hat and balls on the juggler and on nobody else.
    await page.run(`street.setTime(${mid(await gOf('Tessa'))})`);
    await page.until(`document.querySelector('.person[data-person="Tessa"] .clown')?.getAttribute('display') === 'inline'`, 'the clown hat is on');
    assert.equal(await page.run(`document.querySelectorAll('.person .clown[display="inline"]').length`), 1, 'on one only');
    assert.equal(await page.run(`document.querySelector('.person[data-person="Tessa"] .balls').getAttribute('display')`), 'inline', 'and the balls');
    // Siblings fight at night: Donny and Tessa (version 1 says Donny is sibling of Tessa) are at home and fighting, and not in the day.
    await page.run(`street.setTime(0.95)`);
    await page.until(`street.fights().length === 1`, 'a fight at night');
    assert.deepEqual(await page.run(`street.fights()`), ['Donny|Tessa']);
    assert.ok(await page.run(`!!document.querySelector('.fight .star')`), 'the cloud is drawn');
    // Its popup (owner, 2026-12-19): "Sibling Rivalry: <A> and <B> are siblings, and so they argue at night".
    assert.deepEqual(await page.run(`(() => { const w = JSON.parse(document.querySelector('.fight').dataset.why); return [w.head, w.lead]; })()`),
      ['Sibling rivalry', 'Donny and Tessa are siblings, and so they argue at night.'], 'the fight says why');
    await page.run(`street.setTime(0.4)`);
    await page.until(`street.fights().length === 0`, 'and none by day');
    // A school has the pencil a person has: it opens that individual's card.
    assert.equal(await page.run(`document.querySelectorAll('.school .pencil').length`), 1, 'the school has a pencil');
    await page.run(`document.querySelector('.school .pencil').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))`);
    await page.until(`document.getElementById('card-pop') && !document.getElementById('card-pop').hidden`, 'the school\'s card opens');
    // The rules are not drawn under the street any more (owner, 2026-12-13): they are in the Town panel, with the rest of what the town runs.
    assert.equal(await page.run(`document.getElementById('rules')`), null, 'no rules under the street');
    assert.equal(await page.run(`document.getElementById('big-school-min-size')`), null, 'and no school size in the street: the Town panel has it');
  } finally { await page.close(); app.stop(); }
});

test('after school the friends who go to a small school walk to the park, to the right of the houses, play there and walk home; the others go home', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43265 });
  const page = await openPage('http://127.0.0.1:43265/v2/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Donny and Dax are friends; both go to Bremen Elementary (Dax is enrolled here), Tessa goes too and has no friend.
    // (a small school: five make one big here, so there is no bus and they walk; a big school's children ride to the park, and the next test holds that)
    await change(app, { op: 'set', values: { BigSchoolMinSize: 5 } }, fact('state', 'Dax', 'attends', SPE), fact('state', 'Tessa', 'attends', SPE));
    await page.until(`window.street && street.plan()?.attends.Dax && street.layout().players.size`, 'the friends who go to a school are players');
    assert.deepEqual([...(await page.run(`[...street.layout().players.keys()].sort()`))], ['Dax', 'Donny'], 'Donny and Dax are friends and at school; Tessa has no friend');
    const park = await page.run(`street.layout().park`);
    const houses = await page.run(`street.layout().houses.map((h) => h.x + h.w)`);
    assert.ok(park.x0 > Math.max(...houses), 'the park is to the right of the houses');
    assert.ok(await page.run(`document.querySelectorAll('.playground.park').length === 1`), 'and it is drawn');
    // At school until the bell, then the walk, then play in the park, then home; Tessa rides or walks home from school as always.
    assert.equal((await at('Donny', 0.5)).mode, 'school');
    assert.equal((await at('Donny', 0.56)).mode, 'walk', 'after the bell they walk to the park');
    for (const who of ['Donny', 'Dax']) {
      const g = await page.run(`(() => { const g = street.layout().players.get(${JSON.stringify(who)}); return { t1: g.t1, t2: g.t2 }; })()`);
      assert.ok(0.55 + g.t1 + g.t2 < 0.735 - 0.05, `${who} has time to play: ${JSON.stringify(g)}`);
      const p = await at(who, (0.55 + g.t1 + (0.735 - g.t2)) / 2);
      assert.equal(p.mode, 'park', `${who} plays in the park`);
      assert.ok(p.x >= park.x0 - 5 && p.x <= park.x0 + park.w + 5, `${who} is at the park (${p.x})`);
      assert.equal((await at(who, 0.735 - g.t2 / 2)).mode, 'walk', `${who} walks home from it`);
      assert.equal((await at(who, 0.78)).mode, 'home', `${who} is home by the evening`);
    }
    assert.notEqual((await at('Tessa', 0.65)).mode, 'park', 'a child with no friend at school does not go');
  } finally { await page.close(); app.stop(); }
});

test('the day on the street, on the real model: on foot to a small school, by bus to a big one, back home in the afternoon; the street follows the town', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43267 });
  const page = await openPage('http://127.0.0.1:43267/v2/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    // her seed with every teaching fact in effect and the Domain and range rule on: Donny attends Bremen Elementary, so it is a school
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: false });     // (it is on to begin with)
    // Until the rule that concludes it is on, the place Donny attends is a building: drawn, with no playground and no neon.
    await page.until(`window.street && street.plan()?.structures.length === 1 && document.querySelector('.building[data-building="BremenElementary"]')`, 'the place Donny attends, as a building');
    assert.equal(await page.run(`document.querySelectorAll('.school, .playground:not(.park)').length`), 0, 'a building has no playground');
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a street with a school');
    assert.ok(await page.run(`!!document.querySelector('.school[data-school="BremenElementary"] .playground') && !document.querySelector('.building')`), 'once it is a school it has a playground, and is no plain building');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school > rect').getBoundingClientRect(), p = document.querySelector('.playground:not(.park)').getBoundingClientRect(); return p.x >= s.right - 20 && p.width > 60; })()`), 'beside the building');
    const yard = `(() => { const st = document.querySelector('#street'); return document.querySelector('.playground:not(.park)').getBoundingClientRect().width / (st.getBoundingClientRect().width / st.viewBox.baseVal.width); })()`;
    const small = await page.run(yard);
    // A thing with nothing about it is an unknown, no building; once it is said to be a Library it is drawn as one; a school is listed with how many students it has.
    await change(app, { op: 'join', label: 'Annex' });
    await page.until(`document.querySelector('#unknowns [data-unknown="Annex"]')`, 'the new thing, among the unknowns');
    assert.equal(await page.run(`!!document.querySelector('.building[data-building="Annex"]')`), false, 'and no building');
    // (said to be a Building it is drawn as a hall with a plaque: tested on the real model once the build has the class Building, in street-buildings.test.mjs)
    
    assert.match(await page.run(`document.getElementById('schools').textContent`), /Bremen Elementary\s*on foot\s*1 student: Donny/);
    assert.ok(!(await page.run(`document.getElementById('lives').textContent`)).includes('Annex'), 'and it is no household');
    await change(app, { op: 'leave', id: 'Annex' });
    await page.until(`!document.querySelector('.building[data-building="Annex"]')`, 'and gone again');
    // Somebody with a face and nothing known about them is in the list of unknowns at the right side, in no house; a click opens their card.
    await change(app, { op: 'join', label: 'Liam', portrait: 'Liam' });
    await page.until(`document.querySelector('#unknowns:not([hidden]) [data-unknown="Liam"] img')`, 'Liam in the list of unknowns');
    assert.ok(await page.run(`(() => { const u = document.getElementById('unknowns').getBoundingClientRect(), s = document.getElementById('street').getBoundingClientRect(); return u.right > s.left + s.width * 0.75; })()`), 'at the right side of the street');
    assert.ok(!(await page.run(`document.getElementById('lives').textContent`)).includes('Liam') && !(await page.run(`street.plan().people.some((p) => p.id === 'Liam')`)), 'and in no house');
    const [bx, by] = await page.run(`(() => { const r = document.querySelector('[data-unknown="Liam"]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(bx, by);
    await page.until(`!document.getElementById('card-pop')?.hidden`, 'his card, to say something about him');
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
    await change(app, { op: 'leave', id: 'Liam' });
    await page.until(`document.getElementById('unknowns').hidden`, 'no unknowns, no list');
    await page.run(`street.setTime(0.05)`);
    const p = await page.run(`street.plan()`);
    assert.deepEqual(homes(p), ['Clara+Donny+Martin+Tessa', 'Dax', 'Otto'], 'Martin and Clara are married and their children live with them (Donny goes to school, Tessa does not); Otto, a grandparent, lives alone');
    assert.equal(p.schools[0].big, false);
    // The day has no line of controls over it (owner, 2026-12-13): a small clock in the corner tells the time, and pressing it slows the day down.
    assert.equal(await page.run(`document.querySelectorAll('.controls, #play, #ff, #clock, #when').length`), 0, 'no line of controls');
    const speedOf = () => page.run(`[street.speed(), document.getElementById('wall-clock').dataset.speed].join()`);
    const press = () => page.run(`document.getElementById('wall-clock').click()`);
    const badge = () => page.run(`(() => { const e = document.getElementById('clock-speed'); return e.hidden ? '' : e.textContent; })()`);
    assert.equal(await speedOf(), '2,2', 'it starts at 2x (owner, 2026-12-16: "the speed should be 2x by default")');
    assert.equal(await badge(), '2x', 'and says so beside the clock');
    await press();
    assert.equal(await speedOf(), '4,4', 'a press goes faster: 4x');
    await press();
    assert.equal(await speedOf(), '10,10', 'then 10x');
    await press();
    assert.equal(await speedOf(), '1,1', 'after the fastest it is back to 1x');
    assert.equal(await badge(), '', 'with nothing shown');
    await press();
    assert.equal(await speedOf(), '2,2', 'and then 2x again');
    assert.equal(await page.run(`document.getElementById('speed')`), null, 'there is no other speed to choose');
    // The hands are the time of the day, and the pace is the town's (Reasoning.StreetSpeed): another visit runs at the speed the town says.
    const townSpeed = async (n) => { for (let i = 0; i < 80; i++) { if ((await townNow(app)).world.StreetSpeed === n) return; await new Promise((r) => setTimeout(r, 100)); } assert.fail(`the town never said the day goes by at ${n}x`); };
    await townSpeed(2);
    await page.run(`street.setTime(0.3)`);                                      // 8:30
    await page.until(`document.getElementById('wall-clock').dataset.time?.includes('08:30')`, 'the clock says half past eight');
    assert.deepEqual(await page.run(`['hour-hand', 'minute-hand'].map((id) => document.getElementById(id).getAttribute('transform'))`), ['rotate(255)', 'rotate(180)'], 'the hour hand between eight and nine, the minute hand at the half hour');
    await press();                                                              // 4x
    await page.run(`window.__before = true; location.reload()`);
    await page.until(`!window.__before && typeof window.street?.speed === 'function' && street.plan()`, 'the street again');
    await townSpeed(4);
    await page.until(`street.speed() === 4`, 'another visit runs at 4x: the town says so');
    await press(); await press(); await press();                                // 10x, 1x and back to 2x
    assert.equal(await speedOf(), '2,2');
    await townSpeed(2);
    assert.equal(await page.run(`document.querySelectorAll('.neon').length`), 0, 'a school that is not big has no neon sign');
    // One student: he walks. At home at dawn, on the sidewalk on the way, at school during the day, on the sidewalk again, and home.
    assert.equal((await at('Donny', 0.05)).mode, 'home');
    const out = await at('Donny', 0.2);
    assert.equal(out.mode, 'walk');
    assert.ok(out.y >= 250, 'on the way: the sidewalk, the crossing or the alley');
    const school = await page.run(`street.layout().schools[0].cx`);
    assert.equal((await at('Donny', 0.4)).mode, 'school');
    assert.ok(Math.abs((await at('Donny', 0.4)).x - school) < 40, 'at the school');
    assert.equal((await at('Donny', 0.6)).mode, 'walk');
    assert.equal((await at('Donny', 0.9)).mode, 'home');
    // Everybody who does not go to school stays at home all day.
    for (const who of ['Otto', 'Clara', 'Tessa']) for (const t of [0.05, 0.2, 0.4, 0.6, 0.9]) assert.equal((await at(who, t)).mode, 'home', `${who} is at home at ${t}`);
    // Dax goes to no school and is at home all day, except that he is Donny's friend: friends go to the park every afternoon, school or not.
    for (const t of [0.05, 0.2, 0.4, 0.9]) assert.equal((await at('Dax', t)).mode, 'home', `Dax is at home at ${t}`);
    const dax = await page.run(`(() => { const g = street.layout().players.get('Dax'); return (0.55 + g.t1 + (0.735 - g.t2)) / 2; })()`);
    assert.equal((await at('Dax', dax)).mode, 'park', 'and in the park in the afternoon');

    // Three more students make it a big school (the model says so: at least 3): a bus takes all of them.
    for (const who of ['Dax', 'Tessa', 'Martin']) await change(app, fact('state', who, 'attends', SPE));
    await page.until(`street.plan().schools[0]?.big === true`, 'the street follows the town: a big school');
    // BIG is a neon sign in the middle of the building, and it flickers on as the school becomes big.
    // In order: the building has grown (it is growing now, with no sign yet), and only then does the neon sign flicker on.
    assert.ok(await page.run(`!!document.querySelector('.school.big.grow') && document.querySelectorAll('.neon').length === 0`), 'the building grows first, with no sign');
    await page.until(`document.querySelector('.school .neon.flicker-on[data-neon="on"]')`, 'the neon sign flickers on');
    assert.equal(await page.run(`document.querySelector('.school .neon text').textContent`), 'BIG');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school > rect').getBoundingClientRect(), n = document.querySelector('.school .neon').getBoundingClientRect(); return Math.abs((n.x + n.width / 2) - (s.x + s.width / 2)) < 3 && n.y > s.y && n.bottom < s.bottom; })()`), 'in the middle of the building');
    assert.ok(!(await page.run(`document.querySelector('.school .sign').textContent`)).includes('BIG'), 'and no longer in the school\'s name line');
    assert.notEqual(await page.run(`getComputedStyle(document.querySelector('.school .neon')).animationName`), 'none', 'a flicker is playing');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.school .neon')).animationDuration`), '1.5s', 'a flicker of 1500 ms, not a blink');
    // A drawing of the street while it goes on (anything else changing) joins it part way: it is not cut short.
    await page.run(`street.redraw()`);
    assert.match(await page.run(`document.querySelector('.school .neon.flicker-on')?.style.animationDelay || 'none'`), /^-\d+ms$/, 'the redrawn sign carries on from where it was');
    // A big school is bigger than a small one, and has a parking lot in front of its playground, where the bus waits when it is not in use.
    assert.equal(await page.run(`document.querySelectorAll('.school.big .parking-lot').length`), 1, 'a big school has a lot');
    assert.ok(await page.run(yard) > small * 1.3, 'the big school\'s playground is bigger than the small school\'s was');
    const wall = await page.run(`(() => { const r = document.querySelector('.school > rect'); return [r.width.baseVal.value, r.height.baseVal.value]; })()`);
    assert.equal(await page.run(`document.querySelector('.school.big > rect').getAttribute('fill')`), '#a8412f', 'a big school is brick red');
    assert.ok(wall[0] >= 340 && wall[1] >= 120, `a big school is bigger than a small one: ${wall}`);
    const lot = await page.run(`(() => { const l = document.querySelector('.parking-lot rect').getBoundingClientRect(), w = document.querySelector('.school > rect').getBoundingClientRect(), d = document.querySelector('.school rect[fill="#7a4a2b"]').getBoundingClientRect(); return [l.right, d.left, l.top, w.bottom, l.left, w.left]; })()`);
    assert.ok(lot[0] <= lot[1] + 2 && lot[2] >= lot[3] - 8 && lot[4] >= lot[5] - 40, `the bus's place is in front of the school, to the left of the front door: ${lot}`);
    const park = await page.run(`(() => { const b = street.layout().buses.values().next().value; return [street.busAt(b, 0.02), street.busAt(b, 0.4), street.busAt(b, 0.2), street.busAt(b, 0.9), b.park]; })()`);
    const xy = (p) => [p.x, p.y];
    assert.deepEqual([park[0], park[1], park[3]].map(xy), [park[4], park[4], park[4]].map(xy), 'the bus is in its place at dawn, in the middle of the school day and in the evening, facing the same way');
    assert.ok([park[0], park[1], park[3]].every((p) => p.hx === -1 && p.hy === 0), 'its nose west');
    const U = await page.run(`[street.layout().RX, street.layout().DY]`);
    assert.ok(park[2].y >= 300 && park[2].y <= 352 + U[1] && park[2].x <= U[0] + 26, `and on the street (the U round the right side) when it is carrying children: ${JSON.stringify(park[2])}`);
    // The school was big from its third student, so the street may have looked at the town between the third enrollment and the fourth (Martin's):
    // the day below is told of all four, once the street has all four. (On 2026-12-14 a run found Martin at home while the other three rode.)
    await page.until(`street.plan().schools[0].students.length === 4`, 'the street has all four students');
    await page.run(`street.setTime(0.05)`);
    assert.deepEqual(homes(await page.run(`street.plan()`)), ['Clara+Donny+Martin+Tessa', 'Dax', 'Otto'], 'every child lives with their parents, so going to school or not changes nothing about who lives where');
    const modes = async (t) => Object.fromEntries(await Promise.all(['Donny', 'Dax', 'Tessa', 'Martin', 'Otto'].map(async (w) => [w, (await at(w, t)).mode])));
    assert.deepEqual(await modes(0.05), { Donny: 'home', Dax: 'home', Tessa: 'home', Martin: 'home', Otto: 'home' });
    const morning = await modes(0.25);
    assert.ok(['Donny', 'Dax', 'Tessa', 'Martin'].every((w) => morning[w] === 'ride' || morning[w] === 'walk') && ['Donny', 'Dax', 'Tessa', 'Martin'].some((w) => morning[w] === 'ride'), `the students are on the bus: ${JSON.stringify(morning)}`);
    assert.equal(morning.Otto, 'home', 'and the one who does not go to school stays');
    assert.deepEqual(await modes(0.4), { Donny: 'school', Dax: 'school', Tessa: 'school', Martin: 'school', Otto: 'home' });
    const back = await modes(0.65);
    assert.ok(['Donny', 'Dax', 'Tessa', 'Martin'].some((w) => back[w] === 'ride'), `and home again on the bus: ${JSON.stringify(back)}`);
    assert.deepEqual(await modes(0.9), { Donny: 'home', Dax: 'home', Tessa: 'home', Martin: 'home', Otto: 'home' });
    // The bus is on the road, and nobody who rides is on the sidewalk.
    const ride = await page.run(`(() => { for (const t of [0.2, 0.25, 0.65]) for (const id of ['Donny', 'Dax', 'Tessa', 'Martin']) { const w = street.where(id, t); if (w.mode === 'ride') return w; } return null; })()`);
    assert.ok(ride && ride.y > 300, 'a rider is on the street');
    // Two students leaving take the school below three again (the model's own line): the sign flickers out.
    await change(app, ...['Martin', 'Dax'].map((who) => fact('unstate', who, 'attends', SPE)));
    await page.until(`street.plan().schools[0]?.big === false && document.querySelector('.school .neon.flicker-off[data-neon="off"]')`, 'the neon sign flickers out');
    // The page says why somebody lives where they do, in the model's own words.
    assert.match((await page.run(`street.plan().why.Dax.join(' ')`)), /no parent/);
  } finally { await page.close(); app.stop(); }
});

test('children at school are dragged from one school to another: the town changes at once and what is big is worked out again; a child at a big school wears a bus', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43268 });
  const page = await openPage('http://127.0.0.1:43268/v2/street/');
  const NORTH = 'NorthsideElementary';
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const attends = async () => (await townNow(app)).links.filter((l) => l.property === 'attends' && l.stated).map((l) => `${l.subject}>${l.object}`).sort();
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Dax', 'Tessa']) await change(app, fact('state', who, 'attends', SPE));
    // A second school, stated as one.
    await change(app, { op: 'join', label: 'Northside Elementary' }, fact('state', NORTH, 'isA', 'School'));
    await page.until(`window.street && street.plan()?.schools.length === 2`, 'two schools');
    await page.run(`street.setTime(0.31)`);
    await page.until(`street.plan().schools.find((s) => s.id === '${SPE}').big === true`, 'Bremen Elementary is big with three students');
    assert.deepEqual(await page.run(`street.plan().people.filter((p) => p.bigSchool).map((p) => p.id).sort()`), ['Dax', 'Donny', 'Tessa'], 'the three at the big school are marked');
    await page.until(`document.querySelectorAll('.person .badge').length === 3`, 'each wears the bus');
    assert.equal(await page.run(`document.querySelector('.person[data-person="Otto"] .badge')`), null, 'and nobody else does');
    await page.until(`document.querySelectorAll('.person .student-badge').length === 3`, 'each student wears the graduation cap');
    assert.equal(await page.run(`document.querySelector('.person[data-person="Otto"] .student-badge')`), null, 'and nobody who is no student does');
    await page.run(`for (const p of document.querySelectorAll('.person')) p.dataset.mode`);
    await page.until(`document.querySelector('.person[data-person="Dax"]')?.dataset.mode === 'school'`, 'Dax at school');
    await new Promise((r) => setTimeout(r, 800));
    // Drag Dax onto the other school with the mouse: the town has the change, and the big school is no longer big.
    const [kx, ky] = await centre('.person[data-person="Dax"] .ring');
    const [nx, ny] = await centre(`.school[data-school="${NORTH}"] > rect`);
    await page.drag(kx, ky, nx, ny);
    await page.until(`street.plan().schools.find((s) => s.id === '${SPE}').students.length === 2`, 'two students left');
    assert.deepEqual((await attends()).filter((r) => r.startsWith('Dax')), [`Dax>${NORTH}`], 'the town says Dax attends the other school, and no longer this one');
    const after = await page.run(`street.plan().schools.map((s) => [s.id, s.students.length, s.big])`);
    assert.deepEqual(after.sort(), [[NORTH, 1, false], [SPE, 2, false]].sort(), 'neither is big now');
    assert.equal(await page.run(`document.querySelectorAll('.person .badge').length`), 0, 'so nobody wears the bus');
    // In order: the sign flickers out first, over a building that is still big; only then is the building small.
    assert.ok(await page.run(`!!document.querySelector('.school.big') && !!document.querySelector('.school.big .parking-lot')`), 'the building is still big while the sign goes');
    assert.ok(await page.run(`[...document.querySelectorAll('.neon')].length === 1 && [...document.querySelectorAll('.neon')].every((n) => n.dataset.neon === 'off' && n.classList.contains('flicker-off'))`), 'and the sign flickers out');
    await page.until(`!document.querySelector('.school.big') && document.querySelectorAll('.parking-lot').length === 0 && document.querySelectorAll('.neon').length === 0`, 'then the building is small, the lot gone');
    await new Promise((r) => setTimeout(r, 900));          // Dax walks to his new school before he is picked up again
    // And back: the first school has three again, the sign flickers on, the three wear the bus.
    const [bx, by] = await centre('.person[data-person="Dax"] .ring');
    const [sx, sy] = await centre(`.school[data-school="${SPE}"] > rect`);
    await page.drag(bx, by, sx, sy);
    await page.until(`street.plan().schools.find((s) => s.id === '${SPE}').big === true && document.querySelectorAll('.person .badge').length === 3`, 'big again, three badges');
    // In order: the building grows first, with no sign; only then does the neon sign flicker on.
    assert.ok(await page.run(`!!document.querySelector('.school.big')`), 'the building is big');
    await page.until(`!!document.querySelector('.school .neon.flicker-on')`, 'the sign flickers on, after the building has grown');
    // Dropped on nothing, a child goes back and nothing changes.
    const before = await attends();
    const [ax, ay] = await centre('.person[data-person="Donny"] .ring');
    await page.drag(ax, ay, 60, 120);
    await new Promise((r) => setTimeout(r, 600));
    assert.deepEqual(await attends(), before, 'a drop on the sky changes nothing');
    // Anybody can be dragged onto a school, whether or not they were at one: Otto, who lives alone and goes nowhere, goes to the other school.
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 900));
    const [mx, my] = await centre('.person[data-person="Otto"] .ring');
    const [nx2, ny2] = await centre(`.school[data-school="${NORTH}"] > rect`);
    await page.drag(mx, my, nx2, ny2);
    await page.until(`street.plan().attends.Otto === '${NORTH}'`, 'Otto attends the other school');
    assert.ok((await attends()).includes(`Otto>${NORTH}`));
    // And onto a plain building too: with the rule that makes a place a school off, the first school is only a building, and dragging
    // Otto onto it makes him attend that one instead.
    await app.api('POST', '/api/rules/domain/switch', { on: false });
    await page.until(`document.querySelector('.building[data-building="${SPE}"]')`, 'the first school as a plain building');
    await new Promise((r) => setTimeout(r, 900));
    const [m2x, m2y] = await centre('.person[data-person="Otto"] .ring');
    const [bx2, by2] = await centre(`.building[data-building="${SPE}"] > rect`);
    await page.drag(m2x, m2y, bx2, by2);
    await page.until(`street.plan().unknown.length === 1`, 'the street looks again');
    const after2 = await attends();
    assert.ok(after2.includes(`Otto>${SPE}`) && !after2.includes(`Otto>${NORTH}`), `Otto moved to the building: ${after2}`);
    // Dropped on the place they already attend (a building, so it is no school of theirs yet): nothing to change, and no complaint.
    await new Promise((r) => setTimeout(r, 900));
    const [k2x, k2y] = await centre('.person[data-person="Dax"] .ring');
    const [bx3, by3] = await centre(`.building[data-building="${SPE}"] > rect`);
    await page.drag(k2x, k2y, bx3, by3);
    await new Promise((r) => setTimeout(r, 800));
    assert.equal(await page.run(`document.getElementById('message').textContent`), '', 'no error');
    assert.deepEqual(await attends(), after2, 'and nothing changed');
  } finally { await page.close(); app.stop(); }
});

test('a school nobody attends is the empty building, shuttered on the street, and whoever is dropped on it attends it', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43273 });
  const page = await openPage('http://127.0.0.1:43273/v2/street/');
  const NORTH = 'NorthsideElementary';
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await change(app, { op: 'join', label: 'Northside Elementary' }, fact('state', NORTH, 'isA', 'School'));
    await page.until(`document.querySelector('.school.empty[data-school="${NORTH}"]')`, 'the empty building is drawn shuttered');
    // Like the BIG sign of a big school, an empty building carries an EMPTY neon sign on its front (owner, 2026-12-11), lit, in the
    // middle of the building; the first drawing shows it as it is, with no flicker.
    const sign = `.school[data-school="${NORTH}"] .empty-neon`;
    assert.equal(await page.run(`document.querySelector('${sign}')?.dataset.emptyNeon`), 'on', 'the EMPTY sign is lit');
    assert.equal(await page.run(`document.querySelector('${sign} text').textContent`), 'EMPTY');
    assert.ok(await page.run(`(() => { const s = document.querySelector('.school[data-school="${NORTH}"] > rect').getBoundingClientRect(), n = document.querySelector('${sign}').getBoundingClientRect(); return Math.abs((n.x + n.width / 2) - (s.x + s.width / 2)) < 3 && n.y > s.y && n.bottom < s.bottom; })()`), 'in the middle of the building');
    assert.equal(await page.run(`document.querySelectorAll('.neon').length`), 0, 'and it is no BIG sign');
    assert.equal(await page.run(`document.querySelectorAll('.school:not(.empty) .empty-neon').length`), 0, 'a school somebody attends has none');
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 900));
    const [mx, my] = await centre('.person[data-person="Otto"] .ring');
    const [nx, ny] = await centre(`.school[data-school="${NORTH}"] > rect`);
    await page.drag(mx, my, nx, ny);
    await page.until(`street.plan().attends.Otto === '${NORTH}'`, 'Otto attends it');
    await page.until(`!document.querySelector('.school.empty[data-school="${NORTH}"]')`, 'and it is no longer empty');
    // The sign flickers out as somebody attends it, as the BIG sign does when a school stops being big, and is gone afterwards.
    await page.until(`document.querySelector('${sign}.flicker-off[data-empty-neon="off"]')`, 'the EMPTY sign flickers out');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('${sign}')).animationDuration`), '1.5s', 'a flicker of 1500 ms, not a blink');
    await page.until(`!document.querySelector('${sign}')`, 'and then it is gone', 6000);
    // And it flickers on again when the school is empty again.
    await change(app, fact('unstate', 'Otto', 'attends', NORTH));
    await page.until(`document.querySelector('${sign}.flicker-on[data-empty-neon="on"]')`, 'the EMPTY sign flickers on when nobody attends it again');
  } finally { await page.close(); app.stop(); }
});

test('nobody walks a child to school: a parent stays at home all day, and a school\'s name is in blue under it while a house has no name', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43269 });
  const page = await openPage('http://127.0.0.1:43269/v2/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a street with a small school');
    const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
    // Donny walks to school and back; his parents and everybody else stay at home all day.
    assert.equal((await at('Donny', 0.28)).mode, 'walk', 'Donny walks to school');
    for (const t of [0.1, 0.2, 0.28, 0.4, 0.55, 0.6, 0.9]) for (const who of ['Martin', 'Clara', 'Tessa', 'Otto']) assert.equal((await at(who, t)).mode, 'home', `${who} at ${t}`);
    assert.equal(await page.run(`street.layout().escort`), undefined, 'there is no escort at all');
    // The school's name: white and bold, on the dark bar across the top of its building. The houses carry no name. A small school is a small
    // kind of building (lower and narrower, another colour than a big one), not only a smaller copy.
    const name = await page.run(`(() => { const g = document.querySelector('.school'), t = g.querySelector('.school-name'), s = getComputedStyle(t), bar = g.querySelectorAll(':scope > rect')[1], tb = t.getBoundingClientRect(), bb = bar.getBoundingClientRect(); return { fill: s.fill, weight: s.fontWeight, bar: bar.getAttribute('fill'), inside: tb.x >= bb.x && tb.right <= bb.right && tb.y >= bb.y && tb.bottom <= bb.bottom, wall: g.querySelector(':scope > rect').getAttribute('fill'), height: g.querySelector(':scope > rect').height.baseVal.value }; })()`);
    assert.equal(name.fill, 'rgb(255, 255, 255)'); assert.ok(Number(name.weight) >= 700); assert.equal(name.bar, '#1c2a3a'); assert.ok(name.inside, 'the name is on the dark bar');
    assert.ok(name.height < 84, `a small school is a low building: ${name.height}`);
    assert.notEqual(name.wall, '#a8412f', 'a small school is not the big school\'s colour');
    assert.equal(await page.run(`document.querySelectorAll('.house .sign').length`), 0, 'a house has no name on it');
  } finally { await page.close(); app.stop(); }
});

test('a spouse dragged out of the house is no longer married and lives in a house of her own; dragged onto her husband\'s house, they are spouses again', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43298 });
  const page = await openPage('http://127.0.0.1:43298/v2/street/');
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  const homes = () => page.run(`street.plan().households.map((h) => [...h.members].sort().join('+')).sort()`);
  const married = async () => (await townNow(app)).links.filter((l) => l.property === 'isSpouseOf' && l.stated).map((l) => [l.subject, l.object].sort().join('+'));
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'the street');
    await page.run(`street.setTime(0.05)`);
    await page.until(`document.querySelector('.person[data-person="Clara"]')?.dataset.mode === 'home'`, 'Clara at home');
    await new Promise((r) => setTimeout(r, 900));
    assert.deepEqual(await homes(), ['Clara+Donny+Martin+Tessa', 'Dax', 'Otto'], 'a grandparent lives alone, the married couple with their children');
    assert.deepEqual(await married(), ['Clara+Martin']);
    // Out of the house, into the sky: the marriage is gone, and Clara, who the town says is a person, lives in a house of her own.
    const [sx, sy] = await centre('.person[data-person="Clara"] .ring');
    const sky = await page.run(`(() => { const r = document.getElementById('street').getBoundingClientRect(); return [r.x + 30, r.y + 30]; })()`);
    await page.drag(sx, sy, sky[0], sky[1]);
    await page.until(`street.plan().households.some((h) => [...h.members].join('+') === 'Clara')`, 'Clara in a house of her own');
    assert.deepEqual(await homes(), ['Clara', 'Dax', 'Donny+Martin+Tessa', 'Otto']);
    assert.deepEqual(await married(), [], 'the town says they are not married: it is a fact, not a mark of the street');
    // It is the town's: loaded again, she is still in her own house.
    await page.run(`window.__before = true; location.reload()`);
    await page.until(`!window.__before && typeof window.street?.plan === 'function' && street.plan()?.households.some((h) => [...h.members].join('+') === 'Clara')`, 'still in her own house after a reload');
    // Dragged onto Martin's house, they are married again and live together.
    await page.run(`street.setTime(0.05)`);
    await new Promise((r) => setTimeout(r, 900));
    const [ax, ay] = await centre('.person[data-person="Clara"] .ring');
    const martin = await page.run(`street.layout().home.get('Martin').i`);
    const [hx, hy] = await centre(`.house[data-house="${martin}"] > rect`);
    await page.drag(ax, ay, hx, hy);
    await page.until(`street.plan().households.some((h) => [...h.members].sort().join('+') === 'Clara+Donny+Martin+Tessa')`, 'together again');
    assert.deepEqual(await married(), ['Clara+Martin']);
    // Somebody who lives alone cannot be dragged out of a house they share with nobody.
    const [mx, my] = await centre('.person[data-person="Otto"] .ring');
    await page.drag(mx, my, sky[0], sky[1]);
    assert.deepEqual(await married(), ['Clara+Martin'], 'Otto has no spouse to leave');
  } finally { await page.close(); app.stop(); }
});

test('an avatar has the town\'s pencil and opens the same card on the graph beside it', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43273 });
  const street = await openPage('http://127.0.0.1:43273/v2/?stop=street');
  const inStreet = (expression) => `(() => { const w = document.getElementById('stop-editor').contentWindow, d = w && w.document; return d && d.readyState === 'complete' && w.street && w.street.plan() ? (${expression}) : null; })()`;
  const inGraph = (expression) => `(() => { const d = document.getElementById('stop-town').contentDocument; return d && d.readyState === 'complete' ? (${expression}) : null; })()`;
  try {
    await street.size(1500, 900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await street.until(inStreet(`w.street.plan().schools.length === 1`), 'a street with a school');
    // What it takes to be a big school is the town's own setting (in the Town panel, not here): the street follows it.
    assert.equal(await street.run(inStreet(`w.street.plan().schools[0].big`)), false, 'one student is not a big school');
    await change(app, { op: 'set', values: { BigSchoolMinSize: 1 } });
    await street.until(inStreet(`w.street.plan().schools[0].big === true`), 'with a minimum of one it is');
    // The pencil on an avatar: pointed at, that person's card opens right there beside them, in the street itself, and not on the graph.
    await street.until(inGraph(`!!d.querySelector('#graph [data-node="Dax"]')`), 'the graph');
    await street.run(inStreet(`d.querySelector('.person[data-person="Dax"] .pencil').dispatchEvent(new PointerEvent('pointerenter', { bubbles: false }))`));
    await street.until(inStreet(`(() => { const pop = d.getElementById('card-pop'); const c = pop && !pop.hidden && pop.querySelector('iframe').contentDocument; return c && c.getElementById('person-pop')?.open && c.querySelector('#person-pop input.name')?.value === 'Dax'; })()`), 'Dax\'s card, in the street');
    assert.equal(await street.run(inGraph(`!!d.getElementById('person-pop')?.open`)), false, 'and not on the graph');
    // It is beside the avatar (not over somebody else's) and goes with Escape.
    assert.ok(await street.run(inStreet(`(() => { const a = d.querySelector('.person[data-person="Dax"] .ring').getBoundingClientRect(), c = d.getElementById('card-pop').getBoundingClientRect(); return c.left >= a.right - 2 || c.right <= a.left + 2; })()`)), 'beside, not over');
    // It keeps up with the town: a fact stated elsewhere (here by the API) shows on the card that is open, without leaving the stop.
    await app.api('POST', '/api/facts', { subject: 'Otto', property: 'isFriendOf', object: 'Dax' });
    await street.until(inStreet(`(() => { const c = d.getElementById('card-pop').querySelector('iframe').contentDocument; return /friend of\\s*Otto|Otto/.test([...c.querySelectorAll('#person-pop .facts li')].map((li) => li.textContent).join(' ')); })()`), 'Dax\'s open card shows Otto as his friend');
    await street.run(inStreet(`d.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))`));
    await street.until(inStreet(`d.getElementById('card-pop').hidden`), 'gone with Escape');
  } finally { await street.close(); app.stop(); }
});

test('at school the children play in the playground, not in front of it', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43277 });
  const page = await openPage('http://127.0.0.1:43277/v2/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Dax', 'Tessa']) await change(app, fact('state', who, 'attends', SPE));
    await page.until(`window.street && street.plan()?.schools[0]?.students.length === 3`, 'three students');
    await page.run(`street.setTime(0.4)`);
    // (Donny has a grade level, so he stands at his grade's window: the test after this one holds that)
    const where = () => page.run(`(() => { const yard = street.layout().schools[0]; const x0 = yard.x + yard.w + 10; return Object.fromEntries(['Dax', 'Tessa'].map((id) => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(document.querySelector('.person[data-person="' + id + '"]').getAttribute('transform')); return [id, [Number(m[1]) - x0, Number(m[2])]]; })); })()`);
    await new Promise((r) => setTimeout(r, 2500));
    const a = await where();
    for (const [id, [x]] of Object.entries(a)) assert.ok(x > -5 && x < 160, `${id} is in the playground: ${x}`);
    await new Promise((r) => setTimeout(r, 900));
    const b = await where();
    assert.notDeepEqual(a, b, 'and they move: they play');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-17: a school says how many students it has, writes each grade its students have under a window, and a student with a grade
// goes to that window and stays at it through the day instead of going out to the yard; the windows are big enough to show a face.
test('a school counts its students, writes their grades under its windows, and a student with a grade stands at that window instead of playing in the yard', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43284 });
  const page = await openPage('http://127.0.0.1:43284/v2/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Dax', 'Tessa']) await change(app, fact('state', who, 'attends', SPE));
    await page.until(`window.street && street.plan()?.schools[0]?.students.length === 3`, 'three students');
    const graded = await page.run(`street.plan().people.filter((p) => p.grade !== null).map((p) => p.id + ':' + p.grade).sort()`);
    assert.ok(graded.length >= 1, `somebody has a grade level: ${graded}`);
    const read = await page.run(`(() => { const g = document.querySelector('.school'); return { count: g.querySelector('.student-count')?.textContent, labels: [...g.querySelectorAll('.grade-label')].map((t) => t.textContent), windows: [...g.querySelectorAll('rect.window')].map((r) => [Number(r.getAttribute('width')), Number(r.getAttribute('height'))]) }; })()`);
    assert.equal(read.count, 'Students: 3');
    const big = await page.run(`street.plan().schools[0].big`);
    assert.equal(await page.run(`document.querySelector('.school .grade-label').getAttribute('fill')`), big ? '#ffffff' : '#1c2a3a', 'grades are white on the big school and dark on a small one');
    const grades = [...new Set(graded.map((x) => Number(x.split(':')[1])))].sort((a, b) => a - b);
    assert.deepEqual(read.labels, grades.map((n) => `${n}${['th', 'st', 'nd', 'rd'][n % 10] && ![11, 12, 13].includes(n % 100) ? ['th', 'st', 'nd', 'rd'][n % 10] : 'th'}`));
    assert.ok(read.windows.length && read.windows.every(([w, h]) => w >= 30 && h >= 28), 'the windows are big enough to show a face');
    // Play time: the graded student is behind the wall at their window, an ungraded one is in the yard.
    await page.run(`street.setTime(0.4)`);
    await new Promise((r) => setTimeout(r, 2500));
    const at = (id) => page.run(`(() => { const s = street.layout().schools[0], p = document.querySelector('.person[data-person="${id}"]'), m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { x: Number(m[1]), clipped: p.parentNode.hasAttribute('clip-path'), side: s.x + s.w }; })()`);
    for (const entry of graded) { const w = await at(entry.split(':')[0]); assert.ok(w.clipped && w.x < w.side, `${entry} stands at their window, not in the yard: ${JSON.stringify(w)}`); }
    const free = await page.run(`street.plan().people.filter((p) => p.grade === null && street.plan().schools[0].students.includes(p.id)).map((p) => p.id)`);
    for (const id of free) { const w = await at(id); assert.ok(!w.clipped && w.x > w.side, `${id} has no grade and plays in the yard`); }
  } finally { await page.close(); app.stop(); }
});

// 2026-12-10, found filming: a child still inside the house when the day is moved into play time (the clock's slider, or a page
// opened at midday) was drawn at no size in the picture's top corner until the page was loaded again. On the way to the door
// they have no play spot yet, and the size was read off one: scale(NaN), which the test above cannot see (it reads the
// attribute's translate; the browser throws the whole transform away).
test('a child who is at home when the day is moved to school time is still drawn: nobody has a size that is not a number', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43277 });
  const page = await openPage('http://127.0.0.1:43277/v2/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Dax', 'Tessa']) await change(app, fact('state', who, 'attends', SPE));
    await page.until(`window.street && street.plan()?.schools[0]?.students.length === 3`, 'three students');
    const sizes = () => page.run(`Object.fromEntries([...document.querySelectorAll('[data-person]')].map((g) => [g.dataset.person, (/scale\\(([^)]*)\\)/.exec(g.getAttribute('transform') || '') || [])[1]]))`);
    // the day is moved the way the clock's hand would be: nobody is put back where they were
    const slide = (to) => page.run(`street.jump(${to})`);
    await slide(0.02);                                          // everybody at home, inside
    await new Promise((r) => setTimeout(r, 900));
    await slide(0.4);                                           // and the day is moved to the middle of school
    for (const wait of [200, 1200, 2500]) {
      await new Promise((r) => setTimeout(r, wait));
      const now = await sizes();
      for (const [id, size] of Object.entries(now)) assert.ok(Number.isFinite(Number(size)) && Number(size) > 0, `${id} is drawn at a size (scale(${size})) ${wait} ms on`);
    }
  } finally { await page.close(); app.stop(); }
});

test('the bus turns: down the right side nose on and tail on, round the end of the street, and backs into its place side on', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43279 });
  const page = await openPage('http://127.0.0.1:43279/v2/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Dax', 'Tessa']) await change(app, fact('state', who, 'attends', SPE));
    await page.until(`window.street && street.plan()?.schools[0]?.big === true`, 'a big school');
    const trace = await page.run(`(() => { const b = street.layout().buses.values().next().value; const out = []; for (let t = 0.10; t <= 0.285; t += 0.002) out.push(street.busAt(b, t)); return out; })()`);
    const dirs = new Set(trace.map((p) => `${Math.round(p.hx)},${Math.round(p.hy)}`));
    for (const d of ['-1,0', '1,0', '0,1', '0,-1']) assert.ok(dirs.has(d), `the bus points ${d} at some time of the morning: ${[...dirs]}`);
    // The end of the street: it goes west on one lane and comes back east on the other (it turns round, it does not reverse out).
    assert.ok(trace.some((p, i) => i && p.hx < -0.9 && trace[i - 1].hx < -0.9 && p.x < trace[i - 1].x) && trace.some((p, i) => i && p.hx > 0.9 && p.x > trace[i - 1].x), 'it drives west and drives east, nose first both ways');
    // Backing into its place: it moves east with its nose west.
    const back = await page.run(`(() => { const b = street.layout().buses.values().next().value; const out = []; for (let t = 0.299; t <= 0.319; t += 0.002) out.push(street.busAt(b, t)); return out; })()`);
    assert.ok(back.some((p, i) => i && p.x > back[i - 1].x + 0.2 && p.hx < 0), 'it reverses into its place: moving east, nose west');
    const last = back.at(-1), park = await page.run(`street.layout().buses.values().next().value.park`);
    assert.ok(Math.abs(last.x - park.x) < 3 && Math.abs(last.y - park.y) < 3, 'and ends in its place');
    // It is drawn for the angle it has, through every angle on the way round (a box with a side, a corner, a front, a rear): not four views swapped.
    const angles = new Set();
    for (let k = 0; k < 40; k++) { await page.run(`street.setTime(${0.1 + k * 0.0047})`); await new Promise((r) => setTimeout(r, 110)); angles.add(Math.round(Number(await page.run(`document.querySelector('.bus').dataset.heading`)) / 15)); }
    assert.ok(angles.size >= 10, `many different angles: ${[...angles].sort((a, b) => a - b).map((a) => a * 15)}`);
    assert.ok(await page.run(`document.querySelectorAll('.bus .bus-body polygon').length > 8`), 'with faces and windows drawn');
  } finally { await page.close(); app.stop(); }
});

test('at school the children stand at the front, go in through the front door, show at the windows behind the wall, play in the playground, and come back the same way', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43280 });
  const page = await openPage('http://127.0.0.1:43280/v2/street/');
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a school');
    const at = async (t, wait = 1400) => { await page.run(`street.setTime(${t})`); await new Promise((r) => setTimeout(r, wait)); return page.run(`(() => { const s = street.layout().schools[0], p = document.querySelector('.person[data-person="Donny"]'), w = p.parentNode, m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { x: Number(m[1]), y: Number(m[2]), clipped: w.hasAttribute('clip-path'), side: s.x + s.w, front: 252 + street.layout().DY, cx: s.cx }; })()`); };
    const T = { arrive: 0.285, stand: 0.067, transit: 0.035, bell: 0.55 };
    // Just arrived: outside at the front, to the right of the door, to be seen (and moved).
    const front = await at(T.arrive + T.stand / 2);
    assert.ok(!front.clipped && Math.abs(front.y - front.front) < 8 && front.x > front.cx, 'standing in front of the school, to the right of the door');
    // Going in: the door, then behind the wall: clipped to the windows.
    const seen = [];
    for (let k = 0; k < 8; k++) { const p = await at(T.arrive + T.stand + (T.transit * (k + 0.5)) / 8, 350); seen.push(p); }
    assert.ok(seen.some((p) => p.clipped), 'on the way in they are behind the wall');
    assert.ok(seen.some((p) => p.clipped && p.y < front.front - 20), 'up inside the school, at window height');
    // Playing: in the playground, to the right of the school, not in front of it.
    const play = await at((T.arrive + T.stand + T.transit + T.bell - T.stand - T.transit) / 2, 1500);
    assert.ok(play.clipped && play.x < play.side, `Donny has a grade level: at his grade's window, not in the yard: ${play.x} < ${play.side}`);
    // And back: behind the wall again, then in front.
    const out = [];
    for (let k = 0; k < 8; k++) out.push(await at(T.bell - T.stand - T.transit + (T.transit * (k + 0.5)) / 8, 350));
    assert.ok(out.some((p) => p.clipped), 'on the way back they are behind the wall again');
    const home = await at(T.bell - T.stand / 2);
    assert.ok(!home.clipped && Math.abs(home.y - home.front) < 8, 'and standing at the front again before they go home');
  } finally { await page.close(); app.stop(); }
});

test('the ground goes dark at night, and small trees and shrubs fill the yard, never the alley, a building or the playground', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43284 });
  const page = await openPage('http://127.0.0.1:43284/v2/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'a school');
    const lawn = async (t) => { await page.run(`street.setTime(${t})`); await new Promise((r) => setTimeout(r, 500)); return page.run(`(() => { const m = /rgb\\((\\d+),(\\d+),(\\d+)\\)|#(..)(..)(..)/.exec(document.getElementById('lawn').getAttribute('fill')); return m[1] ? [m[1], m[2], m[3]].map(Number) : [m[4], m[5], m[6]].map((h) => parseInt(h, 16)); })()`); };
    const day = await lawn(0.4), night = await lawn(0.93);
    assert.ok(day.reduce((a, b) => a + b) > 600 && night.reduce((a, b) => a + b) < 200, `the ground is light by day and dark at night: ${day} / ${night}`);
    assert.equal(await page.run(`getComputedStyle(document.getElementById('mountains')).filter.startsWith('brightness')`), true, 'and the mountains dim');
    const plants = await page.run(`(() => { const L = street.layout(), s = L.schools[0]; const spots = [...document.querySelectorAll('#plants > g')].map((g) => { const m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(g.getAttribute('transform')); return [Number(m[1]), Number(m[2])]; }); return { n: spots.length, alley: spots.filter(([x, y]) => Math.abs(x - s.zx) < 20 && y > 340).length, front: spots.filter(([x, y]) => x > s.x - 12 && x < s.x + s.w + s.play + 14 && y > 252 + L.DY - 60).length }; })()`);
    assert.ok(plants.n > 15, `the yard has trees and shrubs: ${plants.n}`);
    assert.equal(plants.alley, 0, 'none in the alley the children walk down');
    assert.equal(plants.front, 0, 'none in front of the school or in its playground');
  } finally { await page.close(); app.stop(); }
});

test('the children ride in the bus, not behind it: at its windows, clipped to them, carried with it all the way round', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43286 });
  const page = await openPage('http://127.0.0.1:43286/v2/street/');
  try {
    await page.size(900, 1100);
    await app.api('POST', '/api/scenarios/all/run', {});
    await app.api('POST', '/api/rules/domain/switch', { on: true });
    for (const who of ['Dax', 'Tessa']) await change(app, fact('state', who, 'attends', SPE));
    await page.until(`window.street && street.plan()?.schools[0]?.big === true`, 'a big school');
    // The times the three are on the bus, and how far each is from it (at the same instant, in the street's own coordinates).
    const trace = [];
    for (const t of [0.255, 0.262, 0.27, 0.277, 0.283]) {
      await page.run(`street.setTime(${t})`);
      await new Promise((r) => setTimeout(r, 900));
      trace.push(await page.run(`(() => { const b = document.querySelector('.bus'), m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(b.getAttribute('transform')), riders = ['Donny', 'Dax', 'Tessa'].map((id) => { const p = document.querySelector('.person[data-person="' + id + '"]'), q = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { mode: p.dataset.mode, d: Math.hypot(Number(q[1]) - Number(m[1]), Number(q[2]) - Number(m[2])), clipped: p.parentNode.getAttribute('clip-path') || '' }; }); return riders; })()`));
    }
    const riding = trace.flat().filter((r) => r.mode === 'ride');
    assert.ok(riding.length >= 6, `the children are on the bus at those times: ${riding.length}`);
    assert.ok(riding.every((r) => r.d < 50), `each is within the bus (not trailing it): ${riding.map((r) => Math.round(r.d))}`);
    assert.ok(riding.every((r) => /bus-clip/.test(r.clipped)), 'and shows only at its windows');
    // And while it is moving, fast: nobody is towed along behind it.
    await page.run(`street.setTime(0.2); street.setPace(10); street.resume()`);       // (10x, and the day goes on)
    const moving = [];
    for (let i = 0; i < 16; i++) {
      await new Promise((r) => setTimeout(r, 130));
      moving.push(...(await page.run(`(() => { const b = document.querySelector('.bus'), m = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(b.getAttribute('transform')); return ['Donny', 'Dax', 'Tessa'].map((id) => { const p = document.querySelector('.person[data-person="' + id + '"]'), q = /translate\\(([-\\d.]+) ([-\\d.]+)\\)/.exec(p.getAttribute('transform')); return { mode: p.dataset.mode, boarded: p.parentNode.hasAttribute('clip-path'), d: Math.hypot(Number(q[1]) - Number(m[1]), Number(q[2]) - Number(m[2])) }; }); })()`)));
    }
    const carried = moving.filter((r) => r.mode === 'ride' && r.boarded);        // (not the instant they are stepping on)
    assert.ok(carried.length > 2, `they ride while it moves: ${carried.length}`);
    assert.ok(carried.every((r) => r.d < 50), `none trails the moving bus: ${carried.map((r) => Math.round(r.d)).join(' ')}`);
  } finally { await page.close(); app.stop(); }
});

// On the real model (owner, 2026-12-13): a favorite color colours the outside of a picture, and a physical address adds a house with that address, which
// whoever says it lives in; with nobody saying either the street is what it always was.
test('a favorite color colours the outside of a picture, and a house is added for an address somebody says', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43266 });
  const page = await openPage('http://127.0.0.1:43266/v2/street/');
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Version 1 says colours and addresses for the cast: they are taken back first, so the street starts as it is with nobody saying either.
    await change(app, { op: 'property', property: 'hasAddress', on: true });
    const others = (await townNow(app)).values.filter((v) => ['hasFavoriteColor', 'hasAddress'].includes(v.property));
    await change(app, ...others.map((v) => ({ op: 'unstate', subject: v.individual, property: v.property, value: v.value })));
    await page.until(`window.street && street.plan()?.households.length >= 3 && document.querySelectorAll('.address-plate').length >= 3 && !document.querySelector('.person.has-color') && [...document.querySelectorAll('text.address')].every((t) => /^10[123] Main St$/.test(t.textContent))`, 'the street, with nobody saying a color or an address');
    assert.equal(await page.run(`document.querySelectorAll('.person.has-color').length`), 0, 'nobody says a color: no picture is coloured');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('text.address')].map((t) => t.textContent)`), ['101 Main St', '102 Main St', '103 Main St'], 'nobody says an address: every house is numbered, from 101, in the cast\'s order');
    const before = homes(await page.run('street.plan()'));
    // Donny's favorite color is teal; Dax and Otto both say 101 Main St (the same house, and nobody else's) and Donny says nothing of an address.
    await change(app, says('Donny', 'hasFavoriteColor', 'teal'), says('Dax', 'hasAddress', '101 Main St'), says('Otto', 'hasAddress', '101 Main St'));
    await page.until(`[...document.querySelectorAll('text.address')].some((t) => t.textContent === '101 Main St') && document.querySelector('.person.has-color')`, 'the house with an address, and the color');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('.person[data-person="Donny"] .fav')).stroke`), 'rgb(0, 128, 128)', 'the outside of Donny\'s picture is teal');
    assert.equal(await page.run(`document.querySelectorAll('.person.has-color').length`), 1, 'and nobody else\'s');
    assert.equal(await page.run(`document.querySelector('text.address').textContent`), '101 Main St');
    const p = await page.run('street.plan()');
    assert.deepEqual(homes(p), ['Clara+Donny+Martin+Tessa', 'Dax+Otto'], 'Dax and Otto live at the address, the family is as it was');
    assert.equal(p.households.find((h) => h.members.includes('Dax')).address, '101 Main St');
    assert.equal(before.length, 3, 'before, Dax and Otto had a house each');
    assert.equal(p.households.find((h) => h.members.includes('Martin')).address, '102 Main St', 'and the family\'s house is numbered after the stated one');
    assert.match(await page.run(`document.getElementById('lives').textContent`), /Otto & Dax\s*101 Main St/, 'the list of who lives where says it');
    // A color the browser does not know is said, and not drawn.
    await change(app, says('Tessa', 'hasFavoriteColor', 'not-a-color'));
    await page.until(`document.querySelector('.person[data-person="Tessa"] title')?.textContent.includes('not a color')`, 'a color it does not know is said');
    assert.equal(await page.run(`document.querySelectorAll('.person.has-color').length`), 1, 'and not drawn');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-13: "If a building is empty, the playground should have its playground equipment removed." An empty school's yard is the sand
// and the fence only; once somebody attends it, the swings, the slide and the seesaw are back.
test('an empty school\'s playground has no equipment; somebody attending it brings the equipment back', async () => {
  const app = await startApp({ engine: 'typescript', port: 43278 });
  const page = await openPage('http://127.0.0.1:43278/v2/street/');
  const kit = (id) => page.run(`document.querySelectorAll('.school[data-school="${id}"] .playground polyline, .school[data-school="${id}"] .playground polygon').length`);
  try {
    await page.until(`document.querySelector('.school[data-school="BremenHigh"] .playground') && document.querySelector('.school[data-school="BremenElementary"] .playground')`, 'both schools, each with its yard');
    assert.equal(await kit('BremenHigh'), 0, 'Bremen High is empty: no swings, slide or seesaw');
    assert.ok(await kit('BremenElementary') > 0, 'Bremen Elementary has its equipment');
    assert.equal(await page.run(`document.querySelectorAll('.school[data-school="BremenHigh"] .playground line').length > 0`), true, 'the fence is still there');
    await change(app, fact('state', 'Dax', 'attends', 'BremenHigh'));
    await page.until(`document.querySelectorAll('.school[data-school="BremenHigh"] .playground polyline').length > 0`, 'Dax attends it: the equipment is back');
  } finally { await page.close(); app.stop(); }
});

// The three layers (owner, 2026-12-17): a town may say more than the street can draw. "If there is a court, it should be something that's classified as a
// building, but it does not show up in the middle of the street view until the UI/UX can support other kinds of buildings", and "the UI does not assume
// they are a person or a school". A thing stated to be of a class the street has no drawing for (a Courthouse, a Bandstand) is in town and is LISTED as
// what it is (plan.others); it is no person, lives in no house, is no school and no empty building. Somebody stated to be of such a class who is also a
// person (a Judge, a Teacher) is a person like any other.
test('a building is what the town says is one (isA Building), named by its narrower class; a thing of a kind the street cannot draw is unknown; a school is a school', () => {
  const view = town({ people: ['Judge', 'Clerk', 'Court', 'Jail', 'Band'], bare: ['Court', 'Jail', 'Band'], schools: ['Elementary'], spouses: [['Judge', 'Clerk']], attends: [],
    said: [['Court', 'isA', 'Courthouse'], ['Court', 'isA', 'Building'], ['Jail', 'isA', 'Jail'], ['Jail', 'isA', 'Building'], ['Band', 'isA', 'Bandstand'], ['Judge', 'isA', 'Judge'], ['Judge', 'presidesAt', 'Court']] });
  view.isA.push({ class: 'Person', individual: 'Judge' });          // stated a Person too
  view.classes = [...(view.classes || []), { id: 'Courthouse', label: 'Court house' }];
  const p = plan(view);
  assert.deepEqual(p.structures.filter((x) => x.kind === 'building').map((x) => [x.id, x.types]), [['Court', ['Court house']], ['Jail', ['Jail']]], 'a courthouse and a jail are buildings, named for what they are');
  assert.deepEqual(p.unknowns.map((x) => x.id), ['Band'], 'a bandstand the town does not say is a building is unknown, whatever else is said of it');
  assert.deepEqual(p.people.map((x) => x.id).sort(), ['Clerk', 'Judge'], 'a judge is a person; a courthouse is not');
  assert.deepEqual(homes(p), ['Clerk+Judge'], 'and nobody lives in a house with the courthouse, nor it in one of its own');
  assert.deepEqual(p.structures.map((x) => [x.id, x.kind]).sort(), [['Court', 'building'], ['Elementary', 'school'], ['Jail', 'building']], 'the school is a school, and they are buildings beside it');
  // Empty is the town's to say: a building it says is an EmptyBuilding (nobody attends it) is drawn empty.
  assert.deepEqual(p.structures.filter((x) => x.kind === 'building').map((x) => [x.id, x.empty]), [['Court', false], ['Jail', false]], 'a building the town does not call empty is in use');
  const shed = plan(town({ people: ['Shed'], bare: ['Shed'], said: [['Shed', 'isA', 'Building'], ['Shed', 'isA', 'EmptyBuilding']] }));
  assert.deepEqual(shed.structures.map((x) => [x.id, x.kind, x.empty]), [['Shed', 'building', true]], 'a building the town says is an EmptyBuilding is empty');
  // Once somebody attends it, it is a place the street knows (a building, or a school when the rule concludes it): the street draws that.
  const attended = town({ people: ['Kid', 'Court'], attends: [['Kid', 'Court']], said: [['Court', 'isA', 'Courthouse']] });
  assert.deepEqual(plan(attended).structures.map((x) => [x.id, x.kind]), [['Court', 'building']]);
});

// What the street can draw (owner, 2026-12-13): "The UI just shows what it is given ... But has no understanding of what gives someone a sibling, or what makes someone
// a juggler, or a bus rider." Each drawing the street can do is a feature of the town's StreetFeatures catalog (key); which are off is the town's (a field of
// its world row each; the street's gear writes them): plan(view, { off }) takes the ids. An off feature is not drawn and has no effect on the plan, while the fact is still in the model.
const FEATURES = ['friendsPlay', 'juggler', 'siblingFights', 'favoriteColor', 'address', 'studentCap', 'goToSchool', 'bigSchool', 'schoolBus', 'emptySchool'];
function featureTown() {
  const view = town({ people: ['Martin', 'Donny', 'Tessa', 'Dax', 'Hannah'], schools: ['Elementary', 'Northside'], parents: [['Martin', 'Donny'], ['Martin', 'Tessa']],
    attends: [['Donny', 'Elementary'], ['Tessa', 'Elementary'], ['Dax', 'Elementary']], big: ['Elementary'], friends: [['Donny', 'Dax'], ['Dax', 'Donny']],
    said: [['Tessa', 'isJuggler', 'true'], ['Donny', 'isSiblingOf', 'Tessa'], ['Donny', 'hasFavoriteColor', 'teal'], ['Hannah', 'hasAddress', '1 A St']] });
  view.isA.push({ class: 'EmptyBuilding', individual: 'Northside' });
  return view;
}
test('a street feature that is switched off is not drawn and has no effect on the plan; with nothing off, everything is drawn', () => {
  const on = plan(featureTown());
  assert.deepEqual(on.friends.Donny, ['Dax'], 'friends');
  assert.deepEqual(on.people.filter((x) => x.juggler).map((x) => x.id), ['Tessa'], 'the juggler');
  assert.deepEqual(on.siblings.Donny, ['Tessa'], 'siblings');
  assert.equal(on.people.find((x) => x.id === 'Donny').color, 'teal', 'a colour');
  assert.equal(on.people.find((x) => x.id === 'Hannah').address, '1 A St', 'an address');
  assert.equal(on.households.find((h) => h.members.includes('Hannah')).address, '1 A St');
  assert.ok(on.people.find((x) => x.id === 'Donny').student, 'a student');
  const el = on.schools.find((s) => s.id === 'Elementary'), np = on.schools.find((s) => s.id === 'Northside');
  assert.deepEqual([el.big, el.bus, np.empty], [true, true, true], 'a big school with a bus, and an empty one');
  assert.ok(on.people.find((x) => x.id === 'Donny').bigSchool, 'the bus badge');
  // Nothing off, or an id the street does not have, changes nothing.
  assert.deepEqual(plan(featureTown(), { off: new Set() }), on, 'nothing off: everything is drawn');
  assert.deepEqual(plan(featureTown(), { off: new Set(['noSuchFeature']) }), on, 'a drawing the street does not have changes nothing');

  const off = (...ids) => plan(featureTown(), { off: new Set(ids) });
  assert.deepEqual(off('friendsPlay').friends, { Martin: [], Donny: [], Tessa: [], Dax: [], Hannah: [] });
  assert.deepEqual(off('juggler').people.filter((x) => x.juggler), [], 'a juggler is a person like any other');
  assert.deepEqual(off('siblingFights').siblings, { Martin: [], Donny: [], Tessa: [], Dax: [], Hannah: [] });
  assert.ok(off('favoriteColor').people.every((x) => x.color === null));
  const noAddress = off('address');
  assert.ok(noAddress.people.every((x) => x.address === null) && noAddress.households.every((h) => h.address === null), 'no plate');
  assert.ok(!noAddress.why.Hannah.join(' ').includes('1 A St'), 'and nothing says it');
  assert.ok(off('studentCap').people.every((x) => !x.student));
  const small = off('bigSchool');
  assert.deepEqual([small.schools[0].big, small.schools[0].bus, small.people.find((x) => x.id === 'Donny').bigSchool], [false, false, false], 'no BIG sign means no bus: the bus is the big school\'s');
  const walk = off('schoolBus');
  assert.deepEqual([walk.schools[0].big, walk.schools[0].bus, walk.people.find((x) => x.id === 'Donny').bigSchool], [true, false, false], 'a big school, with no bus and no badge');
  assert.deepEqual([off('emptySchool').schools.find((s) => s.id === 'Northside').empty], [false], 'no EMPTY sign');
  // Going to school off (owner, 2026-12-16: "Going to school should be an option on the UI settings. I should be able to disable it."): nobody goes to school, so
  // nobody walks or rides there and no bus runs; the schools stay, as big or as empty as the town says, and the students are still students.
  const home = off('goToSchool');
  assert.deepEqual(home.attends, {}, 'nobody goes to school');
  assert.ok(home.schools.every((s) => s.students.length === 0 && s.bus === false), 'no school has anybody coming, and no bus runs');
  assert.deepEqual([home.schools.find((s) => s.id === 'Elementary').big, home.schools.find((s) => s.id === 'Northside').empty], [true, true], 'the schools are as the town says');
  assert.ok(home.people.every((x) => !x.bigSchool), 'nobody wears the bus badge');
  assert.ok(home.people.find((x) => x.id === 'Donny').student, 'a student is still a student');
  // Each switch is its own: with one off, every other thing the plan says is as it was.
  for (const id of FEATURES) {
    const rest = JSON.parse(JSON.stringify(off(id))), was = JSON.parse(JSON.stringify(on));
    assert.deepEqual(rest.households.map((h) => h.members), was.households.map((h) => h.members), `${id}: the houses are the same`);
  }
});

// Owner, 2026-12-13: "We should be able to drag the profile pictures around. It can forget when they go away - but we need to be able to move them out of the way if they are blocking
// something." A drop on bare ground (where it changes nothing in the town) sets somebody aside there; the street forgets it when they go on to something else.
test('somebody dragged onto bare ground stays where they were put, and the street forgets it when they go', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43279 });
  const page = await openPage('http://127.0.0.1:43279/v2/street/');
  const centre = (selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
  try {
    await page.size(1500, 1900);
    await app.api('POST', '/api/scenarios/all/run', {});
    await page.until(`window.street && street.plan()?.schools.length === 1`, 'the street');
    await page.run(`street.setTime(0.05)`);
    await page.until(`document.querySelector('.person[data-person="Dax"]')?.dataset.mode === 'home'`, 'Dax at home');
    await new Promise((r) => setTimeout(r, 900));
    const [kx, ky] = await centre('.person[data-person="Dax"] .ring');
    const spot = await page.run(`(() => { const r = document.getElementById('street').getBoundingClientRect(); return [r.x + r.width * 0.55, r.y + r.height * 0.5]; })()`);
    const stated = async () => JSON.stringify((await townNow(app)).links.filter((l) => l.stated && ['attends', 'isSpouseOf'].includes(l.property)).map((l) => [l.subject, l.property, l.object]));
    const was = await stated();
    await page.drag(kx, ky, spot[0], spot[1]);
    await page.until(`street.asides().some((a) => a.id === 'Dax')`, 'Dax is set aside');
    const [px, py] = await centre('.person[data-person="Dax"]');
    assert.ok(Math.abs(px - spot[0]) < 40 && Math.abs(py - spot[1]) < 60, `Dax stays where he was put (${px},${py} vs ${spot})`);
    await new Promise((r) => setTimeout(r, 600));
    const [qx, qy] = await centre('.person[data-person="Dax"]');
    assert.ok(Math.abs(qx - px) < 3 && Math.abs(qy - py) < 3, 'and does not drift back');
    assert.equal(await stated(), was, 'the town is as it was: nothing was changed by moving him');
    // the street forgets it when he goes on to something else
    await page.run(`street.setTime(0.6)`);
    await page.until(`street.asides().length === 0 || document.querySelector('.person[data-person="Dax"]')?.dataset.mode !== 'home'`, 'he has gone on to something else');
    await page.run(`street.resume(); street.jump(0.62)`);
    await page.until(`street.asides().every((a) => a.id !== 'Dax')`, 'and the street forgot');
  } finally { await page.close(); app.stop(); }
});

// The children of a big school go to the park on its bus (owner, 2026-12-18: "The kids all go to the park after school, but they currently ALL WALK, even those that go to a big school").
test('a child of a big school who goes to the park rides the school bus there, steps off at the park, plays and walks home', async () => {
  const app = await startOneSchool({ engine: 'typescript', port: 43266 });
  const page = await openPage('http://127.0.0.1:43266/v2/street/');
  const at = (id, t) => page.run(`street.where(${JSON.stringify(id)}, ${t})`);
  try {
    await app.api('POST', '/api/scenarios/all/run', {});
    // Three students make the school big (the seed's setting here is 3): Donny, Dax and Tessa. Donny and Dax are friends, so they go to the park; Tessa has no friend.
    await change(app, fact('state', 'Dax', 'attends', SPE), fact('state', 'Tessa', 'attends', SPE));
    await page.until(`window.street && street.plan()?.schools.find((s) => s.big) && street.layout().players.size >= 2 && street.layout().buses.size === 1`, 'a big school with its bus, and two who go to the park');
    const park = await page.run(`street.layout().park`);
    const [pa, pb] = await page.run(`street.layout().buses.get(${JSON.stringify(SPE)}).afternoon.dwells.get('park')`);
    const [, sb] = await page.run(`street.layout().buses.get(${JSON.stringify(SPE)}).afternoon.dwells.get('school')`);
    assert.ok(pa > sb, 'the bus reaches the park after it leaves the school');
    for (const who of ['Donny', 'Dax']) {
      assert.equal((await at(who, 0.5)).mode, 'school');
      const riding = await at(who, (sb + pa) / 2);
      assert.equal(riding.mode, 'ride', `${who} rides the bus to the park, not walks`);
      assert.equal(riding.bus, SPE);
      assert.equal((await at(who, pa + 0.0005)).mode, 'walk', `${who} steps off at the park`);
      const g = await page.run(`(() => { const g = street.layout().players.get(${JSON.stringify(who)}); return { t2: g.t2 }; })()`);
      const p = await at(who, (pb + (0.735 - g.t2)) / 2);
      assert.equal(p.mode, 'park', `${who} plays at the park`);
      assert.ok(p.x >= park.x0 - 5 && p.x <= park.x0 + park.w + 5, `${who} is at the park (${p.x})`);
      assert.equal((await at(who, 0.735 - g.t2 / 2)).mode, 'walk', `${who} walks home from it`);
      assert.equal((await at(who, 0.78)).mode, 'home');
    }
    // Tessa has no friend: the bus takes her home, as before, and she never stands in the park.
    assert.notEqual((await at('Tessa', (pb + 0.65) / 2)).mode, 'park');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "Teachers always walk to school." A teacher is at the school of the students they teach, on foot, whether or not that school's bus runs.
test('a teacher goes to the school of their students: on the school, not among its riders', () => {
  const p = plan(town({ people: ['Ms', 'Kid', 'Pal', 'Dad'], schools: ['Big'], attends: [['Kid', 'Big'], ['Pal', 'Big']], big: ['Big'], parents: [['Dad', 'Kid']], said: [['Ms', 'teaches', 'Kid'], ['Ms', 'teaches', 'Pal']] }));
  const big = p.schools.find((s) => s.id === 'Big');
  assert.deepEqual([big.students, big.teachers, big.bus], [['Kid', 'Pal'], ['Ms'], true], 'the school has its two students, its teacher, and a bus');
  assert.equal(plan(town({ people: ['Ms'], schools: ['Big'], said: [] })).schools[0].teachers.length, 0, 'nobody teaches without a student to teach');
});
