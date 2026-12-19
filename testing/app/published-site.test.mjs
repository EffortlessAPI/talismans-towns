// What a published site has, and so what the app may serve.
//
// A published stage has the files that are committed, and what the build steps INSIDE the app's folder make when it is
// published (LOOPS.md: "a step ... whose folder is inside the app's folder ... the engine runs those steps by itself
// ... in every publish"). A generated file that is not committed and is written anywhere else exists on a developer's
// machine and nowhere else. On 2026-12-02 the published site answered 404 for "Documentation in 16 languages":
// rulespeak/documentation.html is 28 MB, is not committed, and its step wrote to the project root. Every other page
// answered, so nothing here had noticed.
//
// So: a build step whose output git is told to ignore writes inside app/.
//
// Run: node --test testing/app/published-site.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { committed, PROJECT } from '../her-app/lib.mjs';

const steps = JSON.parse(fs.readFileSync(committed('effortless.json'), 'utf8')).ProjectTranspilers.filter((s) => !s.IsDisabled);
const ignored = fs.readFileSync(committed('.gitignore'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));

test('a build step whose output is not committed writes inside the app\'s folder', () => {
  const outside = [];
  for (const step of steps) {
    const folder = (step.RelativePath || '').replace(/^\/|\/$/g, '');
    if (!folder) continue;
    const notCommitted = ignored.filter((entry) => entry.replace(/\/$/, '') === folder || entry.startsWith(`${folder}/`));
    if (notCommitted.length && !`${folder}/`.startsWith('app/')) outside.push(`${step.Name} writes ${notCommitted.join(', ')} into /${folder}`);
  }
  assert.deepEqual(outside, [], 'a published site would not have these files');
});

test('the documentation page is such a file, and the app serves it from its own folder', () => {
  const docs = steps.find((s) => s.Name === 'rulebooktorulespeak');
  assert.equal(docs.RelativePath, '/app/public/rulespeak');
  assert.ok(ignored.includes('app/public/rulespeak/documentation.html'), 'the 28 MB page is generated, not committed');
  // The step reads the rulebook, and only the rulebook, from where it now is.
  assert.match(docs.CommandLine, /-i \.\.\/\.\.\/\.\.\/effortless-rulebook\/effortless-rulebook\.json\b/);
  const book = JSON.parse(fs.readFileSync(committed('effortless-rulebook/effortless-rulebook.json'), 'utf8'));
  assert.equal(book.RulebookTools.data.find((t) => t.RulebookToolId === 'docs').Href, '/rulespeak/documentation.html', 'the link is the same address as before');
  assert.ok(fs.existsSync(committed('app/public/rulespeak/documentation.md')), 'the per-language Markdown is committed beside it');
});

// The town's tables are run from a folder the build writes outside the app's folder (town-tables/), so what the app reads there must be
// committed, the compiled TypeScript included: git ignores every effortless-typescript/dist/, and the tables' engine refuses to run the
// build's folder without it ("town-tables/effortless-typescript/dist/erb_sdk.js is not there: the build writes it"). Found 2026-12-18,
// before a publish: the street, the graph and the cards ask the tables for everything, so a published site would have shown none of them.
test('what the app reads of the town\'s tables is committed, the compiled engine included', () => {
  const tracked = new Set(execFileSync('git', ['ls-files', 'town-tables'], { cwd: PROJECT, encoding: 'utf8' }).split('\n').filter(Boolean));
  const needed = ['town-tables/effortless-rulebook.rulebook.json',
    'town-tables/effortless-typescript/dist/erb_sdk.js', 'town-tables/effortless-typescript/dist/erb_runtime.js',     // the TypeScript engine (lib/tables-engine.mjs)
    'town-tables/postgres-bootstrap/reset-rulebook-db.sh', 'town-tables/effortless-owl/src/manifest.json',                // the Postgres and the rules engines
    'town-tables/explainer/rulebook-explainer-dag/explainer-dag.js', 'town-tables/explainer/rulebook-explainer-dag/embedded-graph.js',   // what opens behind a concluded fact
    'town-tables/explainer/rulebook-explainer-dag/typescript/erb_sdk.ts',
    'town-tables/docker/Dockerfile', 'town-tables/edit-rulebook.sh'];                                                    // the Rulebook stop's editor
  assert.deepEqual(needed.filter((f) => !tracked.has(f)), [], 'a published site would not have these files');
});
