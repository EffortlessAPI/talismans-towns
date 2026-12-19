// A file an app made for a person to download is that app's own until they have it.
//
// Owner, 2026-12-17: "It SAYS that it has downloaded the excel doc - but there's never actually a file to download." Every app started from this folder
// (the owner's on 43210, the Loops preview, each app a test starts) kept its exports in one folder, .run/<kind>, and each export began by emptying it.
// Tests that export were running: the owner's workbook was made, the page said so, and before the browser asked for it another app's export had
// emptied the folder. Now each running app has a folder of its own for what it makes (.run/<its port>/).
//
// Run: node --test testing/app/exports-are-each-apps-own.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const done = async (app, kind) => {
  for (let i = 0; i < 120; i++) { const job = await app.api('GET', `/api/town-admin/jobs/${kind}`); if (!job.running) { assert.equal(job.ok, true, job.error); return job; } await new Promise((r) => setTimeout(r, 500)); }
  throw new Error(`${kind} never finished`);
};

test('a workbook one app exported is still there to download after another app, started from the same folder, exports its own', async () => {
  const mine = await startApp({ engine: 'typescript', port: 43696 }), other = await startApp({ engine: 'typescript', port: 43697 });
  try {
    await mine.api('POST', '/api/town-admin/jobs/tables-export');
    const job = await done(mine, 'tables-export');
    // another app begins the same kind of export before the first one's workbook has been asked for
    await other.api('POST', '/api/town-admin/jobs/tables-export');
    const now = await fetch('http://127.0.0.1:43696/api/town-admin/jobs/tables-export/download');
    assert.equal(now.status, 200, 'the first app\'s workbook is still there while the other one exports');
    assert.equal((await now.arrayBuffer()).byteLength, job.result.bytes, 'and it is the workbook that app made');
    await done(other, 'tables-export');
    const later = await fetch('http://127.0.0.1:43696/api/town-admin/jobs/tables-export/download');
    assert.deepEqual([later.status, (await later.arrayBuffer()).byteLength], [200, job.result.bytes], 'and after the other one has finished');
  } finally { mine.stop(); other.stop(); }
});
