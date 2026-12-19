// One fixed crop for every picture (owner, 2026-12-07: "a fixed crop is fine ... we just want to drop what we don't
// use"; SLICE-PLAN.md, step 1). A portrait is a linked image (Portraits.Image, never downloaded) drawn in a circle the
// same way for everybody: as wide as the circle, from the top (SVG's xMidYMin slice, CSS's cover from the top). Until
// 2026-12-08 each Portraits row carried its own crop (Crop, Width, Height) and the individual's row three lookups of
// them, read only to place one picture.
//
// Run: node --test testing/app/portraits.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, committedHub, tempDir, townHub } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';
import { townOf, CARD, showCard } from './town.mjs';

const PORT = 43284;

test('the rulebook carries no crop of its own for a picture', () => {
  for (const file of [committedHub()]) {
    const rulebook = JSON.parse(fs.readFileSync(file, 'utf8'));
    for (const [table, value] of Object.entries(rulebook)) {
      if (!value?.schema) continue;
      for (const field of value.schema) {
        const said = `${path.basename(file)}: ${table}.${field.name}`;
        assert.ok(!['Crop', 'Width', 'Height', 'PortraitCrop', 'PortraitWidth', 'PortraitHeight'].includes(field.name), `${said} is a picture's own crop`);
      }
    }
    for (const row of rulebook.Portraits.data) assert.deepEqual(['Crop', 'Width', 'Height'].filter((k) => k in row), [], `${path.basename(file)}: Portraits ${row.PortraitId}`);
  }
});

test('her graph and the town\'s draw every picture with the one crop', async () => {
  const dir = tempDir('towns-portraits-');
  const hub = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RULEBOOK_PATH: hub } });
  try {
    for (const [address, where] of [['/index.html?frame=editor&backend=typescript', '#graph'], ['/v2/graph.html?frame=graph&backend=typescript', '#graph']]) {
      const page = await openPage(`http://127.0.0.1:${PORT}${address}`);
      try {
        await page.until(`document.querySelectorAll('${where} image').length >= 7`, `${address}: a picture for each of the seven individuals`);
        const pictures = await page.run(`[...document.querySelectorAll('${where} image')].map((i) => ({
          fit: i.getAttribute('preserveAspectRatio'), inCrop: !!i.closest('svg[viewBox]:not(#graph)'), width: i.getAttribute('width'), height: i.getAttribute('height') }))`);
        for (const p of pictures) {
          assert.equal(p.fit, 'xMidYMin slice', `${address}: the one crop`);
          assert.equal(p.inCrop, false, `${address}: no crop box of a picture's own`);
          assert.equal(p.width, p.height, `${address}: the picture fills the circle's square`);
        }
      } finally {
        await page.close();
      }
    }
  } finally {
    app.stop();
  }
});

// A portrait is changed from the person's card (owner, 2026-12-12: "We should be able to change the portrait from the edit profile
// page"): pick another of the portraits there are, or give the address of an image (linked, never downloaded: the Portraits row says
// whose it is). Both are edits of the town's rows, so they reach her ontology (Things.Portrait, Portraits) like any other edit.
test('a portrait is changed from the person\'s card: another portrait, or the address of an image', async () => {
  const dir = tempDir('towns-portrait-card-');
  const hub = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), hub);
  const app = await startApp({ engine: 'typescript', port: PORT + 100, env: { RULEBOOK_PATH: hub } });
  const base = `http://127.0.0.1:${PORT + 100}`;
  const image = (who) => townOf(app).then((v) => v.individuals.find((r) => r.id === who).image);
  try {
    const page = await openPage(`${base}${CARD}`);
    try {
      await showCard(page, 'Dax');
      await page.until(`!!document.querySelector('.person[data-id="Dax"] form[data-portrait]')`, 'Dax\'s card has the portrait form');
      const otto = await image('Otto');
      // Another portrait, from the ones there are.
      await page.run(`document.querySelector('.person[data-id="Dax"] button[data-portrait-pick="Otto"]').click()`);
      await page.until(`document.querySelector('.person[data-id="Dax"] .avatar img')?.getAttribute('src') === ${JSON.stringify(otto)}`, 'Dax wears Otto\'s portrait');
      assert.equal(await image('Dax'), otto, 'and the town says so');
      // The address of an image.
      const mine = 'https://example.org/dax.png';
      await page.run(`(() => { const f = document.querySelector('.person[data-id="Dax"] form[data-portrait]'); f.querySelector('input[type="text"]').value = ${JSON.stringify(mine)}; f.requestSubmit(); })()`);
      await page.until(`document.querySelector('.person[data-id="Dax"] .avatar img')?.getAttribute('src') === ${JSON.stringify(mine)}`, 'Dax wears the image at that address');
      assert.equal(await image('Dax'), mine, 'the town says so');
      assert.equal(await image('Otto'), otto, 'and nobody else changed');
      // Her ontology has it: the same facts in both.
      const rows = async (t) => (await app.api('GET', `/api/town-admin/tables/${t}`)).rows;
      const portrait = (await rows('Things')).find((r) => r.ThingId === 'Dax').Portrait;
      assert.ok(portrait, 'Dax has a portrait in the ontology');
      assert.equal((await rows('Portraits')).find((r) => r.PortraitId === portrait).Image, mine, 'a row of its Portraits, whose image is the one given');
      // An address that is no address is refused, in words, and changes nothing.
      await page.run(`(() => { const f = document.querySelector('.person[data-id="Dax"] form[data-portrait]'); f.querySelector('input[type="text"]').value = 'not an address'; f.requestSubmit(); })()`);
      await page.until(`!!document.querySelector('#message.error, #message[data-error]') || /address/i.test(document.querySelector('#message')?.textContent || '')`, 'an address that is none is refused');
      assert.equal(await image('Dax'), mine, 'and nothing changed');
    } finally {
      await page.close();
    }
  } finally {
    app.stop();
  }
});

// 2026-12-12: the page files are read from disk at every visit, but the app reads its rulebook once, when it starts. A page made after
// the app started asks for words the running app never had, and the owner saw only 'The SDLAF rulebook has no page text "portrait-title"'
// and a profile editor that did nothing. The page says what to do.
test('a page newer than the app that serves it says the app has to be started again', async () => {
  const dir = tempDir('towns-stale-');
  const hub = path.join(dir, path.basename(townHub()));
  const rulebook = JSON.parse(fs.readFileSync(townHub(), 'utf8'));
  rulebook.TownTexts.data = rulebook.TownTexts.data.filter((r) => r.TownTextId !== 'title');           // (the words of the pages that show the town)
  fs.writeFileSync(hub, JSON.stringify(rulebook));
  const app = await startApp({ engine: 'typescript', port: PORT + 101, env: { RULEBOOK_PATH: hub } });
  const page = await openPage(`http://127.0.0.1:${PORT + 101}/v2/graph.html?frame=graph&backend=typescript`);
  try {
    await page.until(`document.getElementById('message').textContent.includes('"title"')`, 'the missing text is said');
    const said = await page.run(`document.getElementById('message').textContent`);
    assert.ok(/started before this page was made, so stop it and start it again \(\.\/start\.sh\)/.test(said), 'and it says what to do');
  } finally { await page.close(); app.stop(); }
});
