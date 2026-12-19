// A page is read from disk at every visit but a running app holds its rulebooks as they were when it started, so a page made after the app started asked for
// words the app never had and stopped at 'no page text "..."' (owner, 2026-12-13, three times in one day). The words a running app lacks are taken from the
// rulebook file, read again when it changes; the words it has are never replaced.
//
// Run: node --test testing/app/words-from-file.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { startApp, tempDir, townHub } from '../her-app/lib.mjs';

test('a word the rulebook file has and the running app lacks reaches the page without a restart; the words the app has stay', async () => {
  const dir = tempDir('towns-words-');
  const hub = path.join(dir, path.basename(townHub()));
  fs.copyFileSync(townHub(), hub);
  const app = await startApp({ engine: 'typescript', port: 43393, env: { RULEBOOK_PATH: hub } });
  try {
    // The reader has unsaved changes, so the app does not take a changed file in (it never takes one over unsaved changes): the case in which it stays as it started.
    await app.api('POST', '/api/town/edit', { ops: [{ op: 'set', values: { BigSchoolMinSize: 4 } }] });
    const before = (await app.api('GET', '/api/town')).texts;
    assert.equal(before['zz-new-word'], undefined, 'the running app has no such word');
    // The page is made later: its word is in the file (the words of the pages that show the town are its TownTexts rows), and the app is not started again.
    const file = JSON.parse(fs.readFileSync(hub, 'utf8'));
    file.TownTexts.data.push({ TownTextId: 'zz-new-word', Text: 'a word made after the app started', Name: 'zz-new-word' });
    const first = file.TownTexts.data[0];
    file.TownTexts.data[0] = { ...first, Text: `${first.Text} (changed in the file)` };
    fs.writeFileSync(hub, JSON.stringify(file));
    const after = (await app.api('GET', '/api/town')).texts;
    assert.equal(after['zz-new-word'], 'a word made after the app started', 'its word is on the page');
    assert.equal(after[first.TownTextId], before[first.TownTextId], 'and a word the app already had is as the app has it');
  } finally { app.stop(); }
});
