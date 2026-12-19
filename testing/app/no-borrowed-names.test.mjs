// Nothing kept in this repository names or links to somebody else's town.
//
// Owner, 2026-12-17: "ZERO references to any trademark IP in the public repo". The project began as a rebuild of an explainer whose example is the cast
// of a television show, and for three weeks that show's name, its people's names and links to pictures of them were in rows, tests, page words, folder
// names and screenshots. They went on 2026-12-17: the tests' town has the default town's people, every term is in this project's own namespace, portraits
// are drawn by the app. This test is what keeps them out: it reads every file git tracks.
//
// What it cannot read is a picture: a screenshot that shows somebody else's characters is never committed (CLAUDE.md), and nothing checks that but a person.
//
// STILL_LIVE are names of things OUTSIDE this repository that still carry the old name. Each is renamed where it lives first, with the owner's yes, and
// then taken off this list. HELD_ELSEWHERE are folders this repository does not write: they change where they are made.
//
//   node --test testing/app/no-borrowed-names.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT } from '../her-app/lib.mjs';

const STILL_LIVE = [
  'effortless-loops-talismans-southpark-ontology',   // the branch Effortless Loops works on
  'talismans-southpark-ontology',                    // the Control Plane GVC, the effortlessapi.com project, the project's folder inside the engine's image
  'talismans-southpark',                             // the sign-in tenant on magiclink.effortlessapi.com
  'southpark-town-copies',                           // the service account that starts a person's engine
  'southpark-town-copy',                             // the engine's image
];
const HELD_ELSEWHERE = [
  ['migrations/', 'what was run on the live stage\'s database: a record, changed only with that database'],
  ['town-copy/', 'the engine\'s image: its own folders and names, published with the owner\'s yes'],
  ['app/platform/', 'the platform\'s own files, copied here: changed in the platform'],
  ['server/magic-links/', 'the sign-in seed: never edited here'],
];
const NAMES = /south[ _-]?park|fandom|wikia\.|broflovski|cartman|mccormick|stotch/i;
const NOT_TEXT = /\.(png|jpe?g|gif|ico|xlsx|woff2?|mp4|zip|pdf)$/i;

test('no file git tracks names somebody else\'s town, its people or their pictures', () => {
  const files = execFileSync('git', ['ls-files', '-z'], { cwd: PROJECT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 }).split('\0').filter(Boolean);
  const found = [];
  for (const file of files) {
    if (NOT_TEXT.test(file) || HELD_ELSEWHERE.some(([folder]) => file.startsWith(folder)) || file === 'testing/app/no-borrowed-names.test.mjs') continue;
    const full = path.join(PROJECT, file);
    if (!fs.existsSync(full)) continue;                                  // removed and not yet committed
    let text = fs.readFileSync(full, 'utf8');
    for (const name of STILL_LIVE) text = text.split(name).join('');
    const at = NAMES.exec(file.split('/').map((part) => STILL_LIVE.reduce((p, name) => p.split(name).join(''), part)).join('/')) ? `its own name` : null;
    const hit = NAMES.exec(text);
    if (at || hit) found.push(`${file}: ${at || JSON.stringify(text.slice(Math.max(0, hit.index - 40), hit.index + 50).replace(/\s+/g, ' '))}`);
  }
  assert.deepEqual(found.slice(0, 40), [], `${found.length} file(s) name somebody else's town`);
});
