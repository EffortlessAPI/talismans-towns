// A building on the real model (owner, 2026-12-19): said to be a Building it is drawn as a hall with columns and its name on a plaque, a different shape from a school; only a school
// has a student count, a playground and a bus; its EMPTY sign is the town's (isA EmptyBuilding).
//
//   node --test testing/app/street-buildings.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change } from './town.mjs';

const PORT = 43931;

test('a Building is drawn as a hall with a plaque and no school things; EMPTY follows the town\'s EmptyBuilding', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' });
    await page.until(`document.querySelector('.building[data-building="Annex"] .plaque')`, 'the building, with its name on a plaque');
    const b = `.building[data-building="Annex"]`;
    assert.equal(await page.run(`document.querySelectorAll('${b} .column').length`), 4, 'a hall with four columns');
    assert.equal(await page.run(`!!document.querySelector('${b} .student-count, ${b} .playground, ${b} .grade-label')`), false, 'no student count, playground or grades: only a school has them');
    assert.equal(await page.run(`document.querySelectorAll('.school .student-count').length > 0`), true, 'a school has its count');
    assert.equal(await page.run(`street.plan().structures.find((s) => s.id === 'Annex').empty`), true, 'nobody attends it: the town says it is an EmptyBuilding');
    assert.equal(await page.run(`!!document.querySelector('${b} .closed')`), true, 'and the sign is drawn');
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "Let's make empty board up the windows too." A school or a building the town says is an EmptyBuilding has planks across every window; one in use has none.
test('an empty school or building has its windows boarded up; one in use has none', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' });
    await page.until(`document.querySelector('.building[data-building="Annex"] .plaque') && street.plan().schools.some((s) => s.empty)`, 'an empty school and an empty building');
    const boarded = (sel) => page.run(`(() => { const g = document.querySelector(${JSON.stringify(sel)}); return g ? [g.querySelectorAll('.window').length, g.querySelectorAll('.board').length] : null; })()`);
    const emptySchool = await page.run(`street.plan().schools.find((s) => s.empty).id`), used = await page.run(`street.plan().schools.find((s) => !s.empty).id`);
    for (const sel of [`.school[data-school="${emptySchool}"]`, `.building[data-building="Annex"]`]) {
      const [windows, boards] = await boarded(sel);
      assert.ok(windows > 0 && boards >= windows * 3, `${sel}: every window boarded (${boards} planks over ${windows} windows)`);
    }
    assert.equal((await boarded(`.school[data-school="${used}"]`))[1], 0, 'a school in use has its windows open');
    // Light (owner: "The boards should be a lighter color") and not the house's colour (owner: "the boards on the building need to be a different color than the house"): every plank is a
    // light, neutral silver-grey, and none is the colour of a wall.
    const planks = await page.run(`[...document.querySelectorAll('.board line:not([opacity])')].map((l) => getComputedStyle(l).stroke)`);
    const walls = await page.run(`[...document.querySelectorAll('.school > rect:first-of-type, .building > rect')].map((r) => getComputedStyle(r).fill)`);
    const rgb = (c) => c.match(/\d+/g).slice(0, 3).map(Number);
    assert.ok(planks.length > 0 && planks.every((c) => { const [r, g, b] = rgb(c); return 0.299 * r + 0.587 * g + 0.114 * b > 140 && Math.max(r, g, b) - Math.min(r, g, b) < 30; }), 'the planks are light and grey: ' + planks);
    assert.ok(planks.every((c) => !walls.includes(c)), 'and not the colour of any wall');
    // Haphazard (owner: "not an exact X, it should be more haphazard and not even so that it looks like they were hammered up"): in a window the planks slope at different angles, are
    // different lengths and thicknesses, and some slope each way.
    const per = await page.run(`(() => { const g = document.querySelector('.building[data-building="Annex"]'); const rows = [...g.querySelectorAll('.board')].map((b) => { const l = b.querySelectorAll('line')[1]; const dx = l.x2.baseVal.value - l.x1.baseVal.value, dy = l.y2.baseVal.value - l.y1.baseVal.value; return { angle: Math.round(Math.atan2(dy, dx) * 180 / Math.PI), len: Math.round(Math.hypot(dx, dy)), width: +(+l.getAttribute('stroke-width')).toFixed(1) }; }); return rows; })()`);
    assert.ok(new Set(per.map((r) => r.angle)).size >= 4, 'the planks slant differently: ' + JSON.stringify(per));
    assert.ok(new Set(per.map((r) => r.len)).size >= 3 && new Set(per.map((r) => r.width)).size >= 3, 'and are not of one length and thickness: ' + JSON.stringify(per));
    assert.ok(per.some((r) => r.angle > 0) && per.some((r) => r.angle < 0), 'some slope each way');
  } finally { await page.close(); app.stop(); }
});

// A lane from the main road up to each house and each building, named for the street in its address (owner, 2026-12-19: "add a street from the main street up
// through each building so that this could be the street that is named on the house. Right now they often have different street names").
test('every house and every building has a lane from the road, named for the street in its address', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 1 });
  const page = await openPage(`http://127.0.0.1:${PORT + 1}/v2/street/?backend=typescript`);
  try {
    await page.size(1300, 900);
    await page.until(`window.street && window.street.plan().households.length > 1 && document.querySelectorAll('.lane-sign').length > 1`, 'the street, with its lanes');
    const lanes = await page.run(`[...document.querySelectorAll('.lane-sign')].map((g) => [g.dataset.lane, g.querySelector('text').textContent])`);
    const plan = await page.run(`window.street.plan()`);
    assert.equal(lanes.length, plan.households.length + plan.structures.length, 'one lane for each house and each building');
    for (const h of plan.households) {
      const named = (h.address || '').replace(/^\s*\d+\S*\s+/, '').trim() || 'Main St';
      assert.ok(lanes.some(([who, name]) => who === `house ${plan.households.indexOf(h)}` && name === named), `the lane of ${h.label} says ${named}: ${JSON.stringify(lanes)}`);
    }
    // A house at another street's address has that street's name on its lane.
    await change(app, { op: 'state', subject: 'Dax', property: 'hasAddress', value: '5 Oak Lane' });
    await page.until(`[...document.querySelectorAll('.lane-sign text')].some((t) => t.textContent === 'Oak Lane')`, 'a lane named Oak Lane');
    assert.ok(new Set(await page.run(`[...document.querySelectorAll('.lane-sign text')].map((t) => t.textContent)`)).size >= 2, 'the street names differ where the addresses do');
    await page.shot('/private/tmp/claude-502/s/320288506669/scratchpad/g4/lanes.png', { width: 1300, height: 900 });
  } finally { await page.close(); app.stop(); }
});

// Owner, 2026-12-19: "People linked to any building should walk there during the day" ("Why are you working on the streets before asterisk is walking to work?").
test('somebody linked to a building walks there by day, on foot, and is home at night', { timeout: 5 * 60 * 1000 }, async () => {
  const app = await startApp({ engine: 'typescript', port: PORT + 2 });
  const page = await openPage(`http://127.0.0.1:${PORT + 2}/v2/street/`);
  try {
    await page.size(1500, 1100);
    await change(app, { op: 'join', label: 'Annex' }, { op: 'state', subject: 'Annex', property: 'isA', object: 'Building' }, { op: 'state', subject: 'Otto', property: 'isFriendOf', object: 'Annex' });
    await page.until(`street.plan().structures.find((s) => s.id === 'Annex')?.workers?.includes('Otto')`, 'Otto is linked to the Annex');
    const at = (t) => page.run(`(() => { street.jump(${t}); const w = street.where('Otto', ${t}); return [w.mode, Math.round(w.x), Math.round(w.y)]; })()`);
    assert.equal((await at(0.02))[0], 'home', 'at night he is at home');
    const day = await page.run(`(() => { const out = []; for (let t = 0.2; t < 0.7; t += 0.02) out.push(street.where('Otto', t).mode); return out; })()`);
    assert.ok(day.includes('walk') && day.includes('school'), 'by day he walks, and is at the building: ' + day.join());
    assert.ok(!day.includes('ride'), 'on foot, never on a bus');
    const there = await page.run(`(() => { for (let t = 0.2; t < 0.7; t += 0.02) { const w = street.where('Otto', t); if (w.mode === 'school') return [w.x, street.layout().buildings.find((b) => b.id === 'Annex').cx]; } })()`);
    assert.ok(Math.abs(there[0] - there[1]) < 120, 'at the Annex: ' + JSON.stringify(there));
    // ... and goes INSIDE for the day, as a student goes into school (owner, 2026-12-19: "People who go to the building need to go inside during the day"): behind the wall, shown at a window.
    const clip = await page.run(`(async () => { let at = 0.45; for (let t = 0.2; t < 0.7; t += 0.01) if (street.where('Otto', t).mode === 'school') { at = t; break; } street.setTime(at + 0.01); await new Promise((r) => setTimeout(r, 3000)); const g = document.querySelector('[data-person="Otto"]'); const wrap = g && g.parentElement; return wrap ? wrap.getAttribute('clip-path') : null; })()`);
    assert.match(String(clip), /url\(#in-/, 'he is inside the building, clipped to its windows and door: ' + clip);
  } finally { await page.close(); app.stop(); }
});
