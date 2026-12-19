// A finished export is saved through a link with a name, never by sending the page to the file's address.
//
// Owner, 2026-12-17: the Excel stop said it was downloading, and then Chrome never asked where to save and showed no download. The page was sent to the
// file's address after a wait with no click behind it (location.href), and Chrome cancelled that navigation. The OWL download already fetched the file
// and saved it through an <a download>; Excel and LinkML do the same now (saveDownload in admin-shared.js).
//
// Run: node --test testing/app/export-is-saved-by-link.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';
import { openPage } from './browser.mjs';

const PORT = 43695;
test('pressing Export to Excel on the Excel stop saves the workbook through a named link, leaves the page where it is, and leaves a link to the file that a click can use', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT });
  const page = await openPage(`http://127.0.0.1:${PORT}/v2/stop-file.html?stop=excel&frame=editor`);
  try {
    await page.size(1300, 900);
    await page.until(`document.getElementById('export') && document.getElementById('file-download') && document.getElementById('file-download').textContent.trim() === document.getElementById('export').textContent.trim() && !document.getElementById('file-download').disabled`, 'the Export button, worded by the header');
    await new Promise((r) => setTimeout(r, 3000));      // (the header wires its buttons just after it words them; a person is never that quick)
    await page.run(`(() => { window.__saved = []; window.__path = location.pathname; HTMLAnchorElement.prototype.click = function () { window.__saved.push([this.download, this.href.slice(0, 5)]); }; })()`);
    await page.run(`document.getElementById('file-download').click()`);
    await page.until(`window.__saved.length === 1 && document.querySelector('#message a.save-link')`, 'the workbook saved, and the link to it');
    const [[name, scheme]] = await page.run(`window.__saved`);
    assert.match(name, /\.xlsx$/, 'with the workbook\'s name');
    assert.equal(scheme, 'blob:', 'made from the bytes the page fetched');
    assert.equal(await page.run(`location.pathname === window.__path`), true, 'and the page did not go to the file\'s address');
    // the link a click can use: the file's name, pointing at the finished export
    const link = await page.run(`(() => { const a = document.querySelector('#message a.save-link'); return [a.textContent, a.getAttribute('href'), a.download]; })()`);
    assert.deepEqual([link[0] === link[2], link[1]], [true, '/api/town-admin/jobs/tables-export/download']);
    const got = await fetch(`http://127.0.0.1:${PORT}${link[1]}`);
    assert.equal(got.status, 200, 'and the file is there when the link is clicked');
  } finally { await page.close(); app.stop(); }
});
