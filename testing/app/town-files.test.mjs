// A town is one file (towns/README.md), and the platform ships a few of them (the rulebook's TownTemplates rows).
//
// Owner, 2026-12-17: the towns are data, never part of the platform; "the rulebook stores all facts even if it does not
// model them beyond that". Held here, with no app running (lib/townfile.mjs on the committed rulebook file):
//   - every built-in town is there, reads, and lays over this build as a town like any other;
//   - a town goes out as a file and comes back the same town, row for row;
//   - what a town says that the platform does not model (a class, a kind of link) is CARRIED: a row marked so, its
//     facts stated like any others, and a carried kind of fact arrives out of the town's ontology (kept, not in effect);
//   - the town the rulebook files hold as version 1 is the default built-in town;
//   - a town that begins by chance is a whole town every time;
//   - a file that says something that cannot be laid is refused, by name;
//   - no built-in town links to a picture somewhere else.
//
// Run: node --test testing/app/town-files.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PROJECT, committedHub } from '../her-app/lib.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';
import { builtInTowns, townRows, townFile, readTownFile, drawTown, FORMAT } from '../../app/lib/townfile.mjs';
import { portraitImage, portraitSpec } from '../../app/lib/portraits.mjs';

const HUB = committedHub();
const TOWNS = builtInTowns(new Workspace(HUB), path.join(PROJECT, 'towns'));
const holding = (rows) => { const ws = new Workspace(HUB); ws.replaceAll(rows); return ws; };
const stated = (rows) => rows.Statements.filter((r) => r.IsStated).sort((a, b) => a.ActivationSeq - b.ActivationSeq).map((r) => r.StatementId);
// A random source that gives the same draws for the same number, so a town drawn by chance can be drawn twice.
const seeded = (seed) => { let x = seed >>> 0 || 1; return () => { x ^= x << 13; x >>>= 0; x ^= x >> 17; x ^= x << 5; x >>>= 0; return x / 2 ** 32; }; };

test('the platform ships its built-in towns: each TownTemplates row has its file, exactly one is the default, and none links to a picture somewhere else', () => {
  assert.deepEqual(TOWNS.map((t) => t.id), ['bremen-musician-town', 'st-petersburg', 'plainville', 'ascii-town', 'emoji-town']);
  assert.deepEqual(TOWNS.filter((t) => t.isDefault).map((t) => t.id), ['bremen-musician-town'], 'one default town');
  const onDisk = fs.readdirSync(path.join(PROJECT, 'towns')).filter((f) => f.endsWith('.town.json')).map((f) => f.replace('.town.json', '')).sort();
  assert.deepEqual(onDisk, TOWNS.map((t) => t.id).sort(), 'every town file of towns/ is a row of TownTemplates, and the other way round');
  for (const t of TOWNS) {
    const file = t.read();
    assert.equal(file.id, t.id, `${t.id}: the file says the id its row has`);
    assert.equal(file.format, FORMAT);
    const pictures = [...(file.individuals || []), ...(file.portraits || [])].map((i) => i.portrait).filter(Boolean);
    assert.deepEqual(pictures.filter((p) => 'url' in p), [], `${t.id}: a built-in town draws its own pictures`);
    assert.equal(Boolean(file.random), t.isRandom, `${t.id}: the row says whether the town begins by chance`);
  }
});

test('every built-in town lays over this build: small enough to reason about, every fact stated, something carried', () => {
  for (const t of TOWNS) {
    const file = drawTown(t.read(), seeded(7));
    const rows = townRows(file, HUB, { random: seeded(7) });
    const individuals = rows.Things.filter((x) => x.Kind === 'individual');
    assert.equal(individuals.length, file.individuals.length, t.id);
    assert.ok(individuals.length <= 10, `${t.id}: ${individuals.length} individuals; a built-in town is at most 10, people and places together (the rules' work grows about as the fifth power of that)`);
    const carriedKinds = new Set(rows.Properties.filter((p) => p.IsCarried === true).map((p) => p.PropertyId));
    assert.deepEqual(rows.Statements.filter((r) => carriedKinds.has(r.Property) && !r.IsStated), [], `${t.id}: a carried kind of link has no candidate rows, only what is stated of it`);
    assert.equal(stated(rows).length, new Set(file.facts.map(([s, p, o]) => `${s}|${p}|${o}`)).size, `${t.id}: every fact the file says is stated`);
    assert.equal(rows.Graphs[0].Label, file.name);
    assert.equal(rows.Graphs[0].TownId, t.id);
    if (!t.isRandom) assert.ok(rows.Properties.some((p) => p.IsCarried === true) && rows.Things.some((x) => x.IsCarried === true), `${t.id}: a town written by hand brings a class and a kind of link the platform does not model`);
  }
});

test('what the platform does not model is carried: a row marked so, its facts stated, and a carried kind of fact arrives out of the town\'s ontology', () => {
  const bremen = TOWNS.find((t) => t.id === 'bremen-musician-town').read();
  const rows = townRows(bremen, HUB);
  const carried = rows.Properties.filter((p) => p.IsCarried === true);
  assert.deepEqual(carried.map((p) => p.PropertyId), ['teaches', 'isClassmateOf', 'playsAt']);
  assert.ok(carried.every((p) => p.IsOutOfOntology === true), 'each arrives switched off: kept, not in effect, one tick away');
  assert.deepEqual(carried.map((p) => [p.PropertyKind, p.IsSymmetric]), [['object', false], ['object', true], ['object', false]]);
  assert.deepEqual(rows.Things.filter((x) => x.IsCarried === true).map((x) => [x.ThingId, x.Kind]), [['Teacher', 'class'], ['Bandstand', 'class']]);
  for (const id of ['MsCarter|teaches|Donny', 'Donny|isClassmateOf|Dax', 'Donny|playsAt|TownBandstand', 'MsCarter|isA|Teacher', 'TownBandstand|isA|Bandstand']) {
    assert.equal(rows.Statements.find((r) => r.StatementId === id)?.IsStated, true, `${id} is stated, like any fact`);
  }
  // The platform's own kinds are not marked, and are in unless the file says no.
  const own = rows.Properties.filter((p) => p.IsCarried !== true);
  assert.ok(own.every((p) => p.IsOutOfOntology === false), 'every kind the platform has is in');
  // A carried kind the file says it uses arrives in.
  const using = townRows({ ...bremen, uses: { ...bremen.uses, teaches: true } }, HUB);
  assert.equal(using.Properties.find((p) => p.PropertyId === 'teaches').IsOutOfOntology, false);
});

test('a town goes out as a file and comes back the same town, row for row, with what it carried', () => {
  for (const t of TOWNS.filter((x) => !x.isRandom)) {
    const file = t.read();
    const rows = townRows(file, HUB);
    const out = townFile(holding(rows));
    assert.deepEqual(out.facts, [...new Map(file.facts.map((f) => [f.join('|'), f])).values()], `${t.id}: the facts, in the order they were said`);
    assert.deepEqual(out.classes ?? [], (file.classes ?? []).map((c) => ({ id: c.id, label: c.label ?? c.id, ...(c.subClassOf ? { subClassOf: c.subClassOf } : {}) })), `${t.id}: its carried classes`);
    assert.deepEqual((out.properties ?? []).map((p) => p.id), (file.properties ?? []).map((p) => p.id), `${t.id}: its carried kinds of fact`);
    assert.deepEqual(out.individuals.map((i) => [i.id, i.label, i.portrait]), file.individuals.map((i) => [i.id, i.label, i.portrait]), `${t.id}: who is in it, with the portraits as the file described them`);
    assert.deepEqual([out.id, out.name, out.description, out.source], [file.id, file.name, file.description, file.source]);
    assert.deepEqual(townRows(out, HUB), rows, `${t.id}: the file it went out as lays the same rows`);
  }
});

test('the town the rulebook files hold as version 1 is the default built-in town', () => {
  const file = TOWNS.find((t) => t.isDefault).read();
  const first = new Workspace(HUB);
  const out = townFile(first);
  assert.deepEqual([out.id, out.name], [file.id, file.name]);
  assert.deepEqual(out.facts, file.facts, 'version 1 states what the default town file states (make it so with: node tools/lay-town.mjs, then build)');
  assert.deepEqual(out.individuals.map((i) => i.id), file.individuals.map((i) => i.id));
});

test('a town that begins by chance is a whole town every time, and not the same town twice', () => {
  const plain = TOWNS.find((t) => t.isRandom).read();
  const seen = new Set();
  for (let seed = 1; seed <= 40; seed++) {
    const drawn = drawTown(plain, seeded(seed));
    const rows = townRows(drawn, HUB);          // lays, or throws by name
    const people = drawn.individuals.filter((i) => i.portrait?.face);
    assert.ok(people.length >= 6 && people.length <= 12, `seed ${seed}: ${people.length} people`);
    assert.ok(drawn.facts.some(([, p]) => p === 'isSpouseOf') && drawn.facts.some(([, p]) => p === 'attends') && drawn.facts.filter(([, p]) => p === 'isParentOf').length >= 3, `seed ${seed}: a couple, parents and a school`);
    assert.equal(stated(rows).length, drawn.facts.length);
    seen.add(JSON.stringify(drawn.facts));
  }
  assert.ok(seen.size > 20, `40 draws gave ${seen.size} different towns`);
  assert.deepEqual(drawTown(plain, seeded(3)), drawTown(plain, seeded(3)), 'the same draws give the same town');
});

test('a file that says what cannot be laid is refused, by name', () => {
  const good = TOWNS.find((t) => t.id === 'emoji-town').read();
  const refused = (change, words) => assert.throws(() => townRows(change(structuredClone(good)), HUB), (e) => words.test(e.message), String(words));
  refused((f) => { f.format = 'something-else/9'; return f; }, /says its format is "something-else\/9"/);
  refused((f) => { f.facts.push([f.individuals[0].id, 'ownsAPony', f.individuals[1].id]); return f; }, /ownsAPony is no kind of fact of the platform's or of the town's/);
  refused((f) => { f.facts.push(['Nobody', 'isFriendOf', f.individuals[0].id]); return f; }, /Nobody is no individual of the town/);
  refused((f) => { f.facts.push([f.individuals[0].id, 'hasGradeLevel', 'third']); return f; }, /hasGradeLevel takes a whole number/);
  refused((f) => { f.facts.push([f.individuals[0].id, 'isA', 'Wizard']); return f; }, /Wizard is no class of the platform's or of the town's/);
  refused((f) => { f.properties.push({ id: 'isFriendOf', label: 'is friend of', kind: 'link' }); return f; }, /brings the property isFriendOf, which the platform has/);
  refused((f) => { f.rules.gravity = true; return f; }, /switches the rule gravity, which the platform does not have/);
  refused((f) => { f.settings.Rounds = 9; return f; }, /sets Rounds, which is no setting of a town/);
  refused((f) => { f.individuals[0].id = 'has space'; return f; }, /an id is letters and digits/);
  refused((f) => { f.individuals[1].id = f.individuals[0].id; return f; }, /twice/);
  refused((f) => { f.weather = 'sunny'; return f; }, /has "weather", which a town file does not have/);
  assert.throws(() => readTownFile('{ not json'), /is not JSON/);
});

test('a portrait is a description, drawn as a picture that still holds the description', () => {
  for (const spec of [{ emoji: '🐱' }, { ascii: ['(\\_/)', '(o.o)'] }, { face: { age: 'child', ears: 'donkey', hair: 'spiky' } }, { face: {} }, { building: 'school' }, { svg: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="20"/></svg>' }]) {
    const image = portraitImage(spec, 'Somebody');
    assert.match(image, /^data:image\/svg\+xml/);
    assert.deepEqual(portraitSpec(image), spec, JSON.stringify(spec));
  }
  assert.equal(portraitImage({ face: {} }, 'Ada'), portraitImage({ face: {} }, 'Ada'), 'a face nothing is said about is the same face every time');
  assert.notEqual(portraitImage({ face: {} }, 'Ada'), portraitImage({ face: {} }, 'Bob'), 'and not its neighbour\'s');
  assert.equal(portraitImage({ url: 'https://example.org/a.png' }), 'https://example.org/a.png');
  assert.deepEqual(portraitSpec('https://example.org/a.png'), { url: 'https://example.org/a.png' });
  assert.throws(() => portraitImage({ ascii: ['this line is far too long'] }), /at most 9 typewriter characters/);
  assert.throws(() => portraitImage({ svg: '<svg><script>alert(1)</script></svg>' }), /no script/);
  assert.throws(() => portraitImage({ emoji: '🙂', face: {} }), /one of emoji, ascii, face, building, svg, url/);
});

// ASCII Town is named for keyboard symbols and drawn in colour (owner, 2026-12-18: "make ascii town all ascii characters ... use the characters (like caret) that will
// make good names - but all keyboard symbols": not the symbol, "the NAME of the symbol ... Like Caret - not like ^"; and "the avatars can also use many colors ...
// make them colorfully identifiable"): every person and place is named for a symbol on a keyboard, in plain ASCII, and every portrait has an ink of its own.
const SYMBOLS = ['Ampersand', 'Asterisk', 'Backtick', 'Bang', 'Bracket', 'Caret', 'Colon', 'Comma', 'Dash', 'Dollar', 'Dot', 'Equals', 'Hash', 'Hyphen', 'Percent', 'Pipe', 'Plus', 'Quote', 'Semicolon', 'Slash', 'Tilde', 'Underscore'];
test('ASCII Town is named for keyboard symbols and draws each in a colour of their own', () => {
  const file = JSON.parse(fs.readFileSync(path.join(PROJECT, 'towns', 'ascii-town.town.json'), 'utf8'));
  const everybody = [...file.individuals, ...file.portraits];
  for (const who of everybody) {
    const first = String(who.name).split(' ')[0];
    assert.ok(SYMBOLS.includes(first), `${who.id} is named for a keyboard symbol (${who.name})`);
    assert.match(JSON.stringify(who), /^[\x20-\x7e]+$/, `${who.id} is plain ASCII`);
    assert.ok(/^#[0-9a-f]{6}$/i.test(who.portrait.color), `${who.id} has an ink of its own`);
    assert.ok(decodeURIComponent(portraitImage(who.portrait)).includes(`fill="${who.portrait.color}"`), `${who.id} is drawn in it`);
  }
  assert.equal(new Set(everybody.map((w) => w.portrait.color.toLowerCase())).size, everybody.length, 'no two share an ink');
  assert.equal(new Set(everybody.map((w) => w.name)).size, everybody.length, 'and no two share a name');
  assert.throws(() => portraitImage({ ascii: ['o.o'], color: 'red;fill:blue' }), /is a colour/);
  assert.ok(decodeURIComponent(portraitImage({ ascii: ['o.o'] })).includes('fill="#8ff0a4"'), 'the default ink is still the terminal green');
});
