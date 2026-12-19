// A look at how things stand (GET /api/town-admin/changes, which every page's header asks every few seconds, three frames to a
// stop) asks several times whether the rulebook file was saved from outside, by the hash of its text. The file is 5 MB: read and
// hashed anew each time, a poll cost the server's one thread 100 to 250 ms, and on 2026-12-18 the polls of one stop page queued
// to 1.2-1.75 s each, so a dropped link's menu came seconds late. The file is read again only when the file system says it was
// written again (lib/hub.mjs hashOnDisk).
//
// Run: node --test testing/app/poll-reads-file-once.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tempDir } from '../her-app/lib.mjs';
import { hashOnDisk } from '../../app/lib/hub.mjs';

test('the hash of a file on disk is computed again only when the file was written again', () => {
  const file = path.join(tempDir('towns-hash-'), 'rulebook.json');
  fs.writeFileSync(file, '{"a": 1}');
  const read = fs.readFileSync;
  let reads = 0;
  fs.readFileSync = (...args) => { if (args[0] === file) reads += 1; return read(...args); };
  try {
    const first = hashOnDisk(file);
    for (let i = 0; i < 20; i++) assert.equal(hashOnDisk(file), first);
    assert.equal(reads, 1, 'twenty-one askings of a file that stood still read it once');
    fs.writeFileSync(file, '{"a": 2}');                  // the same length, a moment later: the file system says it was written
    const second = hashOnDisk(file);
    assert.notEqual(second, first, 'a file written again is hashed again, whatever its size');
    assert.equal(reads, 2);
    fs.writeFileSync(file, '{"a": 1}');
    assert.equal(hashOnDisk(file), first, 'and written back, it says what it said');
  } finally { fs.readFileSync = read; }
});
