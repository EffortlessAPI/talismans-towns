// The street's gear: settings for each of the kinds of things the street can draw, grouped, with All and None. The catalog is rows of the town (StreetFeatures,
// grouped by StreetFeatureGroups), and which are off is the TOWN's (owner, 2026-12-14, the SaaS town: a snapshot is a complete town, the street's settings
// included, and "there don't need to be ANY browser based settings. They should be able to connect in a private browser"): each feature's switch is a field of the
// one world row (StreetFeatures.SwitchField names it: a field of the stored rulebook's Graphs row), so switching one is an unsaved change, is in the version a
// Save makes, comes back with a Switch and is undone by Undo. So are the speed of the day and the note. Until this date they were one localStorage key.
//
// Run: node --test testing/app/street-settings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43641;
const kept = (page) => page.run(`Object.keys(localStorage).filter((k) => k.startsWith('towns.street'))`);
const townNow = (app) => app.api('GET', '/api/town');
const world = async (app) => (await townNow(app)).world;
const set = (app, values) => app.api('POST', '/api/town/edit', { ops: [{ op: 'set', values }] });
const unsaved = async (app) => (await app.api('GET', '/api/town-admin/changes')).unsavedTotal;

test('the gear opens grouped settings; a feature switched off is not drawn and is the town\'s: an unsaved change, in a version, undone by Undo, and nothing in the browser', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`document.getElementById('street-gear') && !document.getElementById('street-gear').hidden && window.street && window.street.plan()`, 'the street, with its gear');
    // the gear sits in the corner with the ? and the clock, and clears them
    const box = (id) => page.run(`(() => { const r = document.getElementById('${id}').getBoundingClientRect(); return [r.left, r.right, r.top, r.bottom]; })()`);
    const [g, c] = [await box('street-gear'), await box('wall-clock')];
    assert.ok(g[1] <= c[0] && Math.abs(g[2] - c[2]) < 20, `the gear is left of the clock, in the same corner (${g} vs ${c})`);
    assert.equal(await page.run(`document.getElementById('street-settings').hidden`), true, 'closed until asked for');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`!document.getElementById('street-settings').hidden && document.querySelectorAll('#street-settings input[data-feature]').length === 10`, 'ten features');
    const groups = await page.run(`[...document.querySelectorAll('#street-settings section')].map((s) => [s.querySelector('label').textContent.trim().replace(/\\s+/g, ' '), s.querySelectorAll('input[data-feature]').length])`);
    assert.deepEqual(groups, [['Out and about 3 of 3', 3], ['Who they are 3 of 3', 3], ['Schools 4 of 4', 4]], 'three groups, each with its count');
    assert.match(await page.run(`document.querySelector('#street-settings .ss-count').textContent`), /10 of 10/);
    assert.ok(await page.run(`[...document.querySelectorAll('#street-settings input[data-feature]')].every((i) => i.closest('label').title.length > 30)`), 'each says what it draws, on hover');

    // Tessa juggles (version 1): the street draws a juggler until the feature is switched off
    const jugglers = () => page.run(`window.street.plan().people.filter((p) => p.juggler).map((p) => p.id)`);
    assert.deepEqual(await jugglers(), ['Tessa']);
    const before = await unsaved(app);
    await page.run(`document.querySelector('#street-settings input[data-feature="juggler"]').click()`);
    await page.until(`window.street.plan().people.every((p) => !p.juggler)`, 'no juggler');
    assert.equal((await world(app)).StreetJugglerIsOn, false, 'the town says so: the feature\'s switch is a field of its world row');
    assert.equal((await app.api('GET', '/api/town-admin/tables/Graphs')).rows[0].StreetJugglerIsOn, false, 'and so does the ontology the versions are made of');
    assert.ok(await unsaved(app) > before, 'it is an unsaved change');
    assert.deepEqual(await kept(page), [], 'and nothing is kept in the browser');
    assert.equal(await page.run(`document.querySelector('#street-gear .gear-count').textContent`), '1', 'the gear says how many things are switched off');
    assert.equal(await page.run(`document.querySelectorAll('#street-settings .ss-off .ss-on').length`), 1, 'and the panel says so, with one button to turn everything back on');
    assert.match(await page.run(`document.querySelector('#street-settings section .ss-count').textContent`), /2 of 3/);
    assert.equal(await page.run(`document.querySelector('#street-settings input[data-group-box="outAndAbout"]').indeterminate`), true, 'the group is mixed');
    assert.deepEqual(await page.run(`window.townStreet.features().off`), ['juggler']);
    // it is the town's fact still: the town says it, and so does the graph
    assert.ok((await townNow(app)).values.some((v) => v.property === 'isJuggler' && v.individual === 'Tessa'), 'the fact is still in the town');

    // a browser that remembers nothing (a private window, another device) sees the same street
    await page.run(`localStorage.clear(); sessionStorage.clear(); location.reload()`);
    await page.until(`window.street && window.street.plan() && window.townStreet && window.townStreet.features().off.length`, 'reloaded with nothing remembered');
    assert.deepEqual(await page.run(`window.townStreet.features().off`), ['juggler'], 'the town says what the street draws');

    // Undo takes it back, Redo puts it back
    await app.api('POST', '/api/edits/undo');
    await page.until(`window.townStreet.features().off.length === 0`, 'undone');
    await app.api('POST', '/api/edits/redo');
    await page.until(`window.townStreet.features().off.length === 1`, 'redone');

    // it is part of the version a Save makes: version 1 draws a juggler, the saved version does not
    const savedAs = await app.api('POST', '/api/town-admin/save', { name: 'No juggler' });
    assert.equal(await unsaved(app), 0, 'saved');
    await app.api('POST', '/api/versions/1/switch');
    await page.until(`window.townStreet.features().off.length === 0`, 'version 1 draws everything');
    assert.deepEqual(await jugglers(), ['Tessa']);
    await app.api('POST', `/api/versions/${savedAs.version ?? savedAs.number ?? 2}/switch`);
    await page.until(`window.townStreet.features().off.length === 1`, 'the saved version does not draw the juggler');

    // the speed of the day is the town's too: it starts at 2x (owner, 2026-12-16), a press of the clock is 4x, and a browser that remembers nothing still runs at 4x
    await page.until(`window.street.speed() === 2`, 'the day starts at 2x');
    await page.run(`document.getElementById('wall-clock').click()`);
    await page.until(`window.street.speed() === 4`, '4x');
    const until = async (f, what) => { for (let i = 0; i < 50; i++) { if (await f()) return; await new Promise((r) => setTimeout(r, 100)); } assert.fail(what); };
    await until(async () => (await world(app)).StreetSpeed === 4, 'the town says the day goes by at 4x');
    await page.run(`localStorage.clear(); location.reload()`);
    await page.until(`window.street && window.street.plan() && window.street.speed() === 4`, 'reloaded at 4x');
    // and a town that says no speed at all runs at 2x
    await set(app, { StreetSpeed: null });
    await page.until(`window.street.speed() === 2`, 'no speed said: 2x');
    // and the note: it starts closed (owner, 2026-12-16: "hidden right out of the gate (until someone presses the ? button)"); open in the town, open for everybody
    const w = await world(app);
    assert.equal(w.StreetNoteIsClosed, true, 'version 1 has the note closed');
    await set(app, { StreetNoteIsClosed: false });
    assert.equal((await app.api('GET', '/api/town-admin/tables/Graphs')).rows[0].StreetNoteIsClosed, false, 'the note being open is a field of the stored rulebook\'s one world row');

    // one press turns everything back on (the street is as it was, the badge goes)
    await page.run(`window.townStreet.openSettings(true); true`);
    await page.until(`document.querySelector('#street-settings .ss-on')`, 'the button that turns everything back on');
    await page.run(`document.querySelector('#street-settings .ss-on').click()`);
    await page.until(`window.townStreet.features().off.length === 0 && document.querySelector('#street-gear .gear-count').hidden`, 'everything back on, no badge');
    await until(async () => (await world(app)).StreetJugglerIsOn === true, 'the town says the juggler is drawn again');
    await page.run(`window.townStreet.setFeatures({ off: ['juggler'] })`);
    await page.until(`window.townStreet.features().off.length === 1`, 'one off again');
    // going to school is a switch of its own (owner, 2026-12-16: "If schools are turned off, the kids shouldn't walk to school"): off, nobody walks or rides to a
    // school all morning and nobody is at one; the schools and who attends them stay in the town
    await page.run(`window.townStreet.openSettings(true); document.querySelector('#street-settings input[data-feature="goToSchool"]').click()`);
    await page.until(`window.street.plan().toSchool === false && Object.keys(window.street.plan().attends).length === 0`, 'nobody goes to school');
    assert.equal((await world(app)).StreetGoToSchoolIsOn, false, 'the town says so');
    const morning = await page.run(`(() => { const out = []; for (let t = 0.02; t < 0.55; t += 0.01) for (const p of window.street.plan().people) { const w = window.street.where(p.id, t); if (w.mode !== 'home') out.push(p.id + '@' + t.toFixed(2) + ':' + w.mode); } return out; })()`);
    assert.deepEqual(morning, [], 'everybody is at home until the school bell would ring');
    assert.equal(await page.run(`document.querySelectorAll('.bus').length`), 0, 'and no bus runs');
    assert.ok((await townNow(app)).links.some((l) => l.property === 'attends'), 'who attends which school is still in the town');
    await page.run(`document.querySelector('#street-settings input[data-feature="goToSchool"]').click()`);
    await page.until(`window.street.plan().toSchool === true && Object.keys(window.street.plan().attends).length > 0`, 'back to school');
    await page.until(`(() => { for (let t = 0.02; t < 0.55; t += 0.01) for (const p of window.street.plan().people) if (window.street.where(p.id, t).mode !== 'home') return true; return false; })()`, 'and somebody leaves home in the morning again');

    // None, All and a group
    await page.run(`window.townStreet.openSettings(true); document.querySelector('#street-settings [data-none]').click()`);
    await page.until(`window.townStreet.features().on.length === 0`, 'none');
    assert.equal(await page.run(`window.street.plan().schools.every((s) => !s.big && !s.bus && !s.empty)`), true, 'the plainest street: no big school, no bus, no sign');
    await page.run(`document.querySelector('#street-settings [data-group-all="schools"]').click()`);
    await page.until(`window.townStreet.features().on.length === 4`, 'the schools group is on again');
    assert.equal(await page.run(`document.querySelector('#street-settings input[data-group-box="schools"]').checked`), true);
    await page.run(`document.querySelector('#street-settings input[data-group-box="schools"]').click()`);         // all on -> all off
    await page.until(`window.townStreet.features().on.length === 0`, 'the box switches the group off');
    await page.run(`document.querySelector('#street-settings [data-all]').click()`);
    await page.until(`window.townStreet.features().off.length === 0`, 'All');
    await until(async () => { const r = await world(app); return r.StreetJugglerIsOn === true && r.StreetSchoolBusIsOn === true; }, 'the town has everything on');
    assert.equal(await page.run(`document.querySelector('#street-settings [data-reset]')`), null, 'there is no Reset: nothing is remembered that could be forgotten');
    assert.deepEqual(await kept(page), [], 'nothing was ever kept in the browser');
    // Escape closes it
    await page.run(`document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); true`);
    assert.equal(await page.run(`document.getElementById('street-settings').hidden`), true);
  } finally { await page.close(); app.stop(); }
});

test('?features= sets the street for a film or a test and never touches the town; an id the street does not have is ignored', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/street/?features=none`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && window.townStreet && window.townStreet.features().on.length === 0`, 'every feature off by the address');
    assert.equal(await unsaved(app), 0, 'the address wrote nothing to the town');
    assert.equal(await page.run(`window.street.plan().people.every((p) => !p.juggler && !p.color)`), true);
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`!document.getElementById('street-settings').hidden`, 'open');
    // (what the street draws is read-only; what the town keeps, further down the same box, is the town's whatever the address says: street-builds-a-town.test.mjs)
    assert.equal(await page.run(`[...document.querySelectorAll('#street-settings input[data-feature], #street-settings input[data-group-box]')].every((i) => i.disabled)`), true, 'read-only while the address decides');
    assert.equal(await page.run(`document.querySelectorAll('#street-settings input[data-feature]').length`), 10);
    await page.run(`document.querySelector('#street-settings [data-saved]').click()`);
    await page.until(`window.townStreet.features().off.length === 0`, 'the town\'s own setting (nothing off) is back');
    assert.equal(await unsaved(app), 0);
    // -a,-b: all but these; unknown ids are ignored
    const second = await openPage(`http://127.0.0.1:${PORT + 1}/v2/street/?features=-juggler,-address,-noSuchThing`);
    try {
      await second.until(`window.street && window.street.plan() && window.townStreet && window.townStreet.features().off.length === 2`, 'all but two');
      assert.deepEqual(await second.run(`window.townStreet.features().off.sort()`), ['address', 'juggler']);
    } finally { await second.close(); }
  } finally { await page.close(); app.stop(); }
});

// Only what the open version can feed is offered (owner, 2026-12-18: "the UI only show options for features that are enabled in the current version. Like - it
// shouldn't show juggling if juggling isn't one of the options."). Each StreetFeatures row names the property its drawing reads (RequiresProperty); while that
// property is out of the town's ontology the gear has no switch for it, and the count says how many there are to choose from.
test('the gear offers a feature only while the property it reads is in the town\'s ontology', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 3 });
  const page = await openPage(`http://127.0.0.1:${PORT + 3}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`document.getElementById('street-gear') && !document.getElementById('street-gear').hidden && window.street && window.street.plan()`, 'the street, with its gear');
    await page.run(`document.getElementById('street-gear').click()`);
    const offered = () => page.run(`[...document.querySelectorAll('#street-settings input[data-feature]')].map((i) => i.dataset.feature)`);
    await page.until(`document.querySelectorAll('#street-settings input[data-feature]').length === 10`, 'ten features, the town having every property');
    assert.ok((await offered()).includes('juggler'));
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'property', property: 'isJuggler', on: false }] });
    await page.until(`!document.querySelector('#street-settings input[data-feature="juggler"]')`, 'no juggling switch while is juggler is not one of the town\'s properties');
    assert.equal((await offered()).length, 9, 'the other nine are still offered');
    assert.match(await page.run(`document.querySelector('#street-settings .ss-count').textContent`), /9 of 9/, 'and the count is of what is offered');
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'property', property: 'isJuggler', on: true }] });
    await page.until(`!!document.querySelector('#street-settings input[data-feature="juggler"]')`, 'the switch is back with the property');
  } finally { await page.close(); app.stop(); }
});

// The town's name is in the top left corner of the street (owner, 2026-12-18): the one world row's Label.
test('the street says the town\'s name in its top left corner', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 4 });
  const page = await openPage(`http://127.0.0.1:${PORT + 4}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && document.getElementById('town-name') && !document.getElementById('town-name').hidden`, 'the town\'s name');
    const label = (await app.api('GET', '/api/town')).world.Label;
    assert.ok(label);
    assert.equal(await page.run(`document.getElementById('town-name').textContent`), label);
    const [name, scene] = await page.run(`(() => { const a = document.getElementById('town-name').getBoundingClientRect(), b = document.querySelector('.scene').getBoundingClientRect(); return [[a.left, a.top, a.right], [b.left, b.top, b.right]]; })()`);
    assert.ok(name[0] - scene[0] < 40 && name[1] - scene[1] < 30 && name[2] < scene[0] + (scene[2] - scene[0]) / 2, `in the top left corner (${name} in ${scene})`);
  } finally { await page.close(); app.stop(); }
});

// How many students make a school big is in the street's settings (owner, 2026-12-18: "bring back the big school size so that we can change that in the street view
// and see how it works"): a stepper at the foot of the box while the big school is drawn, writing the town's one setting; the street shows the result at once.
test('the gear has the big school size, and changing it changes which schools are big', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 5 });
  const page = await openPage(`http://127.0.0.1:${PORT + 5}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && !document.getElementById('street-gear').hidden`, 'the street, with its gear');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`document.querySelector('#street-settings [data-size]')`, 'the size');
    const size = Number(await page.run(`document.querySelector('#street-settings [data-size]').textContent`));
    assert.equal(size, (await townNow(app)).world.BigSchoolMinSize, 'it says the town\'s setting');
    const settled = async (want) => { const until = Date.now() + 10000; while ((await townNow(app)).world.BigSchoolMinSize !== want && Date.now() < until) await new Promise((r) => setTimeout(r, 200)); return (await townNow(app)).world.BigSchoolMinSize; };
    const agree = async (min, why) => { const got = await page.run(`window.street.plan().schools.map((s) => [s.students, s.big])`); assert.deepEqual(got.map(([n, b]) => b), got.map(([n]) => n >= min), why); };
    await agree(size, 'at the town\'s size, a school is big when it has that many students');
    await page.run(`document.querySelector('#street-settings [data-size-step="1"]').click()`);
    assert.equal(await settled(size + 1), size + 1, 'one more: the town\'s setting moved');
    await page.until(`document.querySelector('#street-settings [data-size]').textContent === '${size + 1}'`, 'and the box says so');
    await agree(size + 1, 'and which schools are big follows it');
    assert.ok((await unsaved(app)) > 0, 'an unsaved change, like any other');
    await page.run(`document.querySelector('#street-settings [data-size-step="-1"]').click()`);
    assert.equal(await settled(size), size, 'one fewer: back');
    await agree(size, 'and so are the big schools');
    // the big school off: no size to choose
    await page.run(`document.querySelector('#street-settings input[data-feature="bigSchool"]').click()`);
    await page.until(`!document.querySelector('#street-settings [data-size]')`, 'no size while the big school is not drawn');
  } finally { await page.close(); app.stop(); }
});

// A click on the street picks (owner, 2026-12-18: "click on things in the Street view and have that become the selected node (toggle the selected node) like it does in the
// graph view"): a person or a building; a second click lets go; the graph beside it picks the same one, and what the graph picks is picked on the street.
test('a click on the street picks somebody, as on the graph, and a second click lets go', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 6 });
  const page = await openPage(`http://127.0.0.1:${PORT + 6}/v2/?stop=street`, { timeoutMs: 40000 });
  const street = `document.getElementById('stop-editor').contentWindow`, graph = `document.getElementById('stop-town').contentDocument`;
  const centre = (selector) => page.run(`(() => { const el = ${street}.document.querySelector(${JSON.stringify(selector)}); const f = document.getElementById('stop-editor').getBoundingClientRect(), r = el.getBoundingClientRect(); return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`);
  const onGraph = () => page.run(`[...${graph}.querySelectorAll('#graph g.node.sel')].map((g) => g.dataset.node)`);
  try {
    await page.size(1600, 900);
    await page.until(`${street}.street?.plan()?.people.length && ${graph}?.querySelector('#graph [data-node="Dax"]')`, 'the street and the graph');
    assert.equal(await page.run(`${street}.townStreet.picked()`), null, 'nobody is picked to begin with');
    // Somebody is clicked on the street: they are picked there and on the graph.
    const [x, y] = await centre('.person[data-person="Dax"] .ring');
    await page.click(x, y);
    await page.until(`${street}.townStreet.picked() === 'Dax'`, 'Dax picked on the street');
    assert.equal(await page.run(`${street}.document.querySelectorAll('.person.picked').length`), 1, 'one person wears the mark');
    await page.until(`${graph}.querySelector('#graph g.node.sel')?.dataset.node === 'Dax'`, 'Dax picked on the graph');
    // A second click lets go, on both.
    const [x2, y2] = await centre('.person[data-person="Dax"] .ring');
    await page.click(x2, y2);
    await page.until(`${street}.townStreet.picked() === null`, 'let go on the street');
    await page.until(`${graph}.querySelectorAll('#graph g.node.sel').length === 0`, 'let go on the graph');
    // A building is picked the same way.
    const school = await page.run(`${street}.document.querySelector('.school[data-school]').dataset.school`);
    const [bx, by] = await centre('.school[data-school] > rect');
    await page.click(bx, by);
    await page.until(`${street}.townStreet.picked() === ${JSON.stringify(school)}`, 'the school picked');
    await page.until(`${graph}.querySelector('#graph g.node.sel')?.dataset.node === ${JSON.stringify(school)}`, 'the school picked on the graph');
    assert.equal(await page.run(`${street}.document.querySelectorAll('.school.picked, .building.picked').length`), 1);
    // And what the graph picks is picked on the street.
    const node = await page.run(`(() => { const el = ${graph}.querySelector('#graph [data-node="Tessa"]'); const f = document.getElementById('stop-town').getBoundingClientRect(), r = el.getBoundingClientRect(); return [f.x + r.x + r.width / 2, f.y + r.y + r.height / 2]; })()`);
    await page.click(node[0], node[1]);
    await page.until(`${street}.townStreet.picked() === 'Tessa'`, 'Tessa picked on the street from the graph');
    assert.deepEqual(await onGraph(), ['Tessa']);
  } finally { await page.close(); app.stop(); }
});

// The relationships in the street's gear have no band labels and two views (owner, 2026-12-18: "Get rid of the WORDS LINK and rules ... the rules a light blue color, and 20% smaller
// than the link buttons ... Maybe there's a simple/advanced - and the simple is the basic settings (that don't list the rules visually)"): simple lists the links alone,
// advanced adds the rules (light blue, 80% of a link's size) and the classes the town works out, in rows that start at one left edge, with nothing written beside them.
test('the gear lists links alone in simple and adds the small blue rules in advanced, with no labels', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 7 });
  const page = await openPage(`http://127.0.0.1:${PORT + 7}/v2/street/`);
  try {
    await page.size(1300, 1500);
    await page.until(`window.street && window.street.plan()`, 'the street');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.run(`document.querySelector('#street-settings [data-ss-tab="ontology"]').click()`);
    await page.until(`document.querySelector('#street-settings .pk-group')`, 'the relationships');
    assert.equal(await page.run(`document.querySelector('[data-picks-mode][aria-pressed="true"]').dataset.picksMode`), 'simple', 'simple to begin with');
    assert.equal(await page.run(`document.querySelectorAll('#street-settings .pk-rule, #street-settings .pk-class').length`), 0, 'no rule and no class is listed');
    assert.ok(await page.run(`document.querySelectorAll('#street-settings .pk-link, #street-settings .pk-fact, #street-settings .pk:not(.pk-rule):not(.pk-class)').length > 5`), 'the links are');
    await page.run(`document.querySelector('[data-picks-mode="advanced"]').click()`);
    await page.until(`document.querySelectorAll('#street-settings .pk-rule').length >= 8`, 'the rules');
    assert.ok(await page.run(`document.querySelectorAll('#street-settings .pk-class').length > 0`), 'and the classes the town works out');
    const sizes = await page.run(`(() => { const h = (el) => el.getBoundingClientRect().height, link = document.querySelector('#street-settings .pk:not(.pk-rule):not(.pk-class)'), rule = document.querySelector('#street-settings .pk-rule'); return { link: h(link), rule: h(rule), font: [parseFloat(getComputedStyle(link).fontSize), parseFloat(getComputedStyle(rule).fontSize)], bg: getComputedStyle(rule).backgroundColor }; })()`);
    assert.ok(sizes.rule / sizes.link <= 0.85 && sizes.font[1] / sizes.font[0] <= 0.85, `a rule is about 20% smaller than a link: ${JSON.stringify(sizes)}`);
    const [r, g, b] = sizes.bg.match(/\d+/g).map(Number);
    assert.ok(b > r + 15 && b >= g, `and light blue: ${sizes.bg}`);
    assert.equal(await page.run(`document.querySelectorAll('#street-settings .pk-band-name').length`), 0, 'nothing is written beside a row');
    assert.ok(!/\b(LINKS|RULES|WORKS OUT)\b/i.test(await page.run(`document.querySelector('#street-settings .ss-picks').innerText`)), 'neither the word Links nor Rules');
    // the choice is the person's, kept in the browser
    await page.run(`location.reload()`);
    await page.until(`window.street && window.street.plan()`, 'the street again');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`document.querySelector('[data-picks-mode][aria-pressed="true"]')?.dataset.picksMode === 'advanced'`, 'advanced is remembered');
  } finally { await page.close(); app.stop(); }
});

// What is stated and what follows are two hovers on the street (owner, 2026-12-18: "a popup or hover where we can see the facts stated, and another one for the inferences ... let's
// integrate it as 2 hovers in the street"): pointed at, a count opens its list; the pointer more than half an inch from both closes it; a click keeps it open.
test('the stated and the follows counts open their lists on hover, close when the pointer leaves, and stay when clicked', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 8 });
  const page = await openPage(`http://127.0.0.1:${PORT + 8}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && document.querySelector('#town-facts [data-facts="stated"]')`, 'the counts');
    const at = (sel) => page.run(`(() => { const r = document.querySelector(${JSON.stringify(sel)}).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const open = () => page.run(`!document.getElementById('facts-pop').hidden`);
    assert.equal(await open(), false, 'closed to begin with');
    const [sx, sy] = await at('#town-facts [data-facts="stated"]');
    await page.hover(sx, sy);
    await page.until(`!document.getElementById('facts-pop').hidden && document.querySelector('#facts-pop .facts-head b')`, 'the stated list on hover');
    assert.equal(await page.run(`document.querySelector('#facts-pop .fact.stated') !== null`), true, 'it lists stated facts');
    const [fx, fy] = await at('#town-facts [data-facts="follows"]');
    await page.hover(fx, fy);
    await page.until(`document.querySelector('#facts-pop .fact.follows')`, 'the follows list takes its place on hover');
    assert.equal(await page.run(`document.querySelectorAll('#facts-pop .fact.stated').length`), 0, 'and the stated one is gone');
    const [lx, ly] = await at('#facts-pop .fact');
    await page.hover(lx, ly);
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await open(), true, 'the pointer on the list keeps it');
    await page.hover(5, 890);
    await page.until(`document.getElementById('facts-pop').hidden`, 'it closes when the pointer is far away');
    // a click keeps it open
    await page.click(sx, sy);
    await page.until(`!document.getElementById('facts-pop').hidden`, 'opened');
    await page.hover(5, 890);
    await new Promise((r) => setTimeout(r, 400));
    assert.equal(await open(), true, 'a click keeps it open however far the pointer goes');
  } finally { await page.close(); app.stop(); }
});

// The gear has two halves (owner, 2026-12-18: "the toggle between UI/UX and Ontology. It also needs the everyone leaves town option"): UI/UX is what the street draws, Ontology is what the
// town keeps, with Everyone leaves town (asked twice, as in the plus). The half open is kept in the browser.
test('the gear toggles between UI/UX and Ontology, and the Ontology half has Everyone leaves town', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 9 });
  const page = await openPage(`http://127.0.0.1:${PORT + 9}/v2/street/`);
  try {
    await page.size(1300, 1500);
    await page.until(`window.street && window.street.plan() && window.street.plan().people.length`, 'the street');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`document.querySelector('#street-settings [data-ss-tab]')`, 'the tabs');
    const shows = (sel) => page.run(`document.querySelector(${JSON.stringify(sel)}) !== null`);
    assert.equal(await page.run(`document.querySelector('[data-ss-tab][aria-selected="true"]').dataset.ssTab`), 'ui', 'UI/UX to begin with');
    assert.ok(await shows('#street-settings input[data-feature]'), 'the street\'s features are on the UI/UX half');
    assert.equal(await shows('#street-settings .ss-picks'), false, 'and the town\'s kinds of fact are not');
    assert.equal(await shows('#street-settings [data-gleave-all]'), false, 'nor is Everyone leaves town');
    await page.run(`document.querySelector('[data-ss-tab="ontology"]').click()`);
    await page.until(`document.querySelector('#street-settings .ss-picks')`, 'the Ontology half');
    assert.equal(await shows('#street-settings input[data-feature]'), false, 'the features are not on it');
    assert.ok(await shows('#street-settings [data-gleave-all]'), 'Everyone leaves town is');
    const people = () => page.run(`window.street.plan().people.length`);
    const before = await people();
    assert.ok(before > 0);
    await page.run(`document.querySelector('[data-gleave-all]').click()`);
    await page.until(`document.querySelector('[data-gleave-yes]')`, 'asked once');
    assert.equal(await people(), before, 'asking changes nothing');
    await page.run(`document.querySelector('[data-gleave-no]').click()`);
    await page.until(`document.querySelector('[data-gleave-all]')`, 'cancelled');
    assert.equal(await people(), before, 'cancelling keeps everybody');
    await page.run(`document.querySelector('[data-gleave-all]').click()`);
    await page.until(`document.querySelector('[data-gleave-yes]')`, 'asked again');
    await page.run(`document.querySelector('[data-gleave-yes]').click()`);
    await page.until(`window.street.plan().people.length === 0`, 'everybody has left');
    // the half is kept
    await page.run(`location.reload()`);
    await page.until(`window.street && window.street.plan()`, 'the street again');
    await page.run(`document.getElementById('street-gear').click()`);
    await page.until(`document.querySelector('[data-ss-tab][aria-selected="true"]')?.dataset.ssTab === 'ontology'`, 'Ontology is remembered');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "The concluded list in the street view pops up and down as you try to explore it." A line's explanation used to appear when the pointer was on it, which made
// the line taller and moved every line under the pointer: it flickered. Pointed at, a line changes colour and nothing else; a click opens its explanation and keeps it.
test('the follows list does not move when its lines are pointed at; a click opens a line\'s explanation', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 10 });
  const page = await openPage(`http://127.0.0.1:${PORT + 10}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && document.querySelector('#town-facts [data-facts="follows"]')`, 'the counts');
    const at = (sel, i = 0) => page.run(`(() => { const r = document.querySelectorAll(${JSON.stringify(sel)})[${i}].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const [cx, cy] = await at('#town-facts [data-facts="follows"]');
    await page.click(cx, cy);
    await page.until(`document.querySelectorAll('#facts-pop .fact.follows').length > 3`, 'the list');
    const tops = () => page.run(`[...document.querySelectorAll('#facts-pop .fact.follows')].map((l) => Math.round(l.getBoundingClientRect().top))`);
    const before = await tops();
    for (let i = 0; i < 4; i++) {
      const [x, y] = await at('#facts-pop .fact.follows', i);
      await page.hover(x, y);
      await new Promise((r) => setTimeout(r, 150));
      assert.deepEqual(await tops(), before, `pointing at line ${i} moves no line`);
    }
    const [x, y] = await at('#facts-pop .fact.follows', 1);
    await page.click(x, y);
    await page.until(`document.querySelectorAll('#facts-pop .fact.follows')[1]?.classList.contains('pinned')`, 'the line is open');
    assert.equal(await page.run(`getComputedStyle(document.querySelector('#facts-pop .fact.pinned .f-why')).display`), 'block', 'its explanation is shown');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: the rules' icons in the concluded list's header, light blue as in the settings, filter it; pointed at, one lights the conclusions it drew.
test('the follows list has its rules as icons in the header: pointing at one lights its conclusions, a click filters the list to them', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 11 });
  const page = await openPage(`http://127.0.0.1:${PORT + 11}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan() && document.querySelector('#town-facts [data-facts="follows"]')`, 'the counts');
    const at = (sel, i = 0) => page.run(`(() => { const r = document.querySelectorAll(${JSON.stringify(sel)})[${i}].getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()`);
    const [cx, cy] = await at('#town-facts [data-facts="follows"]');
    await page.click(cx, cy);
    await page.until(`document.querySelectorAll('#facts-pop .fact.follows').length > 3 && document.querySelectorAll('#facts-pop .facts-head [data-rule-filter]').length > 1`, 'the list and its rule icons');
    const total = await page.run(`document.querySelectorAll('#facts-pop .fact.follows').length`);
    const colour = await page.run(`getComputedStyle(document.querySelector('#facts-pop .facts-head [data-rule-filter]')).backgroundColor`);
    assert.equal(colour, 'rgb(234, 243, 252)', 'light blue, as the rules in the settings');
    const rule = await page.run(`document.querySelector('#facts-pop .facts-head [data-rule-filter]').dataset.ruleFilter`);
    const mine = await page.run(`[...document.querySelectorAll('#facts-pop .fact.follows')].filter((l) => (l.dataset.rules || '').split(' ').includes(${JSON.stringify(rule)})).length`);
    assert.ok(mine > 0 && mine <= total, `some conclusions are that rule's: ${mine} of ${total}`);
    const [x, y] = await at('#facts-pop .facts-head [data-rule-filter]');
    await page.hover(x, y);
    await page.until(`document.querySelectorAll('#facts-pop .fact.lit').length === ${mine}`, 'its conclusions are lit');
    assert.equal(await page.run(`document.querySelectorAll('#facts-pop .fact.follows').length`), total, 'and nothing was filtered out by pointing');
    await page.click(x, y);
    await page.until(`document.querySelectorAll('#facts-pop .fact.follows').length === ${mine}`, 'a click keeps only its conclusions');
    const [x2, y2] = await at('#facts-pop .facts-head [data-rule-filter]');
    await page.click(x2, y2);
    await page.until(`document.querySelectorAll('#facts-pop .fact.follows').length === ${total}`, 'a click again lets them all back');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "The student counts over the schools need to be white at night." (dark ink on the dark sky was unreadable)
test('the student count over a school is dark by day and white at night', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 12 });
  const page = await openPage(`http://127.0.0.1:${PORT + 12}/v2/street/`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan()?.schools.length && document.querySelector('.student-count')`, 'a school with its count');
    const fill = () => page.run(`getComputedStyle(document.querySelector('.student-count')).fill`);
    await page.run(`street.setTime(0.4)`);
    await page.until(`!document.getElementById('street').classList.contains('night')`, 'day');
    assert.notEqual(await fill(), 'rgb(255, 255, 255)', 'dark by day');
    await page.run(`street.setTime(0.95)`);
    await page.until(`document.getElementById('street').classList.contains('night')`, 'night');
    assert.equal(await fill(), 'rgb(255, 255, 255)', 'white at night');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "Chat needs to go away clicking outside of it." A press in the street's frame (a page of its own, which told the stop's page nothing) left the chat open.
test('the chat goes when the street, in its frame, is pressed', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 13 });
  const page = await openPage(`http://127.0.0.1:${PORT + 13}/v2/?stop=street`);
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelector('.chat-open')`, 'the chat button');
    await page.run(`document.querySelector('.chat-open').click()`);
    await page.until(`!document.querySelector('.chat-pop').hidden`, 'the chat open');
    const inChat = await page.run(`(() => { const r = document.querySelector('.chat-pop').getBoundingClientRect(); return [r.left + r.width / 2, r.bottom - 30]; })()`);
    await page.click(inChat[0], inChat[1]);                         // a press in the chat itself: its page has the focus now, as when somebody types
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(await page.run(`document.querySelector('.chat-pop').hidden`), false, 'a press inside the chat keeps it');
    const at = await page.run(`(() => { const r = document.getElementById('stop-editor').getBoundingClientRect(); return [r.left + 40, r.top + 300]; })()`);
    await page.run(`(() => { window.__pointer = 0; window.addEventListener('message', (e) => { if (e.data?.type === 'erb-pointer') window.__pointer++; }); return 1; })()`);
    await page.click(at[0], at[1]);
    await page.until(`document.querySelector('.chat-pop').hidden`, 'the chat gone after a press in the street');
    // The street is a page of its own: like every framed page it says it was pressed, which is what closes the chat when the focus was already in a frame
    // (no window loses its focus then, so the blur that closes it otherwise never comes).
    await page.until(`window.__pointer > 0`, 'the street says to the page around it that it was pressed');
  } finally { await page.close(); app.stop(); }
});
