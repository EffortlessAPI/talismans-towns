// The size that makes a school big is a setting of the Big school class, and is there only while that class is on.
//
// Owner, 2026-12-17: "The big school size should be turned off until attendance is enabled - and it should be at the bottom of the dialog - so that
// toggling that setting on/off doesn't move the setting itself. So the dialog box will get simpler until the big school specifically is enabled. That's
// the only time we need the setting for what makes something a 'big school'." Until this date the graph's gear led with "A big school has at least 2
// students" whatever was ticked, an empty town's included.
//
// Which class a setting belongs to is a row (the town model's PickLinks: Big school reads the setting), never a name in the page.
//
// Run: node --test testing/app/big-school-setting.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43291;
const copy = () => { const dir = tempDir('towns-big-setting-'), file = path.join(dir, path.basename(townHub())); fs.copyFileSync(townHub(), file); return file; };

test('the gear shows the big school\'s size only while Big school is on, at the foot of the box, so ticking it moves nothing above it', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: copy() } });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/graph.html?frame=graph&backend=typescript`);
  const setting = `document.querySelector('#props-pop .town-setting')`;
  const big = `document.querySelector('#props-pop input[data-prop-pick="class:BigSchool"]')`;
  // how far down its box each tick box is (a tick box that is ticked is drawn a little wider, so only its line is held)
  const places = () => page.run(`(() => { const box = document.getElementById('props-pop').getBoundingClientRect(); return [...document.querySelectorAll('#props-pop .props-chip')].map((c) => [c.textContent.trim(), Math.round(c.getBoundingClientRect().top - box.top)]); })()`);
  const below = `(() => { const s = ${setting}.getBoundingClientRect().top; return [...document.querySelectorAll('#props-pop .props-chip, #props-pop h3')].every((c) => c.getBoundingClientRect().bottom <= s + 1); })()`;
  try {
    await page.size(1300, 1000);
    await app.api('POST', '/api/town/reset/empty-town');
    await page.run(`location.reload()`);
    await page.until(`document.getElementById('props-open') && document.querySelectorAll('#props-pop input[data-prop]').length > 5`, 'the gear');
    await page.run(`document.getElementById('props-open').click()`);
    await page.until(`!document.getElementById('props-pop').hidden && ${big}`, 'the gear open');
    assert.equal(await page.run(`${big}.checked`), false, 'an empty town has no Big school');
    assert.equal(await page.run(`${setting}`), null, 'so the box does not ask how many students make one');
    const before = await places();

    await page.run(`${big}.click()`);
    await page.until(`${big}.checked && ${setting}`, 'Big school ticked: its size is asked');
    assert.equal(await page.run(`${setting} === document.getElementById('props-pop').lastElementChild`), true, 'at the foot of the box');
    assert.equal(await page.run(below), true, 'under every tick box');
    assert.deepEqual(await places(), before, 'and no tick box moved down or up');
    assert.equal(await page.run(`document.querySelectorAll('#props-pop .town-setting .town-num').length`), 5, 'the numbers 1 to 5');

    await page.run(`${big}.click()`);
    await page.until(`!${big}.checked && !${setting}`, 'unticked: the size is gone again');
    assert.deepEqual(await places(), before);
  } finally { await page.close(); app.stop(); }
});
