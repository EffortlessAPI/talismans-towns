// The town's graph beside a stop wears the street's markers, so every stop shows the same state as the street: a student a
// graduation cap, whoever goes to a big school a bus, a big school its BIG sign (owner, 2026-12-11: "These will be consistent
// markers so that we are always showing a consistent state, and will see those changes in real time"). Which class wears which
// badge is a column of the stored rulebook (Things.Badge, ClassDefinitions.Badge), never a class or a table named in the page.
//
// Run: node --test testing/app/graph-badges.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { change } from './town.mjs';

const badgesOf = (id) => `[...document.querySelectorAll('#graph [data-node="${id}"] .node-badge')].map((b) => b.getAttribute('data-badge')).sort()`;

for (const [engine, port] of [['typescript', 43301], ['postgres', 43303]]) {
  test(`the graph beside a stop wears the street's badges and follows the town at once (${engine})`, async () => {
    const app = await startApp({ engine, port });
    const page = await openPage(`http://127.0.0.1:${port}/v2/graph.html?frame=graph`);
    try {
      await page.size(1300, 900);
      await page.until(`document.querySelector('#graph [data-node="Donny"]')`, 'the graph');
      await app.api('POST', '/api/engine', { id: engine });        // the engine is the app's own (nothing is kept in the browser): every page follows it
      await page.run(`location.reload()`);
      await new Promise((r) => setTimeout(r, 500));
      await page.until(`document.querySelector('#graph [data-node="Donny"]') && document.querySelector('#graph [data-node="BremenElementary"]')`, 'the graph, on its engine');
      // The seed: Donny attends Bremen Elementary, so he is a student (Domain and range); one student is no big school.
      assert.deepEqual(await page.run(badgesOf('Donny')), ['student'], 'Donny is a student: a cap, and no bus yet');
      assert.deepEqual(await page.run(badgesOf('BremenElementary')), [], 'one student is no big school');
      assert.deepEqual(await page.run(badgesOf('Martin')), [], 'Martin is no student');

      await change(app, { op: 'set', values: { BigSchoolMinSize: 1 } });
      await page.until(`${badgesOf('BremenElementary')}.join() === 'big'`, 'the school wears its BIG sign once one student makes a school big', 20000);
      assert.deepEqual(await page.run(badgesOf('Donny')), ['bus', 'student'], 'and Donny the bus beside his cap');

      await change(app, { op: 'set', values: { BigSchoolMinSize: 3 } });
      await page.until(`${badgesOf('BremenElementary')}.length === 0`, 'the sign goes when the school is small again', 20000);
      assert.deepEqual(await page.run(badgesOf('Donny')), ['student'], 'and the bus with it');
    } finally { await page.close(); app.stop(); }
  });
}

// An empty building (a school nobody attends) wears EMPTY, as the street hangs an EMPTY sign on it (owner, 2026-12-11: "Just like
// we get the BIG sign, we need an EMPTY sign and badge"); the sign goes as soon as somebody attends it.
test('a school nobody attends wears an EMPTY badge beside a stop, until somebody attends it', async () => {
  const app = await startApp({ engine: 'typescript', port: 43307 });
  const page = await openPage('http://127.0.0.1:43307/v2/graph.html?frame=graph');
  const NORTH = 'NorthsideElementary';
  try {
    await page.size(1300, 900);
    await page.until(`document.querySelector('#graph [data-node="Donny"]')`, 'the graph');
    const { view } = await change(app, { op: 'join', label: 'Northside Elementary' });
    assert.equal(view.individuals.find((i) => i.label === 'Northside Elementary').id, NORTH, 'a newcomer is named for its label');
    await change(app, { op: 'state', subject: NORTH, property: 'isA', object: 'School' });
    await page.until(`${badgesOf(NORTH)}.join() === 'empty'`, 'the school nobody attends wears EMPTY', 20000);
    assert.equal(await page.run(`document.querySelector('#graph [data-node="${NORTH}"] .node-badge[data-badge="empty"] text').textContent`), 'EMPTY');
    assert.deepEqual(await page.run(badgesOf('BremenElementary')), [], 'a school Donny attends is not empty');
    await change(app, { op: 'state', subject: 'Dax', property: 'attends', object: NORTH });
    await page.until(`${badgesOf(NORTH)}.length === 0`, 'the EMPTY badge goes once Dax attends it', 20000);
  } finally { await page.close(); app.stop(); }
});
