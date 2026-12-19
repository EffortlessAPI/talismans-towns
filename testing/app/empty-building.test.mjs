// "Empty building" (owner, 2026-12-10): a school nobody attends is an empty building, a class the town works out from what is stated
// (a row of ClassDefinitions: a School, at most 0 that attend it, counted over the facts in hand; never stated), shown beside School
// on its card. It follows the students, on every engine.
//
// Run: node --test testing/app/empty-building.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { townOf, change, are, CARD, showCard } from './town.mjs';

const NORTH = 'NorthsideElementary', SPE = 'BremenElementary';
const empty = async (app) => are(await townOf(app), 'EmptyBuilding');
const aSchoolJoins = (app) => change(app, { op: 'join', label: 'Northside Elementary' }, { op: 'state', subject: NORTH, property: 'isA', object: 'School' });

for (const engine of ['typescript', 'postgres', 'owl']) {
  test(`${engine}: a school nobody attends is an empty building, and is not once somebody does`, async () => {
    const app = await startApp({ engine, port: 43271 });
    try {
      await app.api('POST', '/api/scenarios/all/run', {});
      await change(app, { op: 'rule', rule: 'domain', on: true });
      await aSchoolJoins(app);
      const before = await empty(app);
      assert.ok(before.includes(NORTH), 'a school with no students is an empty building');
      assert.ok(!before.includes(SPE), 'a school Donny attends is not');
      assert.ok(!before.includes('Dax'), 'and a person never is');
      await change(app, { op: 'state', subject: 'Dax', property: 'attends', object: NORTH });
      assert.ok(!(await empty(app)).includes(NORTH), 'with a student it is a school like any other');
    } finally { app.stop(); }
  });
}

test('the card says it beside School, and the chip goes when somebody attends', async () => {
  const { openPage } = await import('./browser.mjs');
  const app = await startApp({ engine: 'typescript', port: 43272 });
  const page = await openPage(`http://127.0.0.1:43272${CARD}`);
  const card = `(document.querySelector('#person-pop .person[data-id="${NORTH}"]')?.textContent || '')`;
  try {
    await aSchoolJoins(app);
    await showCard(page, NORTH);
    await page.until(`${card}.includes('Empty building')`, 'the chip');
    assert.match(await page.run(card), /School.*Empty building|Empty building.*School/s);
    await change(app, { op: 'state', subject: 'Dax', property: 'attends', object: NORTH });
    await page.run(`window.postMessage({ type: 'erb-look', force: true }, location.origin); true`);
    await page.until(`document.querySelector('#person-pop .person[data-id="${NORTH}"]') && !${card}.includes('Empty building')`, 'the chip gone');
  } finally { await page.close(); app.stop(); }
});
