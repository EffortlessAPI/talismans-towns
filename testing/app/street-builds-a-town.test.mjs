// A town is built on the street itself, without leaving it (owner, 2026-12-18, walking through ASCII Town: "let's assume that there is a settings and a plus
// button here where we can fully do everything we want to with the town right from here without leaving ... the settings lets us pick which behaviors we want
// and change the max school size and plus brings up all the people that we could still add or I can click everybody leaves town ... maybe three pop-ups: one
// for what is stated, one for what is inferred and one for what is defined, so that all of those can be accessed right up here at the top"). Until this date the
// plus, the kinds of fact the town keeps and the lists of what is stated and what follows were only on the graph beside the street.
//
// What each of them offers is read from the town's own answer (GET /api/town) by app/public/v2/town-tools.js, and each change is said to the town as what it is
// (POST /api/town/edit): the first part holds that reading in Node, the rest drives the street in a real browser with the mouse.
//
//   node --test testing/app/street-builds-a-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, PROJECT } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { townSays } from './town.mjs';

const PORT = 43647;
// town-tools.js is a page's script that also answers Node (module.exports): read as the page reads it, since the app's folder is a package of ES modules.
const Tools = (() => { const module = { exports: {} }; new Function('module', fs.readFileSync(path.join(PROJECT, 'app/public/v2/town-tools.js'), 'utf8'))(module); return module.exports; })();
const townNow = (app) => app.api('GET', '/api/town');
const edit = (app, ops) => app.api('POST', '/api/town/edit', { ops });
const sentence = (f) => `${f.subjectLabel} ${f.words} ${f.objectLabel}`;
const centre = (page, selector) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);

test('what the town offers to change it with is read from its own answer: who could join, what is stated and what follows, and what each pick needs', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  try {
    const view = await townNow(app);
    // who could join: the portraits nobody wears
    const worn = new Set(view.individuals.map((i) => i.portrait));
    assert.deepEqual(Tools.waiting(view).map((w) => w.id), view.portraits.filter((p) => !worn.has(p.PortraitId)).map((p) => p.PortraitId));
    assert.ok(Tools.waiting(view).length > 0 && Tools.waiting(view).every((w) => w.image && w.label), 'each with a picture and a name');
    assert.deepEqual(Tools.joinOp('BremenHigh'), { op: 'join', label: 'Bremen High', portrait: 'BremenHigh' }, 'named as the cast\'s own are');
    assert.deepEqual(Tools.leaveOps(view).map((o) => o.id).sort(), view.individuals.map((i) => i.id).sort());
    // the three lists are the town's own counts, and no fact is in two of them
    const f = Tools.facts(view);
    assert.equal(f.stated.length, view.totals.CountOfStatedFacts, 'what is stated is what the town counts as stated');
    assert.equal(f.follows.length + f.defined.length, view.totals.CountOfConclusions, 'what follows and what is defined are what the town counts as concluded');
    const keys = [...f.stated, ...f.follows, ...f.defined].map((x) => x.key);
    assert.equal(new Set(keys).size, keys.length, 'a fact is in one list');
    assert.ok(f.stated.some((x) => sentence(x) === 'Otto is parent of Martin'), sentence(f.stated[0]));
    const child = f.follows.find((x) => sentence(x) === 'Martin is child of Otto');
    assert.deepEqual(child.rules.map((r) => r.label), ['Inverse'], 'a fact that follows names the rules that conclude its kind');
    assert.ok(child.rules[0].explanation.length > 20 && child.rules[0].glyph);
    assert.ok(f.defined.length > 0 && f.defined.every((x) => x.definition?.Meaning), 'a defined fact carries what its class is');
    assert.ok(f.defined.some((x) => sentence(x) === 'Bremen High is a Empty building'), f.defined.map(sentence).join('; '));
    // a rule that is off concludes nothing, and is named by nothing
    const off = Tools.facts((await edit(app, [{ op: 'rule', rule: 'inverse', on: false }])).view);
    assert.ok(!off.follows.some((x) => x.property === 'isChildOf'), 'no child link follows with Inverse off');
    assert.ok(off.follows.every((x) => x.rules.every((r) => r.id !== 'inverse')));
    await edit(app, [{ op: 'rule', rule: 'inverse', on: true }]);

    // what a pick needs is read from rows: a child link is the Inverse rule's other end, a parent link needs nothing; a friend link is symmetric;
    // a class the town works out needs what it reads
    const P = Tools.picks(view), needs = (id) => P.byId.get(id).needs.slice().sort();
    assert.deepEqual(needs('isParentOf'), []);
    assert.deepEqual(needs('isChildOf'), ['rule:inverse']);
    assert.deepEqual(needs('isFriendOf'), ['rule:symmetric']);
    assert.deepEqual(needs('attends'), ['rule:domain']);
    assert.deepEqual(needs('class:BigSchoolStudent'), ['attends', 'class:BigSchool', 'rule:domain']);
    assert.ok(P.byId.get('rule:inverse').heldBy.includes('is child of'), 'a rule something ticked needs says by what it is held');
    assert.deepEqual(P.groups.map((g) => g.id).filter((id) => id && id !== P.CARRIED), view.picks.groups.map((g) => g.PickGroupId), 'grouped as the town\'s rows group them');
    assert.equal(P.all.length, view.properties.length + view.rules.length + view.definitions.length, 'every kind of fact, every rule and every defined class is a pick');

    // switched off, a rule follows the last thing that needed it; switched on, a pick brings what it needs
    const friendsOff = Tools.pickOps(view, ['isFriendOf'], false);
    assert.deepEqual(friendsOff.ops, [{ op: 'property', property: 'isFriendOf', on: false }], 'Symmetric stays: a spouse link still needs it');
    const allOff = Tools.pickOps(view, P.all.filter((p) => p.kind !== 'rule').map((p) => p.id), false);
    const bare = (await edit(app, allOff.ops)).view;
    assert.ok(bare.properties.every((p) => p.IsOutOfOntology === true), 'every kind of fact is out of the ontology');
    assert.deepEqual(bare.rules.filter((r) => r.IsEnabled && r.IsRequired).map((r) => r.RuleId), [], 'and the rules they needed went with them');
    const on = Tools.pickOps(bare, ['isChildOf'], true);
    assert.deepEqual(on.ops, [{ op: 'property', property: 'isChildOf', on: true }, { op: 'rule', rule: 'inverse', on: true }]);
    assert.deepEqual(on.also, ['Inverse']);
    const big = Tools.pickOps(bare, ['class:BigSchool'], true).ops;
    assert.ok(big.some((o) => o.op === 'property' && o.property === 'attends') && big.some((o) => o.op === 'rule' && o.rule === 'domain') && big.some((o) => o.op === 'set' && o.values.BigSchoolIsOn === true), JSON.stringify(big));
    // the links a reader may state between two people are the kinds of link the town keeps
    assert.deepEqual(Tools.linkable(bare), []);
    assert.deepEqual(Tools.linkable((await edit(app, on.ops)).view).map((k) => k.id), ['isChildOf']);
  } finally { app.stop(); }
});

test('a town is built on the street from nothing: everyone leaves, the town keeps only parents, two join from the plus, one is dropped on the other, and the lists say what is stated and what follows', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/street/`);
  const text = (selector) => page.run(`document.querySelector(${JSON.stringify(selector)})?.textContent.replace(/\\s+/g, ' ').trim() ?? null`);
  const counts = () => page.run(`[...document.querySelectorAll('#town-facts [data-facts]')].map((b) => b.textContent.replace(/\\s+/g, ' ').trim())`);
  try {
    await page.size(1400, 1000);
    await page.until(`window.street && window.street.plan() && !document.getElementById('street-join').hidden && !document.getElementById('town-facts').hidden`, 'the street, with its plus and its counts');
    const first = await townNow(app);
    // the plus sits with the gear and the clock; the counts sit beside the town's name, and are the town's own
    const box = (id) => page.run(`(() => { const r = document.getElementById('${id}').getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })()`);
    const [plus, gear] = [await box('street-join'), await box('street-gear')];
    assert.ok(plus[1] <= gear[0] && Math.abs(plus[2] - gear[2]) < 12, `the plus is left of the gear, in the same corner (${plus} vs ${gear})`);
    const F = Tools.facts(first);
    assert.deepEqual(await counts(), [`${F.stated.length} stated`, `${F.follows.length} concluded`, `${F.defined.length} defined`]);
    const [name, facts] = [await box('town-name'), await box('town-facts')];
    assert.ok(facts[0] >= name[1] && facts[2] < name[3], `the counts are beside the town's name (${name} vs ${facts})`);

    // the plus lists whoever could still join, and at its foot everyone leaves town, asked twice
    assert.equal(await page.run(`document.getElementById('street-join-pop').hidden`), true, 'closed until asked for');
    await page.click(...await centre(page, '#street-join'));
    await page.until(`!document.getElementById('street-join-pop').hidden`, 'the list of who could join');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#street-join-pop [data-join]')].map((b) => b.dataset.join)`), Tools.waiting(first).map((w) => w.id));
    await page.click(...await centre(page, '#street-join-pop [data-leave-all]'));
    await page.until(`document.querySelector('#street-join-pop [data-leave-yes]')`, 'are you sure');
    assert.equal((await townNow(app)).individuals.length, first.individuals.length, 'nobody has left yet');
    await page.click(...await centre(page, '#street-join-pop [data-leave-yes]'));
    await page.until(`window.street.plan().people.length === 0 && window.street.plan().households.length === 0`, 'an empty street');
    assert.deepEqual((await townNow(app)).individuals, [], 'the town says so');
    assert.deepEqual(await counts(), ['0 stated', '0 concluded', '0 defined']);
    assert.ok((await app.api('GET', '/api/town-admin/changes')).unsavedTotal > 0, 'it is an unsaved change, like any other');

    // the gear: under what the street draws, what the town keeps. None, then only parents; a child link brings the Inverse rule with it
    await page.click(...await centre(page, '#street-gear'));
    await page.run(`document.querySelector('#street-settings [data-ss-tab="ontology"]').click()`);
    await page.until(`document.querySelector('#street-settings [data-picks-mode]')`, 'the relationships');
    await page.run(`document.querySelector('#street-settings [data-picks-mode="advanced"]').click()`);          // the rules are listed in the advanced view (the simple one shows the links alone)
    await page.until(`document.querySelectorAll('#street-settings input[data-pick]').length > 10`, 'the town\'s picks in the gear');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#street-settings .pk-name')].map((b) => b.textContent)`), first.picks.groups.map((g) => g.Label));
    await page.run(`document.querySelector('#street-settings [data-picks-none]').click()`);
    await page.until(`[...document.querySelectorAll('#street-settings input[data-pick]')].every((i) => !i.checked || i.closest('.pk-rule'))`, 'no kind of fact is kept');
    assert.ok((await townNow(app)).properties.every((p) => p.IsOutOfOntology === true));
    await page.run(`document.querySelector('#street-settings input[data-pick="isParentOf"]').click()`);
    await page.until(`document.querySelector('#street-settings input[data-pick="isParentOf"]').checked`, 'parents are kept');
    assert.equal((await townNow(app)).rules.find((r) => r.RuleId === 'inverse').IsEnabled, false, 'a parent link needs no rule');
    await page.run(`document.querySelector('#street-settings input[data-pick="isChildOf"]').click()`);
    await page.until(`document.querySelector('#street-settings input[data-pick="rule:inverse"]').checked && document.querySelector('#street-settings input[data-pick="rule:inverse"]').disabled`, 'Inverse came with the child link, and is held by it');
    assert.match(await page.run(`document.querySelector('#street-settings input[data-pick="rule:inverse"]').closest('label').title`), /is child of/);
    assert.equal((await townNow(app)).rules.find((r) => r.RuleId === 'inverse').IsEnabled, true);
    await page.run(`window.townStreet.openSettings(false)`);

    // two join from the plus: nothing is known about either, so they wait in the list of unknowns
    for (const who of ['Otto', 'Martin']) {
      await page.click(...await centre(page, '#street-join'));
      await page.until(`document.querySelector('#street-join-pop [data-join="${who}"]')`, `${who} could join`);
      await page.click(...await centre(page, `#street-join-pop [data-join="${who}"]`));
      await page.until(`document.querySelector('#unknowns [data-unknown="${who}"]') && document.getElementById('street-join-pop').hidden`, `${who} in the list of unknowns, and the list of who could join gone`);
    }
    assert.deepEqual((await townNow(app)).individuals.map((i) => [i.id, i.portrait]), [['Otto', 'Otto'], ['Martin', 'Martin']]);
    assert.deepEqual(await counts(), ['0 stated', '0 concluded', '0 defined']);

    // one dropped on the other: the street asks what the first is to the second, offering the kinds of link the town keeps, and the one picked is stated
    const [ox, oy] = await centre(page, '#unknowns [data-unknown="Otto"]'), [mx, my] = await centre(page, '#unknowns [data-unknown="Martin"]');
    await page.drag(ox, oy, mx, my);
    await page.until(`!document.getElementById('link-menu').hidden`, 'what is Otto to Martin?');
    assert.equal(await text('#link-menu b'), 'What is Otto to Martin?');
    assert.deepEqual(await page.run(`[...document.querySelectorAll('#link-menu [data-link]')].map((b) => b.dataset.link)`), ['isParentOf', 'isChildOf'], 'only the kinds of link the town keeps');
    await page.click(...await centre(page, '#link-menu [data-link="isParentOf"]'));
    await page.until(`document.getElementById('link-menu').hidden`, 'the link is stated');
    // (owner, 2026-12-19: "Unknown until concluded": nothing says either is a Person yet, so there is no house: the street guesses nothing)
    assert.equal(await page.run(`window.street.plan().households.length`), 0, 'nothing concludes that either is a Person: no house yet');
    await edit(app, [{ op: 'property', property: 'isA', on: true }, { op: 'state', subject: 'Otto', property: 'isA', object: 'Person' }, { op: 'state', subject: 'Martin', property: 'isA', object: 'Person' }]);
    await townSays(app, (t) => t.isA.some((m) => m.individual === 'Otto' && m.class === 'Person') && t.isA.some((m) => m.individual === 'Martin' && m.class === 'Person'), 'both are Persons');
    await page.until(`window.street.plan().households.length === 1`, 'a house, once both are Persons');
    assert.deepEqual(await page.run(`window.street.plan().households.map((h) => [...h.members].sort().join('+'))`), ['Martin+Otto'], 'the child lives with the parent');
    const now = await townNow(app);
    assert.deepEqual(now.links.filter((l) => l.stated).map((l) => [l.subject, l.property, l.object]), [['Otto', 'isParentOf', 'Martin']]);
    await page.until(`document.querySelector('#town-facts [data-facts="follows"]').textContent.trim().startsWith('1 ')`, 'one conclusion');
    assert.deepEqual(await counts(), ['3 stated', '1 concluded', '0 defined']);

    // what follows: the child link, with the rule that concluded it; pointed at, it is drawn on the street between the two, and a click keeps it there
    await page.click(...await centre(page, '#town-facts [data-facts="follows"]'));
    await page.until(`!document.getElementById('facts-pop').hidden && document.querySelector('#facts-pop [data-fact]')`, 'the list of what follows');
    assert.equal(await text('#facts-pop .facts-head b'), 'What follows');
    assert.equal(await text('#facts-pop .fact .f-text'), 'Martin is child of Otto');
    assert.match(await page.run(`document.querySelector('#facts-pop .fact .by').title`), /Inverse/);
    assert.match(await text('#facts-pop .fact .f-why'), /^Inverse: /, 'and says the rule in words');
    assert.deepEqual(await page.run(`window.street.related()`), [], 'nothing is drawn until a line is pointed at');
    const [fx, fy] = await centre(page, '#facts-pop .fact .f-text');
    await page.hover(fx, fy);
    await page.until(`window.street.related().length === 1`, 'the link drawn on the street');
    assert.deepEqual(await page.run(`window.street.related().map((l) => [l.s, l.words, l.o, l.state])`), [['Martin', 'is child of', 'Otto', 'concluded']]);
    await page.hover(fx + 600, fy + 300);
    await page.until(`window.street.related().length === 0`, 'and gone when the pointer leaves the list');
    await page.click(fx, fy);
    await page.hover(fx + 600, fy + 300);
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(await page.run(`window.street.related().length`), 1, 'a line clicked stays drawn');
    assert.ok(await page.run(`document.querySelector('#facts-pop .fact').classList.contains('pinned')`));
    await page.click(fx, fy);
    await page.hover(fx + 600, fy + 300);
    await page.until(`window.street.related().length === 0`, 'clicked again, it lets go');

    // what is stated: the link and the two Persons, each with an x that takes the statement back; with the link gone each lives in a house of their own (they are still
    // Persons), and Undo states it again
    await page.click(...await centre(page, '#town-facts [data-facts="stated"]'));
    await page.until(`document.querySelector('#facts-pop .fact.stated')`, 'the list of what is stated');
    const linkLine = `[...document.querySelectorAll('#facts-pop .fact')].find((f) => f.querySelector('.f-text').textContent === 'Otto is parent of Martin')`;
    assert.ok(await page.run(`!!${linkLine}`), 'the link is in the list of what is stated');
    const [lx, ly] = await page.run(`(() => { const r = ${linkLine}.querySelector('.f-text').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.hover(lx, ly);
    const [ux, uy] = await page.run(`(() => { const r = ${linkLine}.querySelector('[data-unstate]').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(ux, uy);
    await page.until(`window.street.plan().households.length === 2 && window.street.plan().unknowns.length === 0`, 'each is a Person with a house of their own');
    assert.deepEqual((await townNow(app)).links, []);
    assert.deepEqual(await counts(), ['2 stated', '0 concluded', '0 defined']);
    await app.api('POST', '/api/edits/undo');
    await page.until(`window.street.plan().households.length === 1`, 'Undo states it again');
    // Escape closes the list
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))`);
    assert.equal(await page.run(`document.getElementById('facts-pop').hidden`), true);
  } finally { await page.close(); app.stop(); }
});

test('on the street one person dropped on another is asked what links them; the park says who plays there and why', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}/v2/street/`);
  const friends = async () => (await townNow(app)).links.filter((l) => l.property === 'isFriendOf' && l.stated).map((l) => `${l.subject}>${l.object}`).sort();
  try {
    await page.size(1500, 1900);
    await page.until(`window.street && window.street.plan() && document.querySelector('.person[data-person="Otto"]')`, 'the street');
    await page.run(`street.setTime(0.05)`);
    await page.until(`document.querySelector('.person[data-person="Otto"]')?.dataset.mode === 'home' && document.querySelector('.person[data-person="Clara"]')?.dataset.mode === 'home'`, 'everybody at home');
    await new Promise((r) => setTimeout(r, 900));
    const before = await friends();
    assert.ok(!before.includes('Otto>Clara'));
    const [ox, oy] = await centre(page, '.person[data-person="Otto"] .ring'), [cx, cy] = await centre(page, '.person[data-person="Clara"] .ring');
    // Cancel states nothing
    await page.drag(ox, oy, cx, cy);
    await page.until(`!document.getElementById('link-menu').hidden`, 'what is Otto to Clara?');
    assert.equal(await page.run(`document.querySelector('#link-menu b').textContent`), 'What is Otto to Clara?');
    assert.ok(await page.run(`[...document.querySelectorAll('#link-menu [data-link]')].map((b) => b.dataset.link)`).then((ids) => ids.includes('isFriendOf') && ids.includes('isParentOf') && !ids.includes('isGrandparentOf')), 'the links a reader may state, never one only a rule concludes');
    await page.click(...await centre(page, '#link-menu [data-link-cancel]'));
    await page.until(`document.getElementById('link-menu').hidden`, 'cancelled');
    assert.deepEqual(await friends(), before);
    // picked, it is stated, and Otto is back in his own house
    await new Promise((r) => setTimeout(r, 1200));       // (he walks back to where he was first)
    const [ox2, oy2] = await centre(page, '.person[data-person="Otto"] .ring'), [cx2, cy2] = await centre(page, '.person[data-person="Clara"] .ring');
    await page.drag(ox2, oy2, cx2, cy2);
    await page.until(`!document.getElementById('link-menu').hidden`, 'asked again');
    await page.click(...await centre(page, '#link-menu [data-link="isFriendOf"]'));
    await page.until(`(window.street.plan().friends.Otto || []).includes('Clara')`, 'friends');
    assert.ok((await friends()).includes('Otto>Clara'));
    assert.equal(await page.run(`street.plan().homeOf.Otto !== street.plan().homeOf.Clara`), true, 'a friend moves nobody');
    // the park says who plays there and whose friend each is
    const why = await page.run(`JSON.parse(document.querySelector('.playground.park').dataset.why)`);
    assert.equal(why.head, 'The park');
    assert.ok(why.rows.some((r) => r.id === 'Otto' && /friend of Clara/.test(r.chips[0])), JSON.stringify(why.rows));
    assert.ok(await page.run(`document.querySelector('.playground.park').classList.contains('why-target')`), 'and it is something to point at');
  } finally { await page.close(); app.stop(); }
});

test('the list of what is stated has a trash can on every fact and a small form at its foot that states one more: who, how, whom', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 9 });
  const page = await openPage(`http://127.0.0.1:${PORT + 9}/v2/street/`);
  const has = async (s, p, o) => (await townNow(app)).links.some((l) => l.subject === s && l.property === p && l.object === o && l.stated);
  try {
    await page.size(1500, 1900);
    await page.until(`window.street && window.street.plan() && document.querySelector('.person[data-person="Otto"]')`, 'the street');
    await page.click(...await centre(page, '#town-facts [data-facts="stated"]'));
    await page.until(`document.querySelector('#facts-pop .add-fact')`, 'the form at the foot of the list');
    assert.ok(await page.run(`document.querySelectorAll('#facts-pop .fact.stated .trash svg').length > 0`), 'a trash can on each stated fact');
    assert.ok(!await has('Otto', 'isFriendOf', 'Clara'), 'not stated yet');
    await page.run(`(() => { const set = (k, v) => { const s = document.querySelector('#facts-pop [data-add="' + k + '"]'); s.value = v; s.dispatchEvent(new Event('change', { bubbles: true })); };
      set('s', 'Otto'); set('p', 'isFriendOf'); set('o', 'Clara'); })()`);
    await page.click(...await centre(page, '#facts-pop .add-go'));
    await page.until(`!!document.querySelector('#facts-pop .fact.stated')`, 'the list again');
    for (let i = 0; i < 40 && !await has('Otto', 'isFriendOf', 'Clara'); i++) await new Promise((r) => setTimeout(r, 150));
    assert.ok(await has('Otto', 'isFriendOf', 'Clara'), 'the form stated it');
    // the trash can takes it back at once, asking nothing
    const row = `document.evaluate("//li[contains(@class,'fact')][.//b[text()='Otto'] and .//b[text()='Clara'] and contains(.,'friend')]", document, null, 9, null).singleNodeValue`;
    const [x, y] = await page.run(`(() => { const r = ${row}.querySelector('.trash').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    await page.click(x, y);
    for (let i = 0; i < 40 && await has('Otto', 'isFriendOf', 'Clara'); i++) await new Promise((r) => setTimeout(r, 150));
    assert.ok(!await has('Otto', 'isFriendOf', 'Clara'), 'the trash can took it back');
  } finally { await page.close(); app.stop(); }
});
