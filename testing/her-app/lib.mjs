// Shared by the tests that compare this project with Jessica Talisman's live page:
// her page (downloaded and run), this project's app (its real server, on its own
// test database), and a seeded random generator.
import vm from 'node:vm';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { layTown } from '../../app/lib/laytown.mjs';

export const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SLUG = path.basename(PROJECT);
// The tests never touch the database the running app uses: they keep their own.
const TEST_DB = `erb_${SLUG.replace(/-/g, '_')}_test`;
export const TEST_DATABASE_URL = `postgresql://postgres@localhost:5432/${TEST_DB}`;

// ------------------------------------------------------------------ this project's app
const psql = (db, q) => execFileSync('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', q], { encoding: 'utf8' }).trim();
// The test database, loaded from the current build (reloaded when the build's SQL changes). No app
// runs on it: it is what each app's own database is made from (freshDatabase).
export const ensureTestDatabase = () => ensureBuildDatabase(TEST_DB, PROJECT);
// A database loaded from a project's build (dir/postgres-bootstrap), made again only when the build's SQL changed.
function ensureBuildDatabase(db, dir) {
  const sql = ['01-drop-and-create-tables.sql', '02-create-functions.sql', '03-create-views.sql']
    .map((f) => fs.readFileSync(path.join(dir, 'postgres-bootstrap', f), 'utf8')).join('\n');
  const stamp = `build:${crypto.createHash('sha256').update(sql).digest('hex').slice(0, 16)}`;
  const exists = psql('postgres', `SELECT 1 FROM pg_database WHERE datname = '${db}'`) === '1';
  const loaded = exists && psql('postgres', `SELECT shobj_description(oid, 'pg_database') FROM pg_database WHERE datname = '${db}'`) === stamp;
  if (loaded) return;
  console.log(`(loading the test database ${db} from this build)`);
  if (exists) psql('postgres', `DROP DATABASE ${db} WITH (FORCE)`);
  execFileSync('createdb', [db]);
  execFileSync('bash', [path.join(dir, 'postgres-bootstrap', 'reset-rulebook-db.sh'), `postgresql://postgres@localhost:5432/${db}`], { cwd: dir, stdio: 'ignore' });
  psql('postgres', `COMMENT ON DATABASE ${db} IS '${stamp}'`);
}

// A database as the build loads it from the rulebook file, made again under this name (a copy of the
// test database, which takes a quarter of a second). Each app a test starts runs on one of its own:
// the app keeps its versions there (the RulebookVersions table), so two apps on one database would
// number each other's Saves. Returns its address.
// Each such database is dropped when the test's process ends (test-databases.test.mjs: 170 were left on 2026-12-17), unless the
// test says `keep` (a copy of the site that outlives the process that started it: copy-as-process/stop-copy.mjs drops it).
const testDatabases = new Set();
process.on('exit', () => {
  for (const db of testDatabases) {
    try { psql('postgres', `DROP DATABASE IF EXISTS ${db} WITH (FORCE)`); } catch (e) { console.error(`The test database ${db} could not be dropped: ${e.message}`); }
  }
});
const made = (name, keep) => { if (!keep) testDatabases.add(name); return name; };
export function freshDatabase(name, { keep = false } = {}) {
  made(name, keep);
  ensureTestDatabase();
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', ['-T', TEST_DB, name]);
  return `postgresql://postgres@localhost:5432/${name}`;
}
// The same database made again the slow way, as a build's database step does it (scripts/erb_project.py
// reset_db): dropped, created and loaded by the build's reset script. Its tables are new tables (a copy of
// the test database keeps the test database's table ids, which is how the Postgres engine tells a reload).
export function loadDatabase(name) {
  made(name, false);
  psql('postgres', `DROP DATABASE IF EXISTS ${name} WITH (FORCE)`);
  execFileSync('createdb', [name]);
  const url = `postgresql://postgres@localhost:5432/${name}`;
  execFileSync('bash', [path.join(PROJECT, 'postgres-bootstrap', 'reset-rulebook-db.sh'), url], { cwd: PROJECT, stdio: 'ignore' });
  return url;
}

// The app's real server on a test port, and a client that sends every request to one engine.
// A test's app needs its port to itself. When another process holds it (a second test run, a copy
// of the app started by hand), the test's app cannot listen and the test would go on talking to the
// other one: on 2026-11-29 the Excel round trip failed with "An export is already running" in a
// fresh app that was not the test's. Said here, before anything starts.
async function portFree(port) {
  // Anything that takes a connection there holds it (a listener on 127.0.0.1 and one on every address alike).
  // The app of the test before, stopped a moment ago, may still be on its way out: it gets 5 s.
  const taken = () => new Promise((resolve) => {
    const probe = net.connect({ port, host: '127.0.0.1' });
    probe.once('connect', () => { probe.destroy(); resolve(true); });
    probe.once('error', () => resolve(false));
  });
  for (let i = 0; i < 25 && await taken(); i++) await new Promise((r) => setTimeout(r, 200));
  if (await taken()) throw new Error(`Port ${port} is already in use by another process (another test run, or a copy of the app): stop it, then run the test again`);
}

export async function startApp({ port = 43298, engine, env = {} }) {
  await portFree(port);
  // The app's own database, as the build loads it (one per port, made again each time), unless the test names one.
  const databaseUrl = env.DATABASE_URL || freshDatabase(`${TEST_DB}_${port}`);
  const base = `http://127.0.0.1:${port}`;
  // The app runs on a copy of the tests' own town (townHub) unless the test names a rulebook: never on the project's own file.
  const rulebook = env.RULEBOOK_PATH ? {} : { RULEBOOK_PATH: copyOf(townHub()) };
  const server = spawn('node', ['server.js'], { cwd: path.join(PROJECT, 'app'), env: { ...process.env, PORT: String(port), TABLES_EDITOR_PG_PORT: '1', TABLES_EDITOR_UI_PORT: '1', ...rulebook, ...(env.RUN_AS === undefined && !env.TOWN_COPY_START ? { RUN_AS: 'engine' } : {}), ...env, DATABASE_URL: databaseUrl }, stdio: ['ignore', 'pipe', 'pipe'] });
  let log = '';
  server.stdout.on('data', (d) => { log += d; });
  server.stderr.on('data', (d) => { log += d; });
  const api = async (method, url, body) => {
    const r = await fetch(base + url, { method, headers: { 'content-type': 'application/json', ...(engine ? { 'X-ERB-Backend': engine } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const j = await r.json();
    if (!r.ok) throw new Error(`${method} ${url}: ${j.error}`);
    return j;
  };
  for (let i = 0; ; i++) {
    // An app that has exited is not the one answering (it lost its port after the check above).
    if (server.exitCode !== null) throw new Error(`The app exited (${server.exitCode}) before it answered:\n${log}`);
    try { await api('GET', '/api/health'); break; } catch (e) {
      if (i > 60) { server.kill(); throw new Error(`The app did not start:\n${log}`); }
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  const health = await api('GET', '/api/health');
  const mine = engine && health.engines.find((e) => e.id === engine);
  if (engine && !mine) { server.kill(); throw new Error(`The app has no engine ${engine}; it has ${health.engines.map((e) => e.id).join(', ')}`); }
  if (mine && !mine.ok) { server.kill(); throw new Error(`Engine ${engine} is not available: ${mine.reason}`); }
  return { api, stop: () => server.kill(), log: () => log, engines: health.engines, databaseUrl };
}

// The tests' own town has every rule on. A test of what one rule concludes by itself switches them all off first, the way a reader does on the
// page (her five in rules, this rebuild's in addedRules): it never assumes version 1 starts with them off.
export async function everyRuleOff(api) {
  const page = await api('GET', '/api/page');
  for (const r of [...page.rules, ...page.addedRules]) if (r.is_enabled) await api('POST', `/api/rules/${encodeURIComponent(r.rule_id)}/switch`, { on: false });
  const still = await api('GET', '/api/page');
  const left = [...still.rules, ...still.addedRules].filter((r) => r.is_enabled).map((r) => r.rule_id);
  if (left.length) throw new Error(`Every rule was switched off and ${left.join(', ')} still on`);
}

// Her page as it opens, in the tests' own town: her own Reset button (the reset-original scenario), which switches her ten facts on, keeps the
// town's own facts listed and switched off, and switches every rule off. For a test written of her opening state (three child links from the
// Inverse rule, two mirrored links from the Symmetric one): until 2026-12-13 that state was version 1 itself. It is left unsaved, as her button leaves it.
export const herOpening = (api) => api('POST', '/api/scenarios/reset-original/run');

// ------------------------------------------------------------------ a seeded random generator
export function seeded(seed) {
  let state = seed >>> 0;
  const random = () => ((state = (state * 1664525 + 1013904223) >>> 0) / 4294967296);
  return { random, pick: (a) => a[Math.floor(random() * a.length)] };
}

// ------------------------------------------------------------------ the rulebooks as the repo commits them
// What a test starts from: the file at git's HEAD, written once to a temporary file. Never the
// project's own file, which holds whatever was last saved in the running app (2026-11-28: a Save
// of the owner's test town, Milo and Liam among them, failed nine tests that read it).
const committedFiles = {};
// A temporary folder for a test, removed when the test's process ends. Every test folder is made here: until
// 2026-12-02 each file made its own with fs.mkdtempSync and none was ever removed, and 2,486 of them (1.8 GB)
// filled the disk (testing/app/temp-folders.test.mjs).
const tempDirs = [];
process.on('exit', () => { for (const dir of tempDirs) fs.rmSync(dir, { recursive: true, force: true, maxRetries: 3 }); });
export function tempDir(prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

export function committed(relative) {
  if (!committedFiles[relative]) {
    const text = execFileSync('git', ['show', `HEAD:./${relative}`], { cwd: PROJECT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    const file = path.join(tempDir('towns-committed-'), path.basename(relative));
    fs.writeFileSync(file, text);
    committedFiles[relative] = file;
  }
  return committedFiles[relative];
}
const HUB_RULEBOOK = 'effortless-rulebook/effortless-rulebook.json';
// The committed rulebook file itself: version 1 as it is today. Only for a test that is ABOUT the committed files (the README's counts, the files being
// level, what is published). A test of how the app behaves starts from townHub().
export const committedHub = () => committed(HUB_RULEBOOK);
// The town the tests start from (owner, 2026-12-14, after making a six-person town the new version 1: thirty tests that expected Otto failed). Version 1
// is whatever town was last made the starting point, and it will change again; what a test checks is how the app behaves on a town it knows. So the tests
// have a town of their own, testing/fixtures/full-town.json (her eight individuals and two schools' worth of facts, every rule on: version 1 as it was
// until that day), laid over the COMMITTED build's rulebook files by the app's own layTown (the fields, the words and the pages are today's; a field added
// since keeps the build's value). Made once for a test's process.
let town = null;
export function fullTown() {
  if (!town) {
    const dir = tempDir('towns-town-');
    const hub = path.join(dir, path.basename(HUB_RULEBOOK));
    fs.copyFileSync(committed(HUB_RULEBOOK), hub);
    layTown({ hubPath: hub, town: JSON.parse(fs.readFileSync(path.join(PROJECT, 'testing', 'fixtures', 'full-town.json'), 'utf8')) });
    town = { hub };
  }
  return town;
}
export const townHub = () => fullTown().hub;
// The concept form of the tests' town, as the file the app writes for it (Make v1, and "write the concept file"). There is no committed one: the
// committed concept file is the concept form of the committed version 1, and beside the tests' town it is a file that "already said something other
// than the rulebook when this app started". The concept form is made from computed values, so the app itself makes it: an app on the tests' town is
// asked for its concept rulebook (GET /api/concepts/rulebook.json, the text writeConceptFile writes). Made once for a test's process.
let townConceptFile = null;
export async function townConcepts() {
  if (!townConceptFile) {
    const port = 43261, engine = 'typescript';
    const app = await startApp({ engine, port });
    try {
      const res = await fetch(`http://127.0.0.1:${port}/api/concepts/rulebook.json`, { headers: { 'X-ERB-Backend': engine } });
      const text = await res.text();
      if (!res.ok) throw new Error(`The concept form of the tests' town could not be made: ${text}`);
      if (!JSON.parse(text).Things?.data?.length) throw new Error('The concept form of the tests\' town has no individuals');
      const file = path.join(tempDir('towns-town-concepts-'), 'talismans-towns-concepts.json');
      fs.writeFileSync(file, text);
      townConceptFile = file;
    } finally { app.stop(); }
  }
  return townConceptFile;
}
// The committed file itself, for an app to run on: a copy of the committed rulebook (version 1 as the build left it, every computed value
// baked in). Only for a test
// that is ABOUT the files as the build writes them (the download that must be the build's ontology/ file, the file page's view of a built file):
// the tests' town is written by the app's own writer, which stores no computed value. Returns the rulebook's path, for RULEBOOK_PATH.
export function committedTown() {
  const dir = tempDir('towns-committed-town-');
  const hub = path.join(dir, path.basename(HUB_RULEBOOK));
  fs.copyFileSync(committed(HUB_RULEBOOK), hub);
  return hub;
}
// A copy of a file in a folder of its own, for an app to save into (and keep its versions beside).
function copyOf(file) {
  const copy = path.join(tempDir('towns-app-'), path.basename(file));
  fs.copyFileSync(file, copy);
  return copy;
}
