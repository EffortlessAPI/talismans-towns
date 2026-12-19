// A build made while the app runs must not stop it, and must not leave it answering errors.
//
// A build's last step drops the project's database and loads it again, and its steps write the generated TypeScript again.
// On 2026-12-18 each of the day's builds did two things to the owner's running app, which nobody saw until one was watched:
//
// - it CRASHED the app: the sign-in's own connections to the database (app/server.js, the pool handed to the sign-in seed)
//   had nobody listening for an error, so the database's "terminating connection due to administrator command" on an idle
//   connection ended the process;
// - an app that lived through it answered "Cannot use import statement outside a module" to every request that needed the
//   TypeScript engine: the sources a build wrote again are compiled and imported from a copy of their own (Node keeps a
//   module for good by its address), and the copy had no package.json to say its files are ES modules.
//
// Run: node --test testing/app/survives-a-build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { PROJECT, startApp, tempDir } from '../her-app/lib.mjs';
import { createEngines } from '../../app/lib/engines.mjs';
import { Workspace } from '../../app/lib/workspace.mjs';

test('the app lives through its database connections being ended, as a build\'s database step ends them', async () => {
  const port = 43877;
  const app = await startApp({ port, env: { RUN_AS: '' } });                 // the site as people use it: with the door, so the sign-in holds connections
  try {
    const base = `http://127.0.0.1:${port}`;
    const signedIn = await fetch(`${base}/api/auth/simulated/sign-in`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'admin@towns.test' }) });
    assert.equal(signedIn.status, 200, 'somebody signs in: the sign-in has used the database');
    const name = new URL(app.databaseUrl).pathname.slice(1);
    execFileSync('psql', ['-X', '-q', '-At', '-d', 'postgres', '-c', `SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = '${name}' AND pid <> pg_backend_pid()`]);
    await new Promise((r) => setTimeout(r, 1500));
    const health = await fetch(`${base}/api/health`).then((r) => r.status, (e) => e.message);
    assert.equal(health, 200, `the app still answers (its log ends: ${app.log().split('\n').filter(Boolean).slice(-3).join(' | ').slice(0, 300)})`);
  } finally { app.stop(); }
});

test('the TypeScript engine takes in sources a build wrote again under it', { timeout: 5 * 60 * 1000 }, async () => {
  // A project folder of this test's own: the generated TypeScript as built, with the project's compiler.
  const dir = tempDir('towns-engine-reload-'), from = path.join(PROJECT, 'effortless-typescript'), to = path.join(dir, 'effortless-typescript');
  fs.mkdirSync(to);
  for (const f of fs.readdirSync(from)) if (f !== 'node_modules') fs.cpSync(path.join(from, f), path.join(to, f), { recursive: true });
  fs.symlinkSync(path.join(from, 'node_modules'), path.join(to, 'node_modules'));
  const hub = path.join(dir, 'effortless-rulebook.json');
  fs.copyFileSync(path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json'), hub);
  const ws = new Workspace(hub);
  const engine = createEngines({ ws, projectDir: dir, repoRoot: path.resolve(PROJECT, '../..'), databaseUrl: 'postgresql://postgres@localhost:5432/erb_no_such_database', engineRows: () => [{ EngineId: 'typescript', SortOrder: 1, IsDefault: true }] }).get('typescript');
  const before = await engine.read('Graphs', ['GraphId', 'CountOfStatedFacts']);
  assert.equal(before.length, 1);
  // A build: the same sources written again, saying one thing more. The rows change too, so the engine is asked again.
  fs.appendFileSync(path.join(to, 'erb_sdk.ts'), '\n// written again by a build\n');
  ws.touch('Graphs');
  const after = await engine.read('Graphs', ['GraphId', 'CountOfStatedFacts']);
  assert.deepEqual(after, before, 'the engine built again from the new sources answers as before');
});
