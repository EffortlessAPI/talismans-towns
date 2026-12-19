// The town explainer's server.
//
// One workspace holds the rulebook's stored rows as they are right now. Every
// click and every admin edit writes there. Whichever engine a request names
// (X-ERB-Backend: postgres | typescript | owl) computes everything else from
// those rows. The server holds no rule of its own.
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import pg from 'pg';
import { spawn } from 'node:child_process';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import { Workspace } from './lib/workspace.mjs';
import { createEngines } from './lib/engines.mjs';
import { createExplainer } from './lib/explainer.mjs';
import { syncCandidates, KEY_PARTS, NEW_ROW, keyFor, isDerivedEntry } from './lib/candidates.mjs';
import { createEdits } from './lib/edits.mjs';
import { createConcepts } from './lib/concepts.mjs';
import { createOwl } from './lib/owl.mjs';
import { createTables } from './lib/tables.mjs';
import { createTablesEngine } from './lib/tables-engine.mjs';
import { createDiscuss } from './lib/discuss.mjs';
import { createVersions, contentHash, NAME_KEY, VERSION_KEY } from './lib/versions.mjs';
import { layTown, layTownInto, dropOrphans, townTables } from './lib/laytown.mjs';
import { createCopies, inTurn } from './lib/copies.mjs';
import { createPeople } from './lib/people.mjs';
import { rulebookWithRows, readHub, parseHub, storedRows, layOut, hashOnDisk } from './lib/hub.mjs';
import { builtInTowns, townRows as rowsOfTownFile, townFile, readTownFile } from './lib/townfile.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PROJECT = path.resolve(HERE, '..');
const REPO = path.resolve(PROJECT, '../..');
const SLUG = path.basename(PROJECT);
// The rulebook file. RULEBOOK_PATH points the app at another copy of the SAME rulebook
// (the tests save into a temporary copy, never into the project's file).
const HUB = process.env.RULEBOOK_PATH || path.join(PROJECT, 'effortless-rulebook', 'effortless-rulebook.json');
const RUN_DIR = path.join(PROJECT, '.run');
const PORT = Number(process.env.PORT || 43210);
// The database scripts/erb_project.py loads for this project; DATABASE_URL only overrides it.
const DATABASE_URL = process.env.DATABASE_URL || `postgresql://postgres@localhost:5432/erb_${SLUG.replace(/-/g, '_')}`;
// How long a rulebook editor's launcher is given before it is stopped and called failed.
const EDITOR_START_LIMIT_MS = Number(process.env.EDITOR_START_LIMIT_MS || 15 * 60 * 1000);
// The rulebook editor's pinned UI port (./start.sh --editor starts it on it).
const EDITOR_UI_PORT = Number(process.env.RULEBOOK_EDITOR_UI_PORT || 43612);
// What starts a rulebook editor: this project's start.sh, with the form's flag.
const START_SCRIPT = process.env.START_SCRIPT || path.join(PROJECT, 'start.sh');
// The concept rulebook as a file: what its own rulebook editor (./start.sh --concept-editor)
// opens and saves. Beside the hub when RULEBOOK_PATH points the app at a copy.
const CONCEPT_FILE = process.env.CONCEPT_RULEBOOK_PATH
  || (process.env.RULEBOOK_PATH ? path.join(path.dirname(HUB), `${SLUG}-concepts.json`) : path.join(PROJECT, 'concept-rulebook', `${SLUG}-concepts.json`));
const CONCEPT_EDITOR_UI_PORT = Number(process.env.CONCEPT_EDITOR_UI_PORT || 43622);

// The rulebook editor of the town's tables (the Rulebook stop). The tables are written from the stored rulebook, so their editor runs on a
// copy of them in a folder of this app's own: the generated editor's files (the build's, town-tables/docker and edit-rulebook.sh) and the
// tables as they were when the editor was last handed them. Its Save rewrites that copy, and this app takes in what it says (takeFiles).
const TABLES_EDITOR_UI_PORT = Number(process.env.TABLES_EDITOR_UI_PORT || 43662);
const TABLES_EDITOR_PG_PORT = Number(process.env.TABLES_EDITOR_PG_PORT || 43663);
const TABLES_EDITOR_DIR = process.env.TABLES_EDITOR_DIR || path.join(RUN_DIR, String(PORT), 'tables-editor');
const TABLES_EDITOR_FILE = path.join(TABLES_EDITOR_DIR, 'effortless-rulebook.rulebook.json');

// The versions of the rulebook (lib/versions.mjs): version 1 is the rulebook file as this app finds
// it, what the platform builds; every later one is a Save, kept in this app's database (DATABASE_URL:
// Dev's goes when the build loads it again, a published stage's stays), never in a file. Only Make v1
// writes the rulebook file, the concept file and the model file.
const versions = createVersions({ databaseUrl: DATABASE_URL });
// The edits since the rows were last a saved version, so Undo and Redo go change by change (lib/edits.mjs).
const edits = createEdits({ databaseUrl: DATABASE_URL });
const ws = new Workspace(HUB);
// Version 1 as the rows have it: what Switch and Reset go back to, with its hash and its name.
let first = null;
function remember() {
  first = { rows: structuredClone(ws.saved), hash: contentHash(ws.hub, ws.saved), name: ws.get('__meta__', NAME_KEY)?.StringValue ?? null, savedAt: writtenAt() };
}
// When version 1 was made the starting point: when its file was last written (a Make v1, a build, a release). The houses page says how long ago.
const writtenAt = () => fs.statSync(HUB).mtime.toISOString();
// The rulebook file as the version 1 of a file taken in with the rows here kept (a conflict kept as mine).
function rememberFile(hub) {
  const rows = storedRows(hub);
  rows.__meta__.find((r) => r.MetaKey === VERSION_KEY).StringValue = '1';
  first = { rows, hash: contentHash(hub, rows), name: rows.__meta__.find((r) => r.MetaKey === NAME_KEY)?.StringValue ?? null, savedAt: writtenAt() };
}
const engines = createEngines({ ws, projectDir: PROJECT, repoRoot: REPO, databaseUrl: DATABASE_URL });
// (the town's defined classes each have a switch field of the Graphs row: FactPatterns SwitchField; read when a template runs, the town model being made below)
const explainer = createExplainer({ ws, definedSwitches: () => ws.rows('ClassDefinitions').filter((d) => d.SwitchField).map((d) => d.SwitchField) });       // (the switch of each class the town works out: its own row names it)
const concepts = createConcepts({ ws, repoRoot: REPO });
const owl = createOwl({ ws, concepts });
const tables = createTables({ concepts, owl });
// A page is read from disk at every visit, but a running app holds its rulebooks as they were when it started: a page made after that asks for words (PageTexts)
// the app never had, and stops with "no page text" (owner, 2026-12-13, the third time). The words a running app lacks are taken from the rulebook file itself, read
// again when the file changes; the words it has (and any a reader changed) are never replaced.
const wordsOfFile = (() => {
  const seen = new Map();
  return (file, table = 'PageTexts', key = 'PageTextId') => {
    const at = fs.statSync(file).mtimeMs, kept = seen.get(file);
    const tables = kept && kept.at === at ? kept.tables : JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!kept || kept.at !== at) seen.set(file, { at, tables });
    return Object.fromEntries((tables[table]?.data ?? []).map((r) => [r[key], r.Text]));
  };
})();
const textsOf = (workspace, file) => ({ ...wordsOfFile(file), ...Object.fromEntries(workspace.rows('PageTexts').map((r) => [r.PageTextId, r.Text])) });
// The tables' rulebook editor follows the town, but only when somebody goes to it (owner, 2026-12-10: "leave the editor out of all
// updates except when the rulebook tab is selected directly"): it is made level with the town's tables when its page is opened (GET and
// POST /api/editor, which the stop and the More link go through), not after every change. While the tables' fields are the ones the
// editor was built from, its database is handed the rows (the Postgres engine's own mirror: at once). When they are not (a kind of fact
// somebody added is a new table), the tables are written into its folder and the editor is asked to build again from them (its own
// Rebuild: about half a minute). An editor that is not running has nothing to follow, which is no error; any other failure is said once
// and is in /api/health.
let tablesFollower = null;
const followerOfTables = () => (tablesFollower ??= tablesEngine.follower(process.env.TABLES_EDITOR_DATABASE_URL || `postgresql://postgres@127.0.0.1:${TABLES_EDITOR_PG_PORT}/effortless-rulebook`));
const editorFollows = { state: 'not running', error: null, at: null };
// The editor's file as this app last wrote it or took it in: one that says something else was saved by the editor (or by hand).
const hashOfTablesFile = () => (fs.existsSync(TABLES_EDITOR_FILE) ? hashOnDisk(TABLES_EDITOR_FILE) : null);
let tablesFileSeen = hashOfTablesFile();
// Which fields the editor was last handed as a file (the name tablesEngine gives them), kept beside the file: it outlives this app.
const TABLES_EDITOR_FIELDS = path.join(TABLES_EDITOR_DIR, '.fields-handed');
const fieldsHanded = () => (fs.existsSync(TABLES_EDITOR_FIELDS) ? fs.readFileSync(TABLES_EDITOR_FIELDS, 'utf8').trim() : null);
function handTablesFile({ text, fields }) {
  fs.mkdirSync(TABLES_EDITOR_DIR, { recursive: true });
  fs.writeFileSync(TABLES_EDITOR_FILE, text);
  fs.writeFileSync(TABLES_EDITOR_FIELDS, fields);
  tablesFileSeen = hashOnDisk(TABLES_EDITOR_FILE);
  tablesFileHeld = null;
}
// The editor's folder before it is started: the generated editor's own files as the build wrote them, and the tables as they are now.
async function prepareTablesEditor(engine) {
  fs.mkdirSync(TABLES_EDITOR_DIR, { recursive: true });
  for (const part of ['docker', 'edit-rulebook.sh']) {
    const from = path.join(PROJECT, 'town-tables', part);
    if (!fs.existsSync(from)) throw new Error(`${path.relative(PROJECT, from)} is missing: build the project (tools/build.sh) to get the rulebook editor of the town's tables`);
    fs.cpSync(from, path.join(TABLES_EDITOR_DIR, part), { recursive: true });
  }
  if (hashOfTablesFile() === tablesFileSeen) handTablesFile(await tablesEngine.now(engine));       // (a file saved from the editor and not taken in yet is left for takeFiles)
}
// When the editor was last made level with the rows: which rows (ws.version) of which version of the rulebook, and the editor's last build
// (its boot page's checkedAt), or null. A Save from it (its file says something new) is taken in over unsaved changes only while the rows
// here are still those and the editor has not built since: a build loads its database from the file again, and its Save would then undo
// the unsaved changes (found filming, 2026-12-11: a build that Docker passed on late ran between the opening and the Save).
let editorLevelled = null;
// The editor's last finished build, or null while it is not running or is building.
async function editorBuiltAt() {
  const e = EDITORS.tables, controller = new AbortController(), timer = setTimeout(() => controller.abort(), 1500);
  try {
    const r = await fetch(e.base ? e.probe : `${e.probe}/__boot/status`, { signal: controller.signal });
    if (!r.ok) return null;
    const status = await r.json();
    return ['ready', 'degraded'].includes(status.state) && typeof status.checkedAt === 'string' ? status.checkedAt : null;
  } catch { return null; } finally { clearTimeout(timer); }
}
// The editor's own Rebuild (the button on its boot page), asked for by this app: a container does not always hear that its file changed.
async function askEditorToBuild() {
  const e = EDITORS.tables, url = e.base ? e.probe.replace(/status$/, 'rebuild') : `${e.probe}/__boot/rebuild`;
  const r = await fetch(url, { method: 'POST' });
  if (!r.ok) throw new Error(`The rulebook editor of the town's tables was asked to build again and answered ${r.status} (${url})`);
}
async function followTablesEditor(engine) {
  try {
    const built = await editorBuiltAt();
    if (built === null) { editorLevelled = null; Object.assign(editorFollows, { state: (await editorAnswers(EDITORS.tables)) ? 'rebuilding' : 'not running', error: null }); return; }
    if (editorLevelled?.building === built) return;       // it was asked to build and has not yet: what it holds is about to go
    const now = await tablesEngine.now(engine), levelled = { version: now.version, rulebookVersion: ws.rulebookVersion() };
    if (fieldsHanded() !== now.fields) {
      // Built from other fields: it is handed the tables as its file and builds again from it. It is level once that build is done.
      handTablesFile(now);
      await askEditorToBuild();
      editorLevelled = { ...levelled, builtAt: null, building: built };
      Object.assign(editorFollows, { state: 'rebuilding', error: null, at: new Date().toISOString() });
      return;
    }
    await followerOfTables()(now);
    tablesFileSeen = hashOfTablesFile();                  // the editor holds the town as it is here: what its file said before is behind it
    tablesFileHeld = null;
    editorLevelled = { ...levelled, builtAt: built };
    Object.assign(editorFollows, { state: 'level', error: null, at: new Date().toISOString() });
  } catch (e) {
    editorLevelled = null;
    const down = e.code === 'ECONNREFUSED' || /ECONNREFUSED/.test(e.message);
    if (!down && editorFollows.error !== e.message) console.error(`The rulebook editor of the town's tables could not be kept level with the town: ${e.message}`);
    Object.assign(editorFollows, down ? { state: 'not running', error: null } : { state: 'failed', error: e.message });
  }
}
// An editor that was opened is kept level through its own rebuilds (owner, 2026-12-13: "even rebuilding it from inside the editor does not
// bring in the most recent rulebook"): a build loads the file's rows, which are the town as it was when the file was written, so the look at
// how things stand (a page asks every few seconds) puts the town's rows back when the editor says it built again. Not while its file says
// something new: that is the editor's own Save, and what it says waits to be taken in (takeFiles), so nothing it holds is written over.
let editorOpened = false, editorTriedAt = null;
async function keepEditorLevel(engine) {
  if (!editorOpened) return;
  const at = await editorBuiltAt();
  if (at === null) return;                                              // not running, or building: nothing to follow yet
  if (editorLevelled ? (editorLevelled.builtAt === at || editorLevelled.building === at) : editorTriedAt === at) return;
  if (hashOfTablesFile() !== tablesFileSeen) return;
  editorTriedAt = at;
  await followTablesEditor(engine);
}
// The rows as the file says them: version 1, whatever number the file's __meta__ carries. At the start, and after a rebuild.
function startFromFiles(number = 1) {
  ws.reload();
  ws.settle(number);
  remember();
}
startFromFiles();
// The versions there are: 1 (the file) and those kept in the database. The version that says what
// a hash says, if one does.
const versionList = async () => [{ number: 1, name: first.name, hash: first.hash, savedAt: first.savedAt, engine: engines.defaultId(), isOriginal: true },
  ...(await versions.list()).map((v) => ({ number: v.number, name: v.name, hash: v.hash, savedAt: v.savedAt, baseNumber: v.baseNumber, engine: v.engine ?? engines.defaultId(), isOriginal: false }))];
const versionOfHash = async (hash) => (await versionList()).find((v) => v.hash === hash) ?? null;

// Tables whose rows decide which candidate facts exist.
const CANDIDATE_SOURCES = new Set(['Things', 'Properties', 'PropertyAxioms', 'FiringKinds', 'Statements']);

// The engine the town runs on (owner, 2026-12-14: "each version having an associated (default) runtime ... so that we can reclaim that whole top computed by
// section"). It is the running app's, never the browser's: every page that names no engine is answered by it, a version is opened on the engine it was saved
// with (or on one picked on its house), and a Save records it with the version. A request may still name an engine itself (Compare, a test, a film's address).
let running = null;
const runningEngine = () => running ?? engines.defaultId();
function runOn(id) {
  if (id === null || id === undefined || id === '') return runningEngine();
  engines.get(String(id));                      // refuses an engine the rulebook does not have, by name
  running = String(id);
  return running;
}
const engineOf = (req) => engines.get(req.get('X-ERB-Backend') || req.query.backend || runningEngine());
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (_, k) => values[k]);

// Writes run one at a time, and a write that fails is undone. A write that changed the rows is an edit, recorded so
// it can be taken back (Undo, Redo); one that made the rows a new baseline (a Save, a Discard, a Switch: the rows
// are a saved version again) starts the record over. log: false for Undo and Redo themselves.
let writing = Promise.resolve();
// How many rows a change made that a reader made: not the candidates the rules read, which the app adds and takes away to
// match (isDerivedEntry). An import's message says this, not the count of everything unsaved.
const madeSince = (before) => ws.diffSince(before).filter((e) => !isDerivedEntry(e)).length;
async function recordEdit(before) {
  if (ws.baseline !== before.baseline) return edits.clear();
  const entries = ws.diffSince(before);
  return entries.length ? edits.record(ws.baseline, entries) : null;
}
function write(fn, { log = true } = {}) {
  const run = writing.catch(() => {}).then(async () => {
    const snapshot = ws.snapshot(), was = first, conceptWas = conceptFileVersion;
    try { const result = await fn(); if (log) await recordEdit(snapshot); return result; } catch (e) { ws.restore(snapshot); first = was; conceptFileVersion = conceptWas; throw e; }
  });
  writing = run;
  return run;
}

const app = express();
// ------------------------------------------------------------------ running as a town (SAAS-PLAN.md)
// One build, run two ways. With RUN_AS unset it is the site as it always was. RUN_AS=town is a thrown-away copy of the site that a signed-in person's
// house opened: the front (the published site) started it, hands it the town to run, shows it inside its own page, and pulls what is saved in it. A copy
// has no sign-in of its own, so it answers nobody but:
//   - the front's own server, which says TOWN_TOKEN (a header; never sent to a browser), and
//   - the one browser the front gave TOWN_TICKET to, in the address the frame is opened at; the copy keeps it as a cookie from then on.
// The three are made by the front for this one copy and handed to it when it starts; a copy with none of them does not start.
// RUN_AS=engine is the same one town with no door and no home, and nobody asked who they are: ONLY for the tests that drive one town's pages and routes
// (testing/her-app/lib.mjs startApp). Nobody opens it: unset, the site is the front, whatever runs its towns (owner, 2026-12-17: "Why are there two
// modes? Why are we keeping the old mode?").
const RUN_AS = process.env.RUN_AS || '';
if (!['', 'town', 'engine'].includes(RUN_AS)) throw new Error(`RUN_AS is ${JSON.stringify(RUN_AS)}: it is "town" for a copy of the site that runs one town, "engine" for the tests' one town, or not set (the site)`);
const AS_TOWN = RUN_AS === 'town', ENGINE_ONLY = RUN_AS === 'engine';
const TOWN = AS_TOWN ? { token: process.env.TOWN_TOKEN, ticket: process.env.TOWN_TICKET, front: process.env.TOWN_FRONT_ORIGIN } : null;
if (AS_TOWN) for (const [name, value] of [['TOWN_TOKEN', TOWN.token], ['TOWN_TICKET', TOWN.ticket], ['TOWN_FRONT_ORIGIN', TOWN.front]]) {
  if (!value || (name !== 'TOWN_FRONT_ORIGIN' && value.length < 24)) throw new Error(`RUN_AS=town needs ${name}${name === 'TOWN_FRONT_ORIGIN' ? ' (the address of the site that shows this copy, e.g. https://example.org)' : ' (at least 24 characters, made by the front for this one copy)'}`);
}
// The other way: the FRONT, which is what the site always is (unless it is a copy, or the tests' one town). It keeps towns for the people who sign in
// (lib/people.mjs). With the two commands that start and stop a copy set (lib/copies.mjs), a member's house runs in a copy of their own; without them
// (./start.sh on this machine) every town runs in the site itself, as an admin's always does. Sign-in is the platform's sign-in seed (server/magic-links), mounted
// where requests enter, below; on this machine it is "pick who you are", on a published stage an emailed code.
// (a command named relative to the app's own folder is found there, wherever the app was started from: effortless-app.json names them so)
const commandAt = (value) => (value ? path.resolve(HERE, value) : value);
const LAUNCH = { start: commandAt(process.env.TOWN_COPY_START), stop: commandAt(process.env.TOWN_COPY_STOP) };
if (!!LAUNCH.start !== !!LAUNCH.stop) throw new Error('TOWN_COPY_START and TOWN_COPY_STOP go together: the command that starts a copy of the site and the one that stops it');
if (AS_TOWN && LAUNCH.start) throw new Error('A copy of the site (RUN_AS=town) starts no copies of its own');
const FRONT = !AS_TOWN && !ENGINE_ONLY;
if (ENGINE_ONLY && LAUNCH.start) throw new Error('The tests\' one town (RUN_AS=engine) starts no copies');
// (the front runs no town of its own, so it has no rulebook editors to pass requests on to)
if (FRONT && LAUNCH.start) app.use('/editor', (req, res) => res.status(404).type('text/plain').send('The rulebook editors are inside a town: open a house.'));
const sameText = (a, b) => typeof a === 'string' && a.length === b.length && crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
const CLOSED_TO_STRANGERS = /^\/(api|editor|town-tables|concept-rulebook|rulebook|effortless-xlsx|rulebook-explainer-dag)(\/|$)/;
// A path that is a file (or a folder's index) of the app's own public folder, and nothing else (no way out of it).
const inPublic = (urlPath) => {
  const root = path.join(HERE, 'public');
  const file = path.join(root, decodeURIComponent(urlPath).replace(/^\/(v1\/)?/, ''));
  if (file !== root && !file.startsWith(root + path.sep)) return false;
  try { const st = fs.statSync(file); return st.isFile() || (st.isDirectory() && fs.existsSync(path.join(file, 'index.html'))); } catch { return false; }
};
const fromFront = (req) => AS_TOWN && sameText(req.get('X-Town-Token'), TOWN.token);
if (AS_TOWN) {
  app.use((req, res, next) => {
    if (req.path === '/api/health') return next();                              // the front waits on it; it says nothing of the town
    if (fromFront(req)) return next();
    const secure = req.secure || req.get('X-Forwarded-Proto') === 'https';
    if (typeof req.query.ticket === 'string') {
      if (!sameText(req.query.ticket, TOWN.ticket)) return res.status(403).type('text/plain').send('This town is not open to you.');
      // Inside the front's page the copy is another site: there a cookie is kept only when it is partitioned to that page (and sent over https).
      // Safari and every browser on an iPhone keep none at all, so the cookie is not what the town depends on (owner, 2026-12-19: it opened on a laptop and answered "This town
      // is not open to you" on a phone): the page keeps the ticket itself (public/ticket.js: sessionStorage) and says it in a header with every request it makes. The ticket stays
      // in the address for that script to take; it is not redirected away.
      res.setHeader('Set-Cookie', `town=${TOWN.ticket}; Path=/; HttpOnly; ${secure ? 'SameSite=None; Secure; Partitioned' : 'SameSite=Lax'}`);
      return next();
    }
    const kept = (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === 'town')?.[1];
    if (sameText(kept, TOWN.ticket) || sameText(req.get('X-Town-Ticket'), TOWN.ticket)) return next();
    // The app's own pages and scripts are code every site serves: they say nothing of the town, so they are open, and a page loads before it can show its ticket in a header
    // (a script tag sends none). What reads or changes the town (/api, the editors, the town's tables and files) needs the ticket.
    if ((req.method === 'GET' || req.method === 'HEAD') && !CLOSED_TO_STRANGERS.test(req.path) && inPublic(req.path)) return next();
    return res.status(403).type('text/plain').send('This town is not open to you: open it from your houses.');
  });
  // The front shows this copy in a frame of its own page, and nobody else may. (The copy's own pages frame each other too: a stop holds the street and the
  // graph in frames, and every page above a frame must be allowed, so the copy itself is named with the front.)
  app.use((req, res, next) => { res.setHeader('Content-Security-Policy', `frame-ancestors 'self' ${TOWN.front}`); next(); });
}
// Without Docker the rulebook editors run here, each under /editor/<form>/ (EDITORS, below). A
// request there goes on to that editor as it came, body and all, and its answer comes back as
// it is sent (the build log is a stream). An editor that is not running yet: a page asks for it,
// and /editor.html starts it and comes back when it answers.
app.use('/editor/:form', (req, res, next) => {
  const editor = EDITORS[req.params.form];
  if (!editor?.base) return next();
  if (req.originalUrl === editor.base.slice(0, -1)) return res.redirect(editor.base);
  const upstream = http.request({ host: '127.0.0.1', port: editor.port, path: req.originalUrl, method: req.method, headers: req.headers }, (answer) => {
    res.writeHead(answer.statusCode, answer.headers);
    answer.pipe(res);
  });
  upstream.on('error', (e) => {
    if (res.headersSent) return res.end();
    if (req.method === 'GET' && req.accepts('html')) return res.redirect(`/editor.html?form=${editor.form}`);
    res.status(502).type('text/plain').send(`The ${editor.form} rulebook editor is not answering at ${editor.url} (${e.code || e.message}).`);
  });
  req.pipe(upstream);
});
app.use(express.json({ limit: '5mb' }));
// The front's door. Everything under /api needs a session but the two paths the seed's settings name as public (the health check, and joining).
// Anyone with an email may have a town (owner, 2026-12-14), and the seed sends a code only to somebody it knows: so an address that asks for a code is
// made a person first, a member. What the front answers is listed (FRONT_API): the rest of the site's routes change a town, and the front has none.
const MEMBER = 'member';                 // the AppRoles row a person who joins is given
// Whose towns run in the site itself, with no engine of their own: an admin's, on every stage (owner, 2026-12-15: on Dev too "ej and admin ... run it
// locally - but make donny a user that opens up the external engine like it does on production").
const siteAsks = (req) => !!FRONT && !!req.signIn?.claims && (!LAUNCH.start || (req.signIn.claims.roles || []).includes(signIn.config.adminRole));
let signIn = null, people = null;
if (FRONT) {
  const { magicLinks } = await import(new URL('../server/magic-links/server/index.js', import.meta.url));
  // (A connection the database ends while it lies idle, as a build's database step ends every one, is reported by the next query
  // that needs it. With nobody listening for it, it ended the app: testing/app/survives-a-build.test.mjs.)
  const signInPool = new pg.Pool({ connectionString: DATABASE_URL, max: 4, connectionTimeoutMillis: 8000 });
  signInPool.on('error', (e) => console.error(`the sign-in's connection to the database was ended (${e.message}); the next request opens another`));
  signIn = magicLinks({ pool: signInPool });
  people = createPeople({ databaseUrl: DATABASE_URL, run: signIn.asSystem, adminRole: signIn.config.adminRole });
  const anAddress = (x) => typeof x === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x.trim());
  app.post('/api/auth/request-code', async (req, res, next) => {
    try { if (anAddress(req.body?.email)) await people.join({ email: req.body.email, role: MEMBER }); next(); } catch (e) { console.error(e.message); res.status(500).json({ error: e.message }); }
  });
  app.post('/api/join', async (req, res) => {
    try { const r = await people.join({ email: req.body?.email, name: req.body?.name, role: MEMBER }); res.json({ joined: r.created, mode: signIn.mode }); } catch (e) { res.status(400).json({ error: e.message }); }
  });
  app.use(signIn.middleware);
  // The sign-in reads its session only under /api. A page is the admin's too (their town runs in the site itself: /v2/ and every page of it), so for a
  // page the session is read here, from the seed's own cookie, by the seed's own readSession. (Owner, 2026-12-15: "The town is not opening": /v2/ sent a
  // signed-in admin home.)
  app.use(async (req, res, next) => {
    if (req.signIn || req.path.startsWith('/api/')) return next();
    try {
      const token = (req.headers.cookie || '').split(';').map((c) => c.trim().split('=')).find(([k]) => k === signIn.cookieNameOf(req))?.[1];
      req.signIn = { mode: signIn.mode, claims: token ? await signIn.readSession(decodeURIComponent(token)) : null };
      next();
    } catch (e) { next(e); }
  });
  const FRONT_API = [/^\/api\/health$/, /^\/api\/frame$/, /^\/api\/home$/, /^\/api\/towns(\/|$)/, /^\/api\/houses\/[^/]+(\/engine|\/town-file)?$/, /^\/api\/copies\//];
  const FRONT_PAGES = ['/v2/towns.html', '/v2/town.html'];
  app.use((req, res, next) => {
    if (siteAsks(req)) return next();                   // whose towns run in the site itself: every page and route is theirs
    if (req.path.startsWith('/api/')) return FRONT_API.some((re) => re.test(req.path)) ? next() : res.status(403).json({ error: 'This site keeps towns for the people who sign in, and runs none itself: open a house to change a town.' });
    if (req.method === 'GET' && (req.path.endsWith('/') || req.path.endsWith('.html')) && !FRONT_PAGES.includes(req.path)) return res.redirect('/v2/towns.html');
    return next();
  });
}
// Before the first request that reads or changes rows is answered, the concept rulebook file gets its first look (see firstLook).
app.use('/api', (req, res, next) => {
  if (conceptFileSeen !== undefined || req.path === '/health') return next();
  firstLook().then(() => next(), (e) => { console.error(e.message); looked = null; next(); });
});
const route = (fn) => async (req, res) => {
  try { res.json(await fn(req)); } catch (e) { console.error(e.message); res.status(400).json({ error: e.message }); }
};
// A page action: the write, then the page as the request's engine now computes it.
const action = (fn) => route((req) => write(async () => {
  const engine = engineOf(req);
  const result = (await fn(req, engine)) || {};
  return { ...result, page: await explainer.page(engine) };
}));

// ------------------------------------------------------------------ the explainer
// (The front's door is drawn before anybody is signed in: its few words are said here, with the health check, which is open.) The landing page around the
// door (owner, 2026-12-15: the designer's own landing page, with its film and its shorts) is every PageTexts row whose key starts landing-: a short more is
// a row (landing-short-<n>-title and -url), never code.
const DOOR_WORDS = ['brand', 'brand-v2', 'home-join-title', 'home-join-hint', 'home-join-go', 'home-join-done'];
const doorWords = () => ({ ...Object.fromEntries(DOOR_WORDS.map((k) => [k, explainer.text(k)])),
  ...Object.fromEntries(ws.rows('PageTexts').filter((r) => r.PageTextId.startsWith('landing-')).map((r) => [r.PageTextId, r.Text])) });
// The landing page's tour of the ten forms is the Stops rows themselves (owner, 2026-12-17: "a full how to on the town"), never a second list of them.
const doorStops = () => [...ws.rows('Stops')].sort((a, b) => a.Number - b.Number).map(({ StopId, Number: number, Label, Shows }) => ({ id: StopId, number, label: Label, shows: Shows }));
app.get('/api/health', route(async () => ({ ok: true, project: SLUG, engines: await engines.list(), front: FRONT,
  ...(FRONT ? { door: { mode: signIn.mode, words: doorWords(), stops: doorStops() } } : {}) })));
app.get('/api/page', route(async (req) => { await takeFiles(engineOf(req)); return explainer.page(engineOf(req)); }));
app.get('/api/rows', route(async () => ws.data));        // stored rows, for the explainer's witness
app.get('/api/engines', route(async () => ({ engines: await engines.list(), defaultId: engines.defaultId(), engine: runningEngine() })));
// A copy is handed its town by the front: a rulebook (a version of a person's town) laid over this build's own files as their version 1, by the one
// function that does that (laytown.mjs), and the app begins again from its files. Whatever was saved or changed in the copy before is gone: it is that town now.
app.post('/api/town', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy hands it a town');
  return layHere(req.body ?? {}, { files: true, engine: engineOf(req) });
}));
// A town laid here, as this site's version 1 from now on, with `changes` (tables of another version, or the town as it was left) laid over it unsaved.
// files: in a copy, over this build's own files, and the app begins again from them (the copy's files are its own); in the front, where an admin's town
// runs in the site itself, in memory only: the files stay the build's, the platform's version 1.
// number: the number the town's house has, which the header says (a house opened is laid as the engine's version 1 with its own number, owner, 2026-12-18:
// "This pretty much ALWAYS shows v1, even when I open up v4"); after: the town's highest house, so that the next Save says the number it will be kept as.
async function layHere({ town: handed, changes, engine: asked, number = 1, after = 0 }, { files, engine }) {
  if (!handed || typeof handed !== 'object') throw new Error('No town was handed over: the request is { town: <a rulebook>, changes?: <tables to lay over it, unsaved>, engine?: <an engine> }');
  const laid = await write(async () => {
    await versions.forgetAll();
    versions.setFloor(after);
    let result;
    if (files) {
      result = layTown({ hubPath: HUB, town: handed });
      startFromFiles(number);
      looked = null; conceptFileSeen = undefined;                               // the first look is taken again, on the new files
    } else {
      result = layTownInto(ws, handed);
      ws.settle(number);
    }
    engines.forgetSchema();
    if (asked) runOn(asked);
    return result;
  }, { log: false });
  if (files) await firstLook();
  // A mix: the tables of another version (its rules, say) laid over the town, not saved. The town is then version 1 with changes, as a mix is at home,
  // and it is the person's to name and save.
  let unsaved = 0;
  if (changes && typeof changes === 'object') {
    unsaved = await write(async () => {
      const sources = new Map(Object.entries(changes).filter(([name, t]) => ws.tables[name] && Array.isArray(t?.data)).map(([name, t]) => [name, t.data]));
      if (!sources.size) throw new Error('The changes handed over name no table of this rulebook');
      return layRows(sources, engine, { part: [...sources.keys()].join(', '), number: 'the mix' });
    });
  }
  return { ok: true, individuals: laid.individuals, statements: laid.statements, engine: runningEngine(), version: ws.rulebookVersion(), unsaved };
}
// What was saved here since version `after`, and how the rows stand (a copy's GET /api/town/saved; the front reads its own for an admin's town).
async function savedAfter(after) {
  const list = (await versions.list()).filter((v) => v.number > after);
  return { current: ws.rulebookVersion(), unsaved: ws.changes().total, engine: runningEngine(),
    saved: await Promise.all(list.map(async (v) => ({ ...v, rulebook: rulebookWithRows(ws.hub, await versions.read(v.number)) }))) };
}
function rowsNow() {
  const unsaved = ws.changes().total;
  return { current: ws.rulebookVersion(), unsaved, rulebook: unsaved ? rulebookWithRows(ws.hub, ws.data) : null };
}
// What was saved in this copy since it was handed its town: each version after 1, with its rows, for the front to keep in the person's own list.
app.get('/api/town/saved', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy reads what was saved in it');
  return savedAfter(Number(req.query.after ?? 1));
}));
// The town as it is in this copy when it is not all saved: the front parks it when another town is opened in this copy, and lays it back when this one
// is opened again (owner, 2026-12-15: unsaved changes are kept for later).
app.get('/api/town/now', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy reads its rows');
  return rowsNow();
}));
// ------------------------------------------------------------------ a copy getting ready (the person's town engine)
// Once it answers, a copy checks each thing a town needs, one after another, and says how each went: the front shows the list while the person waits
// (owner, 2026-12-15: "a status at the bottom of the page, explaining that it is starting their town: moving them in, setting up ontologies: postgres,
// owl/shacl, ontology & concept editors, excel integration, documentation, street view"). Each check does the real thing where it can: an engine computes
// the whole town once (which is also its warm-up), the documentation and the street are the files this copy serves, the editors and Excel are the
// command they run. What the container did before this app started (its Postgres, the two databases) the entrypoint writes to TOWN_BOOT_LOG, one
// JSON line a step. A check that fails is said on its step and does not stop the town. The words are `boot-*` in PageTexts.
// Four steps, in words a person reads (owner, 2026-12-15: "about 5 steps ... With moving everyone in as the last step"; the first, breaking ground, is the
// front's: the workload made and its container started). Each step does the real things behind it, one after another, and its note says how they went.
const BOOT_STEPS = ['foundations', 'rules', 'tools', 'moving-in'];
const BOOT = { steps: new Map(BOOT_STEPS.map((id) => [id, { id, state: 'waiting', note: '' }])), done: false };
const bootLog = () => {
  const file = process.env.TOWN_BOOT_LOG;
  if (!file || !fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((line) => JSON.parse(line));
};
const hasCommand = (name) => String(cliEnv().PATH || '').split(path.delimiter).some((f) => f && fs.existsSync(path.join(f, name)));
const seconds = (ms) => `${(ms / 1000).toFixed(1)} s`;
async function bootChecks() {
  // A step's parts: each [words, check]; the note is each part's words and its time, or why it failed. One failed part fails the step, never the town.
  const step = async (id, parts) => {
    const at = BOOT.steps.get(id);
    at.state = 'working';
    const said = [];
    let failed = false;
    for (const [words, check] of parts) {
      const began = Date.now();
      try { await check(); said.push(`${words} ${seconds(Date.now() - began)}`); }
      catch (e) { failed = true; said.push(`${words}: ${e.message}`); console.error(`getting ready, ${id}, ${words}: ${e.message}`); }
      at.note = said.join(' · ');
    }
    at.state = failed ? 'failed' : 'done';
  };
  const label = (id) => explainer.text(`engine-short-${id}`);
  const computes = (id) => async () => {
    await explainer.page(engines.get(id));                              // the ontology, on this engine
    await tablesEngine.facts(engines.get(id), id);                      // and the town's tables
  };
  await step('foundations', [[label('postgres'), computes('postgres')]]);
  await step('rules', [[label('typescript'), computes('typescript')], [label('owl'), computes('owl')]]);
  await step('tools', [
    [explainer.text('boot-part-editors'), async () => {
      if (!fs.existsSync(START_SCRIPT)) throw new Error(`${START_SCRIPT} is not in this copy: the editors start from it`);
      if (!hasCommand('effortless')) throw new Error('the effortless command is not in this copy: the editors build with it');
    }],
    [explainer.text('boot-part-excel'), () => new Promise((resolve, reject) => {
      if (!hasCommand('effortless')) return reject(new Error('the effortless command is not in this copy: Excel goes out and in through it'));
      const child = spawn('effortless', ['-version'], { env: cliEnv(), stdio: ['ignore', 'ignore', 'ignore'] });
      const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error('effortless -version did not answer within 30 s')); }, 30000);
      child.on('error', (e) => { clearTimeout(timer); reject(e); });
      child.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve() : reject(new Error(`effortless -version ended with ${code}`)); });
    })],
    [explainer.text('boot-part-docs'), async () => {
      const missing = ['public/rulespeak/documentation.html', 'public/town-docs/documentation.html'].filter((f) => !fs.existsSync(path.join(HERE, f)));
      if (missing.length) throw new Error(`${missing.join(' and ')} ${missing.length === 1 ? 'is' : 'are'} not in this copy`);
    }],
  ]);
  await step('moving-in', [[explainer.text('boot-part-street'), async () => {
    if (!fs.existsSync(path.join(HERE, 'public', 'v2', 'street', 'street.js'))) throw new Error('the street\'s pages are not in this copy');
    await townNow({ get: () => undefined, query: {} });
  }]]);
  BOOT.done = true;
}
app.get('/api/town/boot', route(async (req) => {
  if (!fromFront(req)) throw new Error('Only the site that started this copy asks how it is getting ready');
  const container = new Map(bootLog().map((x) => [x.id, x]));
  return { done: BOOT.done, steps: BOOT_STEPS.map((id) => (BOOT.steps.get(id).state === 'waiting' && container.has(id) ? { ...container.get(id), id } : BOOT.steps.get(id))) };
}));
// The engine the town runs on from now on (the header's settings, a house's own pick). An engine that is not available is refused, with its reason.
app.post('/api/engine', route(async (req) => {
  const id = String(req.body?.id ?? ''), mine = (await engines.list()).find((e) => e.id === id);
  if (!mine) throw new Error(`The rulebook has no engine ${JSON.stringify(id)}`);
  if (!mine.ok) throw new Error(fill(explainer.text('engine-unavailable'), { engine: mine.label, reason: mine.reason }));
  return { engine: runOn(id) };
}));
app.post('/api/facts/:id/switch', action((req, engine) => explainer.switchFact(engine, req.params.id, !!req.body.on)));
app.post('/api/facts/:id/remove', action((req, engine) => explainer.removeFact(engine, req.params.id)));
app.post('/api/facts', action((req, engine) => explainer.addFact(engine, req.body)));
app.post('/api/rules/:id/switch', action((req) => explainer.switchRule(req.params.id, !!req.body.on)));
app.post('/api/scenarios/:id/run', action((req, engine) => explainer.runScenario(engine, req.params.id)));
app.post('/api/conformance', route(() => engines.compare()));
// The line of stops, where the app opens: the rulebook's Stops rows in their order (/v2/ draws one; the
// header of a stop draws the line). A rulebook with no stops says so.
app.get('/api/stops', route(async (req) => {
  const stops = (await engineOf(req).read('Stops', ['StopId', 'Number', 'Name', 'Label', 'ChipLabel', 'Shows', 'Adds', 'EditorPath', 'Form', 'FileKind', 'OpensAlone'])).sort((a, b) => a.Number - b.Number);
  if (!stops.length) throw new Error('The rulebook has no Stops rows: there is no line of stops to show');
  return { stops };
}));
app.get('/api/tools', route(async (req) => ({ tools: explainer.tools(String(req.query.form ?? '')) })));   // one form's tools panel

// ------------------------------------------------------------------ admin: every table, every row
const tableInfo = (t) => ({ name: t.name, description: t.description, key: t.key, keyFrom: KEY_PARTS[t.name] || null, newRow: NEW_ROW[t.name] || {}, rowCount: ws.rows(t.name).length,
  fields: t.fields.map((f) => ({ name: f.name, type: f.type, datatype: f.datatype, stored: f.stored, relatedTo: f.relatedTo, formula: f.formula, description: f.description })) });

// What the rows are against the version they are at and the rulebook's files: what differs from that
// version, whether a file was saved from outside and is waiting, the version, and the last thing a
// file saved from outside did here (news), which an open page shows when it sees a new one.
// revision: a number that moves with every change of the rows, saved or not, so a page of another view knows to load again.
// How things stand, as every page's header shows it. unsavedTotal is what Save would keep: the rulebook's changed rows.
const fileState = () => {
  const changes = ws.changes();
  return { changes, unsavedTotal: changes.total, hubChangedOnDisk: ws.hubChangedOnDisk(), version: ws.rulebookVersion(), file: conceptFileState(), conflict: conflict(), revision: ws.version, news, engine: runningEngine() };
};

app.get('/api/town-admin/tables', route(async (req) => { await takeFiles(engineOf(req)); return { tables: Object.values(ws.tables).map(tableInfo), ...fileState() }; }));

app.get('/api/town-admin/tables/:table', route(async (req) => {
  const t = ws.table(req.params.table);
  const stored = ws.rows(t.name);
  if (req.query.computed !== '1' || !t.computed.length) return { table: tableInfo(t), rows: stored, computed: false };
  const computed = new Map((await engineOf(req).read(t.name, [t.key, ...t.computed])).map((row) => [String(row[t.key]), row]));
  return { table: tableInfo(t), computed: true, rows: stored.map((row) => ({ ...row, ...(computed.get(String(row[t.key])) || {}) })) };
}));

// An admin edit, followed by the candidate facts it implies when it touches the cast or the wiring.
const adminWrite = (fn) => route((req) => write(async () => {
  const table = ws.table(req.params.table).name;
  const next = CANDIDATE_SOURCES.has(table) ? await explainer.nextNumbers(engineOf(req)) : null;
  const result = (await fn(req, table, next)) || {};
  const candidates = next ? syncCandidates(ws, next.candidate) : null;
  return { ...result, candidates: candidates && { added: candidates.added, removed: candidates.removed }, changes: ws.changes() };
}));
// Many rows of one table in one write: [{ key, values }] patches, [{ values }] inserts.
app.post('/api/town-admin/tables/:table/bulk', adminWrite((req, table) => {
  if (!Array.isArray(req.body)) throw new Error('Send an array of { key, values }');
  for (const item of req.body) item.key === undefined ? ws.insert(table, item.values) : ws.patch(table, item.key, item.values);
  return { rows: req.body.length };
}));
// A fact's own parts (its subject, property and object) are its key: every candidate fact has a row of its own. Changing them
// on a row of Statements (the ontology editor's selects) is a new fact: it is stated the way Add fact states one, and the old
// row, as it was, is taken back if it was stated. Until 2026-12-11 the row was patched in place and came to say a fact its key
// did not (Donny|attends|BremenElementary naming Bremen High).
const FACT_PARTS = ['Subject', 'Property', 'ObjectThing', 'ObjectValue'];
// (rowChange and rowAdd are the ontology form's own way of changing and adding a row; its routes and the rails of /api/town/edit both end in them)
async function rowChange(engine, table, key, body, next) {
  const was = table === 'Statements' ? ws.get(table, key) : null;
  const moved = was && FACT_PARTS.some((f) => f in body && (body[f] ?? null) !== (was[f] ?? null));
  if (!moved) return ws.patch(table, key, body);
  const parts = Object.fromEntries(FACT_PARTS.map((f) => [f, f in body ? body[f] : was[f]]));
  const property = ws.get('Properties', parts.Property);
  if (!property) throw new Error(`The rulebook has no property "${parts.Property}"`);
  const rest = Object.fromEntries(Object.entries(body).filter(([f]) => !FACT_PARTS.includes(f)));
  if (was.IsStated) ws.patch(table, key, { IsStated: false });
  const object = parts.ObjectThing == null || parts.ObjectThing === '' ? null : parts.ObjectThing;
  const { id } = explainer.stateFact(next || await explainer.nextNumbers(engine), parts.Subject, property, object, object ? null : parts.ObjectValue);
  if (Object.keys(rest).length) ws.patch(table, id, rest);
  return ws.get(table, id);
}
app.patch('/api/town-admin/tables/:table/rows/:key', adminWrite(async (req, table, next) => ({ row: await rowChange(engineOf(req), table, req.params.key, req.body, next) })));
// A new row of a table whose key is made from its parts may come without it: the key is made here.
// A fact (a row of Statements) that is to be stated is stated the way the Add fact form states one
// (explainer.stateFact): every candidate fact has a row already, so "adding" one is listing it and switching it on.
async function rowAdd(engine, table, given, next) {
  const key = ws.table(table).key, values = { ...given };
  if (KEY_PARTS[table] && (values[key] == null || values[key] === '')) {
    values[key] = keyFor(table, values);
    if (values[key] === null) throw new Error(`A new row of ${table} needs ${KEY_PARTS[table].parts.map((names) => names.join(' or ')).join(', ')}: its ${key} is made from them`);
  }
  // A fact that has its row already (every candidate has one) is not refused as a second row: it is stated, as the
  // next one in the sequence.
  if (table === 'Statements' && (values.IsStated === true || ws.get(table, values[key]))) {
    const property = ws.get('Properties', values.Property);
    if (!property) throw new Error(`The rulebook has no property "${values.Property}"`);
    const object = values.ObjectThing == null || values.ObjectThing === '' ? null : values.ObjectThing;
    const { id } = explainer.stateFact(next || await explainer.nextNumbers(engine), values.Subject, property, object, values.ObjectValue);
    return ws.get(table, id);
  }
  return ws.insert(table, values);
}
app.post('/api/town-admin/tables/:table/rows', adminWrite(async (req, table, next) => ({ row: await rowAdd(engineOf(req), table, req.body, next) })));
app.delete('/api/town-admin/tables/:table/rows/:key', adminWrite((req, table) => { ws.remove(table, req.params.key); }));

// How things stand. The pages ask every few seconds, which is also when a file saved from outside is taken in.
app.get('/api/town-admin/changes', route(async (req) => { await takeFiles(engineOf(req)); await keepEditorLevel(engineOf(req)); return { ...fileState(), pending: await pendingVersion(), editor: { ...editorFollows } }; }));
// The header every page wears (RulebookAdmin.header in admin-shared.js), in one request: its words
// (the ontology rulebook's PageTexts, on every page), the engines of the form the page acts on (the
// model computes on its own), that form's tools and rulebook editor, and how things stand.
app.get('/api/frame', route(async (req) => {
  const form = String(req.query.form ?? '');
  const editor = editorOf(req);
  await takeFiles(engineOf(req));
  return { texts: textsOf(ws, HUB),
    engines: await engines.list(), defaultId: engines.defaultId(),
    tools: explainer.tools(form), editor: editor ? await editorState(editor) : null, ...fileState(), pending: await pendingVersion(),
    // A copy says so, and where the page that shows it lives: its header has no versions of its own to go to, and tells that page of a Save.
    copy: AS_TOWN ? { front: TOWN.front } : siteAsks(req) ? { front: frontOf(req), site: true } : null };
}));
// A Save makes the next version; req.body.name names it (a version saved with no name has none).
function nameVersion(name) {
  const text = String(name ?? '').trim();
  const row = ws.get('__meta__', NAME_KEY);
  if (text) row ? ws.patch('__meta__', NAME_KEY, { StringValue: text }) : ws.insert('__meta__', { MetaKey: NAME_KEY, ValueType: 'string', StringValue: text, JsonValue: null });
  else if (row) ws.remove('__meta__', NAME_KEY);
}
app.post('/api/town-admin/save', route((req) => write(() => saveAll(req))));
// Undo and Redo: the change last made is taken back, or the one taken back is done again, as one. The state says
// what each would do, in rows (the page words it), and how many changes there are to go back through.
const describe = (change) => {
  if (!change) return null;
  const mine = change.entries.filter((e) => !isDerivedEntry(e));
  return { number: change.number, derived: change.entries.length - mine.length, more: Math.max(0, mine.length - 3), total: change.entries.length,
    shown: mine.slice(0, 3).map((e) => ({ table: e.table, key: e.key, op: e.before === null ? 'added' : e.after === null ? 'removed' : 'changed',
      fields: e.before && e.after ? Object.keys(e.after).filter((f) => (e.before[f] ?? null) !== (e.after[f] ?? null)) : [] })) };
};
const editsView = async () => { const s = await edits.state(ws.baseline); return { undo: describe(s.undo), redo: describe(s.redo), undoCount: s.undoCount, redoCount: s.redoCount }; };
app.get('/api/edits', route(async () => editsView()));
for (const [way, undo] of [['undo', true], ['redo', false]]) {
  app.post(`/api/edits/${way}`, route(() => write(async () => {
    const state = await edits.state(ws.baseline), change = undo ? state.undo : state.redo;
    if (!change) throw new Error(explainer.text(`${way}-nothing`));
    ws.applyEntries(change.entries, undo);
    await edits.mark(ws.baseline, change.number, undo);
    engines.forgetSchema();
    return { ...(await editsView()), what: describe(change), changes: ws.changes() };
  }, { log: false })));
}
// A Save keeps the rows as the next version in this app's database and writes no file. Rows that say
// what a version says are that version (1, the file, among them), under the name it was first saved
// with. force: keep them although nothing differs from the version they are at (a conflict kept as
// mine, when the file under the rows became another version 1).
async function saveAll(req, { force = false } = {}) {
  const { total: rows, mine } = ws.changes(), was = ws.rulebookVersion();
  if (!rows && !force) return { rows: 0, version: was, file: hubName, message: explainer.text('admin-nothing-to-save') };
  const hash = contentHash(ws.hub, ws.data);
  const same = await versionOfHash(hash);
  // A version is named: a Save with no name is refused (rows that say what a version says are that version, and its name).
  if (!same && !String(req.body?.name ?? '').trim()) throw new Error(explainer.text('versions-name-required'));
  nameVersion(same ? same.name : req.body?.name);
  const number = same ? same.number : await versions.next(was);
  if (!same) {
    const kept = structuredClone(ws.data);
    kept.__meta__.find((r) => r.MetaKey === VERSION_KEY).StringValue = String(number);
    await versions.record({ number, name: ws.get('__meta__', NAME_KEY)?.StringValue ?? null, hash, baseNumber: was, engine: runningEngine(), rows: kept });
  }
  ws.settle(number);
  return { rows, version: number, file: hubName, message: fill(explainer.text('admin-saved'), { rows: mine, number, file: hubName }) };
}
app.post('/api/town-admin/discard', route(() => write(async () => {
  ws.discard();
  engines.forgetSchema();
  return { message: fill(explainer.text('admin-discarded'), { number: ws.rulebookVersion() }), changes: ws.changes() };
})));

// ------------------------------------------------------------------ jobs: the long admin actions, in the background
// Rebuild, and each form's export and import (Excel, LinkML), take seconds to minutes. Each is a job: its POST
// starts it and answers at once, GET /api/town-admin/jobs/<kind> says how it is going, and the
// page polls that, so the page (and every other request) stays usable while it runs. One
// job of each kind at a time; the last one's outcome stays readable until the next starts.
const JOB_KINDS = new Set(['rebuild', ...['', 'concept-', 'tables-'].flatMap((form) => ['export', 'import', 'linkml-export', 'linkml-import'].map((job) => form + job))]);
const jobs = {};
function startJob(kind, run) {
  if (jobs[kind]?.running) throw new Error(`An ${kind} is already running`);
  const job = jobs[kind] = { kind, running: true, startedAt: new Date().toISOString(), finishedAt: null, ok: null, error: null, result: null };
  const finish = (fields) => Object.assign(job, fields, { running: false, finishedAt: new Date().toISOString() });
  Promise.resolve().then(() => run(job)).then(
    (result) => finish({ ok: true, result: result ?? null }),
    (e) => { console.error(`${kind}: ${e.message}`); finish({ ok: false, error: e.message }); });
  return jobView(job);
}
function jobView(job) {
  const { downloads, ...shown } = job;   // server-side paths stay here
  const until = job.finishedAt ? Date.parse(job.finishedAt) : Date.now();
  return { ...shown, seconds: Math.round((until - Date.parse(job.startedAt)) / 1000) };
}
app.get('/api/town-admin/jobs/:kind', route(async (req) => {
  const kind = req.params.kind;
  if (!JOB_KINDS.has(kind)) throw new Error(`There is no job ${kind}; there are ${[...JOB_KINDS].join(', ')}`);
  const view = jobs[kind] ? jobView(jobs[kind]) : { kind, running: false, startedAt: null, finishedAt: null, ok: null, error: null, result: null, seconds: 0 };
  if (kind === 'rebuild') view.tail = fs.existsSync(BUILD_LOG) ? fs.readFileSync(BUILD_LOG, 'utf8').split('\n').filter((l) => /\*\*\*\*|rror|ailed|\$ |reset\]/.test(l)).slice(-25) : [];
  return view;
}));

// The `effortless` command the jobs run. The app carries its own (the @effortlessapi/cli package in app/package.json,
// so a published stage has it too: it needs no login, and fetches the catalog's tools when it first runs). A
// machine's own is used when it is on the PATH; otherwise the app's is added after the PATH, and so is the folder of
// the node running this app (the preview starts the app with a trimmed PATH that has neither).
const cliEnv = () => {
  const folders = String(process.env.PATH || '').split(path.delimiter).filter(Boolean);
  if (folders.some((f) => fs.existsSync(path.join(f, 'effortless')))) return process.env;
  const own = [path.join(path.dirname(fileURLToPath(import.meta.url)), 'node_modules', '.bin')];
  try { own.push(path.dirname(fs.realpathSync(process.execPath))); } catch { /* no node of its own */ }
  const found = own.filter((f) => fs.existsSync(path.join(f, 'effortless')));
  return found.length ? { ...process.env, PATH: [...folders, ...found].join(path.delimiter) } : process.env;
};
function spawnLogged(cmd, args, cwd, logStream) {
  return new Promise((resolve) => {
    logStream.write(`\n$ ${cmd} ${args.join(' ')}   (in ${cwd})\n`);
    const child = spawn(cmd, args, { cwd, env: cliEnv(), stdio: ['ignore', 'pipe', 'pipe'] });
    child.stdout.pipe(logStream, { end: false });
    child.stderr.pipe(logStream, { end: false });
    child.on('error', (e) => { logStream.write(`${e.message}\n`); resolve(1); });
    child.on('close', (code) => resolve(code ?? 1));
  });
}
function effortless(args, cwd, timeoutMs = 420000) {
  return new Promise((resolve, reject) => {
    const child = spawn('effortless', args, { cwd, env: cliEnv(), stdio: ['ignore', 'pipe', 'pipe'] });
    let out = '';
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`effortless ${args[0]} did not finish within ${timeoutMs / 1000}s`)); }, timeoutMs);
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { out += d; });
    child.on('error', (e) => { clearTimeout(timer); reject(e); });
    child.on('close', (code) => { clearTimeout(timer); code === 0 ? resolve(out) : reject(new Error(`effortless ${args.join(' ')} exited ${code}:\n${out.split('\n').slice(-8).join('\n')}`)); });
  });
}
// What a job makes (a workbook to download, a file being imported) is in a folder of this running app's own, named for its port. Until 2026-12-17 every
// app started from this folder shared .run/<kind>, and each job began by emptying it: an app a test started emptied the folder under the owner's app
// between "exported" and the download, so the page said a workbook was downloaded and there was no file (exports-are-each-apps-own.test.mjs).
const freshDir = (name) => { const dir = path.join(RUN_DIR, String(PORT), name); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true }); return dir; };
// The live rows as a rulebook, taken when the job is asked for (not when it gets round to it).
const liveRulebookText = () => JSON.stringify(rulebookWithRows(ws.hub, ws.data), null, 1);

// ------------------------------------------------------------------ rebuild: effortless build, then the database
const BUILD_LOG = path.join(RUN_DIR, 'build.log');
app.post('/api/town-admin/jobs/rebuild', route(async () => {
  if (ws.changes().total) throw new Error('There are unsaved changes: save them to the rulebook (or discard them) before rebuilding from it');
  fs.mkdirSync(RUN_DIR, { recursive: true });
  return startJob('rebuild', async () => {
    const log = fs.createWriteStream(BUILD_LOG);
    // The build's last step (init-db) fails when the CLI drops the reset script's
    // executable bit (cr-20-02); the database is loaded by the shared runner instead.
    await spawnLogged('effortless', ['build'], PROJECT, log);
    const code = await spawnLogged('python3', [path.join(REPO, 'scripts/erb_project.py'), SLUG, '--reset-db'], REPO, log);
    log.end();
    if (code !== 0) throw new Error(`Loading the database exited ${code}; see ${path.relative(PROJECT, BUILD_LOG)}`);
    // The database was loaded again from the file: the versions after 1 went with it.
    await write(async () => { startFromFiles(); engines.forgetSchema(); });
  });
}));

// ------------------------------------------------------------------ a rulebook out to a file format, and back
// Excel and LinkML, both ways, for each form: the routes are with the forms, further down (FORMS).
// Tables, fields and formulas a workbook changed are reported, not applied: an import loads stored rows.
function schemaDifferences(tables, imported) {
  const differs = [];
  for (const [name, table] of Object.entries(tables)) {
    const other = imported.tables[name];
    if (!other) throw new Error(`The synced rulebook has no table ${name}`);
    for (const f of table.fields) {
      const o = other.byName[f.name];
      if (!o) differs.push(`${name}.${f.name} is missing`);
      else if ((o.formula || '') !== (f.formula || '')) differs.push(`${name}.${f.name}: formula changed`);
    }
    for (const o of other.fields) if (!table.byName[o.name]) differs.push(`${name}.${o.name} is new`);
  }
  return differs;
}

const IMPORT_TIMEOUT_MS = Number(process.env.XLSX_IMPORT_TIMEOUT_MS || 240000);   // a tool answers this rulebook in about 2 s; a cold start adds up to a minute

// ------------------------------------------------------------------ the concept form: the same ontology as ordinary tables
// The rulebook is in the ontology form (things, properties, statements). lib/concepts.mjs shows
// the same live rows as their concept rulebook (a table of individuals, a table per class, a
// table or a column per property, ERBTables and ERBFields) and writes an edit made there as the
// matching change of the ontology's rows. One store, two forms of it.
const conceptView = async (engine) => ({ ...(await concepts.view(engine)), ...fileState() });
app.get('/api/concepts', route(async (req) => { await takeFiles(engineOf(req)); return conceptView(engineOf(req)); }));
app.post('/api/concepts/edit', route((req) => write(async () => {
  const engine = engineOf(req);
  const result = await concepts.edit(engine, req.body);
  return { ...result, ...(await conceptView(engine)) };
})));
// The concept rulebook as a file of its own: what the tools that take a rulebook are handed.
app.get('/api/concepts/rulebook.json', async (req, res) => {
  try {
    const { concepts: document } = await concepts.view(engineOf(req));
    res.type('application/json').send(layOut(document));
  } catch (e) {
    console.error(e.message);
    res.status(400).json({ error: e.message });
  }
});
// A whole concept rulebook laid over the live rows (the body is the rulebook).
app.post('/api/concepts/rulebook', route((req) => write(async () => {
  const engine = engineOf(req);
  const result = await concepts.lay(engine, req.body);
  return { ...result, ...(await conceptView(engine)) };
})));

// ------------------------------------------------------------------ the ontology as OWL, and a reasoner's reading of it
// The same live rows as real OWL 2 in Turtle (lib/owl.mjs, the platform's orchestration/ontology_owl.py): the file an
// ontologist opens in Protege or hands to a reasoner. ?switched=1 writes only the axioms of the rules that are on.
const owlFileName = () => `${ws.get('__meta__', 'model_prefix')?.StringValue || SLUG}.ttl`;
app.get('/api/owl/ontology.ttl', async (req, res) => {
  try {
    const text = await owl.turtle(engineOf(req), { switched: req.query.switched === '1' });
    res.type('text/turtle').set('Content-Disposition', `${req.query.view === '1' ? 'inline' : 'attachment'}; filename="${owlFileName()}"`).send(text);
  } catch (e) {
    console.error(e.message);
    res.status(400).json({ error: e.message });
  }
});
// A Turtle file taken in: its classes, properties, axioms, individuals and facts become the ontology's, as unsaved
// changes to review. What the model cannot hold refuses the whole file, in the tool's own words.
app.post('/api/owl/import', express.text({ type: () => true, limit: '10mb' }), route((req) => write(async () => {
  const result = await owl.take(engineOf(req), req.body);
  // What the file changed, by the tool's own account (per table, the keys added, removed and changed): not the
  // count of everything unsaved, which may hold a reader's earlier changes.
  const rows = Object.values(result.imported).reduce((n, t) => n + t.added.length + t.removed.length + t.changed.length, 0);
  return { message: rows ? fill(explainer.text('owl-imported'), { rows }) : explainer.text('owl-imported-same'), rows, changes: ws.changes(), imported: result.imported, candidates: result.candidates };
})));
// HermiT reads the ontology as OWL (the axioms of the rules that are on) and its conclusions are held against this
// engine's, fact for fact. The words are the rulebook's; what is compared is the platform's (orchestration/owl_reasoner.py).
app.post('/api/owl/check', route(async (req) => {
  const engine = engineOf(req), r = await owl.check(engine);
  const T = (key, values = {}) => fill(explainer.text(key), values);
  const some = (list) => list.slice(0, 6).join('; ') + (list.length > 6 ? '…' : '');
  let message;
  if (!r.ran) message = T('owl-check-unavailable', { reason: r.reason });
  else if (!r.consistent) message = r.agree ? T('owl-check-agree-contradiction') : T('owl-check-differ-contradiction');
  else if (!r.here.consistent) message = T('owl-check-differ-consistent');
  else {
    message = r.agree ? T('owl-check-agree', { facts: r.here.facts })
      : T('owl-check-differ', { count: r.onlyHere.length + r.onlyReasoner.length, reasoner: some(r.onlyReasoner) || T('concepts-none'), here: some(r.onlyHere) || T('concepts-none') });
    if (r.pending.length) message += ' ' + T('owl-check-pending', { count: r.pending.length, facts: some(r.pending) });
    if (r.selfLinks.length) message += ' ' + T('owl-check-self', { count: r.selfLinks.length, facts: some(r.selfLinks.map((f) => f.join(' '))) });
    if (r.afterSelfLinks.length) message += ' ' + T('owl-check-after-self', { count: r.afterSelfLinks.length, facts: some(r.afterSelfLinks) });
  }
  return { ...r, message };
}));

// The competency questions, written from her explainer, asked of the ontology as it is now (orchestration/owl_reasoner.py ask).
app.post('/api/owl/ask', route(async (req) => owl.ask(engineOf(req))));

// The concept rulebook as a file: the concept form of version 1, which the build and Make v1 write
// (Save never does). That editor's own Save rewrites the file, and the file is then taken in (see "a
// file saved from outside this app"); "Load the concept rulebook file" does the same by hand, as
// unsaved changes of the ontology. A file that changed on disk since this app wrote, loaded or
// agreed with it is someone's edit: Make v1 leaves it alone until it is loaded or overwritten here.
const hashOfFile = (file) => (fs.existsSync(file) ? crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex') : null);
const conceptFileName = path.relative(PROJECT, CONCEPT_FILE);
// The hash of the file as this app last wrote, loaded or agreed with it. Not known until the
// first look (see firstLook): a file that says something other than the rulebook when the app
// starts was saved while the app was not looking, and is not passed over as already seen.
let conceptFileSeen;
// The file as it is now is the reader's to load or overwrite, and why: { hash, why }.
let conceptFileHeld = null;
// The version the file says, as this app last wrote, agreed with or took it in: 1 as the build and
// Make v1 write it, the next version once an editor's Save of it was taken in (the app never writes
// that version into the file, so its own __meta__ still says 1), and null once the rulebook file it
// was the concept form of is no longer version 1 (a rulebook file saved from outside was taken in). A
// file saved from another version than the rows are at waits for the reader.
let conceptFileVersion = 1;
let tablesFileHeld = null;            // the hash of a file the tables' rulebook editor saved that waits for the reader, with why
const tablesFileName = path.relative(PROJECT, TABLES_EDITOR_FILE);
// Where the mapping cannot run (a published site), the concept file is a build output nobody can load or
// rewrite from here, so it is not watched: no notice, and Make v1 leaves it alone.
function conceptFileState() {
  const now = hashOfFile(CONCEPT_FILE);
  if (!concepts.available()) return { file: conceptFileName, exists: now !== null, changedOnDisk: false, why: null };
  return { file: conceptFileName, exists: now !== null, changedOnDisk: now !== null && now !== conceptFileSeen,
    why: conceptFileHeld && conceptFileHeld.hash === now ? conceptFileHeld.why : null };
}
async function writeConceptFile(engine) {
  const { concepts: document } = await concepts.view(engine);
  fs.mkdirSync(path.dirname(CONCEPT_FILE), { recursive: true });
  const text = layOut(document);
  if (!fs.existsSync(CONCEPT_FILE) || fs.readFileSync(CONCEPT_FILE, 'utf8') !== text) fs.writeFileSync(CONCEPT_FILE, text, 'utf8');
  conceptFileSeen = hashOfFile(CONCEPT_FILE);
  conceptFileHeld = null;
  conceptFileVersion = ws.rulebookVersion();
}
// What Make v1 does with the file, and says about it. The other files are written either way.
async function saveConceptFile(engine) {
  if (!concepts.available()) return { written: false, message: '' };
  if (conceptFileState().changedOnDisk) return { written: false, message: fill(explainer.text('concepts-file-kept'), { file: conceptFileName }) };
  try {
    await writeConceptFile(engine);
    return { written: true, message: fill(explainer.text('concepts-file-written'), { file: conceptFileName }) };
  } catch (e) {
    console.error(`concept rulebook file: ${e.message}`);
    return { written: false, message: fill(explainer.text('concepts-file-failed'), { reason: e.message }) };
  }
}
app.post('/api/concepts/load-file', route((req) => write(async () => {
  if (!fs.existsSync(CONCEPT_FILE)) throw new Error(fill(explainer.text('concepts-file-missing'), { file: conceptFileName }));
  const engine = engineOf(req);
  const seen = hashOfFile(CONCEPT_FILE);
  const result = await concepts.lay(engine, JSON.parse(fs.readFileSync(CONCEPT_FILE, 'utf8')));
  conceptFileSeen = seen;
  conceptFileHeld = null;
  return { ...result, message: fill(explainer.text('concepts-file-loaded'), { file: conceptFileName, rows: ws.changes().mine }), ...(await conceptView(engine)) };
})));
// The concept file is the concept form of version 1, like the rulebook file: overwriting it from the
// rows here is putting it back to what version 1 says, so the rows must be version 1, all saved.
app.post('/api/concepts/write-file', route((req) => write(async () => {
  const engine = engineOf(req);
  if (ws.rulebookVersion() !== 1 || ws.changes().total) throw new Error(`The concept rulebook file is the concept form of version 1, the rulebook file, and the rows here are ${ws.changes().total ? 'not saved' : `version ${ws.rulebookVersion()}`}: switch to version 1 to write it, or make this version the new version 1 on the Versions page (Make v1), which writes it.`);
  await writeConceptFile(engine);
  return { message: fill(explainer.text('concepts-file-written'), { file: conceptFileName }), ...(await conceptView(engine)) };
})));

// ------------------------------------------------------------------ a file saved from outside this app
// Each form of the rulebook is a file, and its rulebook editor saves into it. While nothing is
// unsaved here, a file saved from outside (its editor, or by hand) is taken in the next time a
// page asks how things stand:
//   the rulebook file      is version 1 now: the rows are loaded from it and the candidate facts
//                          its things and properties imply are brought in line. No file is written;
//                          the versions kept in the database stay, and can be switched to.
//   the concept rulebook   is laid over the rows and saved, like any change made in the concept
//                          form: the next version, in the database. Only a file saved from the
//                          version the rows are at: laid over a later one it would undo what was
//                          saved since.
// Everything else waits for the reader, and the pages say so once (news): unsaved changes here,
// both files changed at once, a concept file saved from an earlier version, one the mapping
// refuses, and one that already said something else when this app started (there is no telling
// which of the two files is the newer).
let news = null;
const tell = (form, message, bad = false) => { news = { id: (news?.id || 0) + 1, at: Date.now(), form, message, bad }; };
let told = null;                      // what is waiting, as last said: said once, until it changes
let hubRefused = null;                // the hash of a rulebook file that could not be taken in: not tried again
const hubName = path.relative(PROJECT, HUB);
const conceptFileText = () => JSON.parse(fs.readFileSync(CONCEPT_FILE, 'utf8'));
const hold = (hash, why) => { conceptFileHeld = { hash, why }; return why; };
// A file caught while it is being written does not parse yet. It is looked at again at the
// next look, and refused only once it has lain like that for a few seconds.
const stillBeingWritten = (file) => {
  try { JSON.parse(fs.readFileSync(file, 'utf8')); return false; } catch (e) { return Date.now() - fs.statSync(file).mtimeMs < 5000; }
};
const changedText = (why) => [fill(explainer.text('concepts-file-changed'), { file: conceptFileName }), why].join(' ');

// The first look at the concept file, before the first request is answered. A file that says
// what the rulebook says is the one this app would have written, so it counts as seen. Laying
// it over the rows shows whether it does: nothing changes. It takes an engine that can compute
// (whichever the request named); with none, nothing is decided and the next request looks again.
let looked = null;
function firstLook() {
  looked ??= write(async () => {
    const usable = (await engines.list()).find((e) => e.ok);
    if (!usable) { looked = null; return; }
    const engine = engines.get(usable.id);
    // The stored rulebook is the town (owner, 2026-12-18): the town model's file is never laid over it. Until this date it
    // was, here and at the start of every build ("the town model is the whole truth", 2026-12-02); the model's rulebook
    // editor saves a town in progress into that file, and a file that the stored rulebook's properties no longer matched
    // was refused, tried again on every request, and moved every row's version each time
    // (testing/app/stored-rulebook-is-the-town.test.mjs).
    const hash = hashOfFile(CONCEPT_FILE);
    conceptFileSeen = null;
    // A copy was handed its town over the build's files, so the build's concept file says another town: the copy writes its own, and holds nothing.
    if (AS_TOWN) { if (concepts.available()) await writeConceptFile(engine); else conceptFileSeen = hash; return; }
    if (hash === null) return;
    if (!concepts.available()) { conceptFileSeen = hash; return; }
    const snapshot = ws.snapshot();
    try {
      await concepts.lay(engine, conceptFileText());
      if (ws.changes().total === 0) { conceptFileSeen = hash; conceptFileVersion = ws.rulebookVersion(); } else hold(hash, explainer.text('file-held-start'));
    } catch (e) {
      console.error(`concept rulebook file: ${e.message}`);
      hold(hash, fill(explainer.text('file-held-refused'), { reason: e.message }));
    } finally {
      ws.restore(snapshot);
    }
  });
  return looked;
}

// The rulebook file saved from outside, with nothing unsaved here. When it reads differently it is the
// new version 1: its rows are the rows, brought in line with the candidate facts its things and
// properties imply. Nothing is written. Says what was taken, or nothing when the file was only
// rewritten (the rows stay the version they are at). Runs inside a write.
async function takeHub(engine) {
  const { edited, undo } = ws.takeFile();
  if (!edited) return null;                                              // rewritten, saying the same
  try {
    engines.forgetSchema();
    syncCandidates(ws, (await explainer.nextNumbers(engine)).candidate);
    ws.settle(1);
  } catch (e) {
    undo();
    engines.forgetSchema();
    throw e;
  }
  remember();
  conceptFileVersion = null;                                             // the concept form of the file before it
  return fill(explainer.text('file-taken-hub'), { file: hubName, number: 1 });
}

// ------------------------------------------------------------------ a conflict: the reader chooses which version to keep
// The rulebook file changed on disk and was not taken in by itself (there are unsaved changes here,
// the concept file changed too, or the file was refused). Nothing is lost until the reader chooses,
// and neither choice writes a file:
//   mine  the file is version 1 now, and the rows here are kept as a version in the database, unless
//         they say what a version already says (the file's own among them).
//   file  the unsaved changes here are dropped and the file is taken in as it is when nothing is
//         unsaved (takeHub).
function conflict() {
  if (!ws.hubChangedOnDisk() || stillBeingWritten(HUB)) return null;
  const unsaved = ws.changes().total;
  return { file: hubName, unsaved, version: ws.rulebookVersion(),
    message: fill(explainer.text(unsaved ? 'conflict-unsaved' : 'conflict-saved'), { file: hubName, count: unsaved, number: ws.rulebookVersion() }),
    keepMine: fill(explainer.text('conflict-keep-mine'), { number: ws.rulebookVersion() }),
    keepFile: explainer.text(unsaved ? 'conflict-keep-file-drop' : 'conflict-keep-file') };
}
app.post('/api/town-admin/conflict', route((req) => write(async () => {
  const keep = req.body?.keep;
  if (keep !== 'mine' && keep !== 'file') throw new Error(`keep is mine or file, not ${JSON.stringify(keep ?? null)}`);
  if (!ws.hubChangedOnDisk()) throw new Error(fill(explainer.text('conflict-none'), { file: hubName }));
  const engine = engineOf(req);
  if (keep === 'file') {
    ws.discard();                                                        // the unsaved changes go; the file is not read yet
    const taken = await takeHub(engine);
    return { message: [explainer.text('conflict-kept-file'), taken || fill(explainer.text('conflict-file-same'), { file: hubName })].join(' '), ...fileState() };
  }
  // A file that is not a rulebook (it does not parse, it has no version) cannot be version 1: said, and
  // the rows here are kept all the same.
  let kept;
  try {
    ws.takeFile({ keepRows: true });
    rememberFile(ws.hub);
    conceptFileVersion = null;
    kept = explainer.text('conflict-file-kept');
  } catch (e) { kept = fill(explainer.text('conflict-file-not-kept'), { reason: e.message }); }
  const saved = await saveAll({ body: { name: fill(explainer.text('versions-name-conflict'), { file: hubName }) } }, { force: true });
  return { ...saved, message: [fill(explainer.text('conflict-kept-mine'), { file: hubName, number: saved.version }), kept].filter(Boolean).join(' '), ...fileState() };
})));

async function takeFiles(engine) {
  await writing.catch(() => {});
  const waiting = () => {
    const hubHash = ws.hubHashOnDisk(), hash = hashOfFile(CONCEPT_FILE);
    const tablesHash = hashOfTablesFile();       // the tables as their rulebook editor saved them (its folder's file)
    return { hubHash, hash, tablesHash, hub: hubHash !== ws.hub.hash, concept: concepts.available() && hash !== null && hash !== conceptFileSeen, tables: tablesHash !== null && tablesHash !== tablesFileSeen };
  };
  // What waits for the reader is said once.
  const wait = (w, form, message) => {
    const key = [w.hub && w.hubHash, w.concept && w.hash, w.tables && w.tablesHash, message].join('|');
    if (told !== key) { told = key; tell(form, message, true); }
  };
  const first = waiting();
  if (!first.hub && !first.concept && !first.tables) return;
  if (conceptFileSeen === undefined) return;                                   // no engine could take the first look yet
  if (first.hub ? first.hubHash === hubRefused : first.concept ? conceptFileHeld?.hash === first.hash : tablesFileHeld === first.tablesHash) return;   // already the reader's, and said
  let taking = null;
  try {
    await write(async () => {
      const w = waiting();
      if (!w.hub && !w.concept && !w.tables) return;
      if (w.hub && w.hubHash === hubRefused) return;
      if ((w.hub && stillBeingWritten(HUB)) || (w.concept && stillBeingWritten(CONCEPT_FILE)) || (w.tables && !w.hub && !w.concept && stillBeingWritten(TABLES_EDITOR_FILE))) return;
      if (w.hub && w.concept) return wait(w, 'ontology', explainer.text('files-both-changed'));
      if (w.hub && ws.changes().total) return wait(w, 'ontology', explainer.text('admin-hub-changed'));
      if (w.hub) {
        taking = { form: 'ontology', hubHash: w.hubHash };
        const message = await takeHub(engine);
        if (message) tell('ontology', message);
        return;
      }
      // The tables as their rulebook editor saved them: what they say is taken the way a workbook of them is (FORMS.tables: the ontology they
      // state, and what their one row of switches and settings says), and kept as the next version.
      if (!w.concept) {
        if (tablesFileHeld === w.tablesHash) return;
        const file = tablesFileName;
        const holdTables = (why) => { tablesFileHeld = w.tablesHash; return wait(w, 'tables', why); };
        // Saved from the editor that follows the town, handed these very rows (unsaved changes and all) and with nothing changed here
        // since: what it says is those rows and the editor's own change, so nothing here is lost by taking it.
        const fromEditor = !!editorLevelled && editorLevelled.version === ws.version && editorLevelled.builtAt !== null && (await editorBuiltAt()) === editorLevelled.builtAt;
        const unsaved = ws.changes().total;
        if (unsaved && !fromEditor) return wait(w, 'tables', fill(explainer.text('file-tables-waiting-unsaved'), { file }));
        if (!fromEditor && editorLevelled?.rulebookVersion !== ws.rulebookVersion()) return holdTables(fill(explainer.text('file-tables-held-base'), { file, number: ws.rulebookVersion() }));
        taking = { form: 'tables', tablesHash: w.tablesHash };
        const before = ws.snapshot();
        saidByTables((await tables.take(engine, TABLES_EDITOR_FILE)).said);
        tablesFileSeen = w.tablesHash;                                   // the file is what this app compares with now
        tablesFileHeld = null;
        const made = madeSince(before);
        if (fromEditor) editorLevelled = { ...editorLevelled, version: ws.version };   // the editor holds these rows now: its next Save is taken too
        // Over unsaved changes the editor's change joins them, unsaved: a Save is the reader's (the rows here were not theirs to name).
        if (unsaved) { if (made) tell('tables', fill(explainer.text('file-taken-tables-unsaved'), { file, rows: made })); return; }
        const { total: rows, mine } = ws.changes();
        if (rows) await saveAll({ body: { name: fill(explainer.text('versions-name-from-file'), { file }) } });   // the next version, in the database
        if (editorLevelled) editorLevelled = { ...editorLevelled, rulebookVersion: ws.rulebookVersion() };
        if (rows) tell('tables', fill(explainer.text('file-taken-tables'), { file, rows: mine, number: ws.rulebookVersion() }));
        return;
      }
      // The concept rulebook file.
      if (conceptFileHeld?.hash === w.hash) return;                      // already the reader's, and said
      if (ws.changes().total) return wait(w, 'concept', changedText(explainer.text('file-waiting-unsaved')));
      taking = { form: 'concept', hash: w.hash };
      const document = conceptFileText();
      const base = conceptFileVersion;
      if (base === null) return wait(w, 'concept', changedText(hold(w.hash, fill(explainer.text('file-held-earlier'), { file: hubName }))));
      if (base !== ws.rulebookVersion()) {
        return wait(w, 'concept', changedText(hold(w.hash, fill(explainer.text('file-held-base'), { base, number: ws.rulebookVersion() }))));
      }
      await concepts.lay(engine, document);
      const { total: rows, mine } = ws.changes();
      if (rows) await saveAll({ body: { name: fill(explainer.text('versions-name-from-file'), { file: conceptFileName }) } });   // the next version, in the database
      conceptFileSeen = w.hash;
      conceptFileHeld = null;
      conceptFileVersion = ws.rulebookVersion();
      if (!rows) return;                                                 // rewritten, saying the same
      tell('concept', fill(explainer.text('file-taken-concept'), { file: conceptFileName, rows: mine, number: ws.rulebookVersion() }));
    });
  } catch (e) {
    // Nothing was taken (the write was undone). The file stays as it is and waits for the reader.
    if (!taking) throw e;
    console.error(`${taking.form} file saved from outside: ${e.message}`);
    if (taking.form === 'tables') { tablesFileHeld = taking.tablesHash; tell('tables', fill(explainer.text('file-tables-refused'), { file: tablesFileName, reason: e.message }), true); }
    else if (taking.form === 'concept') tell('concept', changedText(hold(taking.hash, fill(explainer.text('file-held-refused'), { reason: e.message }))), true);
    else { hubRefused = taking.hubHash; tell('ontology', fill(explainer.text('file-refused-hub'), { file: hubName, reason: e.message }), true); }
  }
}

// ------------------------------------------------------------------ the conversation
// The town's settings: each number a class the town works out reads (ClassDefinitions.MinCountFrom names the field of the world row), with what
// the class means, which says what the number is for.
const townSettings = () => ws.rows('ClassDefinitions').filter((d) => d.MinCountFrom).map((d) => ({ field: String(d.MinCountFrom).split('.').pop(), says: `${d.Label}: ${d.Meaning ?? ''}`.trim() }));
// The conversation (the Discuss stop): a language model that changes the town with the operations below, which are the ones the
// pages use. Each is one write, so each is one change that can be undone and saved.
const kept = write;
const discuss = createDiscuss({
  actionsFor: (req) => {
    const engine = engineOf(req);
    const sentence = (f) => `${f.subject_label} ${f.property_label} ${f.object_text}`;
    // Every change the conversation makes is computed before it is kept: the town's tables (what every page asks) and the stored rulebook's own
    // engine. One the town cannot be computed with is refused, with the platform's own words for why, and undone (write restores the rows).
    const write = (fn) => kept(async () => { const said = await fn(); await townNow(req); await explainer.page(engine); return said; });
    const rowsOf = (table) => { const t = ws.table(table); return (table === 'Statements' ? ws.rows(table).filter((r) => r.IsStated) : ws.rows(table)).map((r) => Object.fromEntries(t.stored.filter((f) => r[f] !== null && r[f] !== undefined && r[f] !== '').map((f) => [f, r[f]]))); };
    const rail = (op, words) => write(async () => { await changeTown(req, [op]); return words(); });
    return {
      // One of the ontology's own tables: what it is, its fields with what each means (the rulebook's own descriptions), and its rows.
      readTable: ({ table }) => { const name = railOf(table), t = ws.table(name); return JSON.stringify({ table: name, says: t.description, key: t.key,
        fields: t.fields.filter((f) => f.stored).map((f) => ({ name: f.name, holds: f.relatedTo ? `the ${ws.table(f.relatedTo).key} of a row of ${f.relatedTo}` : f.datatype, says: f.description })), rows: rowsOf(name) }); },
      addRow: ({ table, values }) => rail({ op: 'add', table, values }, () => `Added a row to ${railOf(table)}: ${JSON.stringify(values)}`),
      changeRow: ({ table, key, values }) => rail({ op: 'change', table, key, values }, () => `Changed ${key} of ${railOf(table)}: ${JSON.stringify(values)}`),
      removeRow: ({ table, key }) => rail({ op: 'remove', table, key }, () => `Removed ${key} from ${railOf(table)}`),
      // The town as it is now: who is in it and what each is, what is stated, what the rules conclude and what clashes (as the town's tables
      // answer them: townNow, what every page asks), the rules, the kinds of fact, and the settings a class reads.
      async describe() {
        const page = await explainer.page(engine), t = await townNow(req);
        return JSON.stringify({
          individuals: t.individuals.map((i) => ({ id: i.id, name: i.label, classes: [...new Set(t.isA.filter((m) => m.individual === i.id).map((m) => m.class))] })),
          classes: t.classes.map((c) => ({ id: c.id, name: c.label, ...(c.subClassOf ? { kind_of: c.subClassOf } : {}) })),
          stated_facts: page.facts.filter((f) => f.is_in_effect).map((f) => ({ id: f.statement_id, sentence: sentence(f) })),
          rules: [...page.rules, ...page.addedRules].map((r) => ({ id: r.rule_id, name: r.label, on: r.is_enabled, says: r.explanation })),
          concluded: [...t.links.filter((l) => l.concluded && !l.stated).map((l) => `${l.subject}|${l.property}|${l.object}`), ...t.isA.filter((m) => m.concluded && !m.stated).map((m) => `${m.individual}|isA|${m.class}`)],
          contradictions: t.checks.map((c) => `${c.kind}: ${c.subject} ${c.terms}${c.object == null ? '' : ` ${c.object}`}`),
          properties: ws.rows('Properties').map((p) => ({ id: p.PropertyId, label: p.Label, holds: p.PropertyKind === 'datatype' ? 'a value' : 'a link to another individual' })),
          settings: townSettings().map((x) => ({ name: x.field, says: x.says, value: t.world[x.field] })),
        });
      },
      stateFact: ({ subject, property, object }) => write(async () => {
        const named = (x) => ws.get('Things', x)?.Label ?? x;      // an id from describe_town is as good as a name
        // What somebody is, is a class there is: a name that is none is refused, with how the conversation adds one.
        if (ws.get('Properties', property)?.PropertyKind === 'type' && !explainer.classSaid(object)) {
          throw new Error(`"${object}" is not a class of this town (the classes are: ${ws.rows('Things').filter((x) => x.Kind === 'class').map((x) => x.Label).join(', ')}). Nothing was stated. To make it a class, call add_class first, then state the fact again.`);
        }
        const r = await explainer.addFact(engine, { subject: named(subject), property, object: ws.get('Properties', property)?.PropertyKind === 'datatype' ? object : named(object) }, { anyProperty: true });
        return r.added ? `Stated: ${subject} ${ws.get('Properties', property).Label} ${object}${r.message ? ` (${r.message})` : ''}` : (r.message || 'Nothing was stated: a fact needs a subject, a property and an object, and a thing cannot be linked to itself');
      }),
      unstateFact: ({ statement_id }) => write(async () => { await explainer.switchFact(engine, statement_id, false); return `Switched off: ${statement_id}`; }),
      switchRule: ({ rule, on }) => write(async () => { explainer.switchRule(rule, on); return `The ${rule} rule is ${on ? 'on' : 'off'}`; }),
      addPerson: ({ name }) => write(async () => { const r = await explainer.addThing(engine, name); return r.created ? `Added ${name}` : `${name} is already in the town`; }),
      // A class the town did not have, optionally a kind of another class: the pages' own change (changeTown, op class).
      addClass: ({ name, kind_of }) => write(async () => {
        const was = explainer.classSaid(name);
        // (a class there is already, with a kind named: that is the change the reader asked for, not a second class)
        await changeTown(req, [was && kind_of != null ? { op: 'class', class: was.ThingId, subClassOf: kind_of } : { op: 'class', label: name, subClassOf: kind_of }]);
        const made = explainer.classSaid(name), isA = ws.rows('Properties').find((p) => p.PropertyKind === 'type');
        const kind = made.SubClassOf ? ` a kind of ${ws.need('Things', made.SubClassOf).Label}` : ' a kind of nothing';
        return was ? `${made.Label} is${kind} now` : `Added the class ${made.Label},${kind}: say somebody is one with state_fact, property ${isA.PropertyId}, object ${made.Label}`;
      }),
      // A class there is, changed: what it is a kind of (none: a kind of nothing), or its name in words.
      changeClass: ({ class: cls, kind_of, label }) => write(async () => {
        await changeTown(req, [{ op: 'class', class: cls, ...(kind_of !== undefined ? { subClassOf: /^(none|nothing)$/i.test(String(kind_of).trim()) ? null : kind_of } : {}), ...(label !== undefined ? { newLabel: label } : {}) }]);
        const now = explainer.classSaid(label ?? cls);
        return `${now.Label} is ${now.SubClassOf ? `a kind of ${ws.need('Things', now.SubClassOf).Label}` : 'a kind of nothing'} now`;
      }),
      // A kind of fact, said of any class or of none (owner, 2026-12-19: "Remove this limit": applies_to took only person or school): a row of Properties
      // like any other, written by the rails, so the town is computed with it before it is kept.
      addProperty: ({ label, type, applies_to, range, symmetric, transitive }) => write(async () => {
        const id = String(label).toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join('');
        if (!id || !/^[a-z]/.test(id)) throw new Error('A property needs a name that starts with a letter');
        if (ws.get('Properties', id)) throw new Error(`There already is a property ${id}: change it with change_row on Properties`);
        if ((symmetric || transitive) && type !== 'link') throw new Error('Only a link between individuals can be symmetric or transitive');
        const domain = applies_to ? explainer.classSaid(applies_to === 'person' ? 'Person' : applies_to === 'school' ? 'School' : applies_to) : null;
        if (applies_to && !domain) throw new Error(`"${applies_to}" is not a class of this town: add it first, or leave applies_to out`);
        const ended = range ? explainer.classSaid(range) : null;
        if (range && !ended) throw new Error(`"${range}" is not a class of this town`);
        const datatype = { text: 'xsd:string', number: 'xsd:integer', 'yes/no': 'xsd:boolean' }[type];
        await changeTown(req, [{ op: 'add', table: 'Properties', values: { PropertyId: id, Label: label, PropertyKind: type === 'link' ? 'object' : 'datatype', Datatype: type === 'link' ? null : datatype,
          IsUserAddable: true, HasOneCurrentValue: type !== 'link', IsSymmetric: symmetric === true, IsTransitive: transitive === true, IsOutOfOntology: false, IsCarried: false,
          DomainClass: domain ? domain.ThingId : null, RangeClass: ended ? ended.ThingId : null, InputName: label } }]);
        return `Added the property ${id} ("${label}")${domain ? `, said of a ${domain.Label}` : ''}: state facts with it using the id ${id}${symmetric || transitive ? ', and switch its rule on to see what it concludes' : ''}`;
      }),
      setSetting: ({ name, value }) => write(async () => {
        const setting = townSettings().find((x) => x.field === name);
        if (!setting) throw new Error(`There is no setting ${name}`);
        await changeTown(req, [{ op: 'set', values: { [name]: Number(value) } }]);
        return `${name} is ${value}: ${setting.says}`;
      }),
    };
  },
});
app.post('/api/discuss', route((req) => discuss.chat(req.body.messages, req)));
// ------------------------------------------------------------------ each form out to a file format, and back (the catalog's own tools)
// A form (the ontology form, the concept form, the town's model) is handed to a catalog tool as a rulebook file,
// and a rulebook a tool writes back is taken the form's own way. One description of each form, used by every
// format: Excel (rulebook-to-xlsx, xlsx-to-rulebook) and LinkML (rulebook-to-linkml, linkml-to-rulebook).
//   rulebook(engine): the live rows as a rulebook, taken when the job is asked for (not when it gets round to it).
//   take(engine, file, version, words, more): the rulebook a tool wrote, loaded as unsaved changes. The tool runs
//   outside the write queue, so edits are not held up meanwhile; if the rows changed while it ran, loading its
//   answer would undo that change, so the import refuses. Tables, fields and formulas a file changed are
//   reported, not applied: an import loads stored rows.
// What the one Reasoning row of the town's tables says, set on the stored rulebook's own rows: a rule's switch, a
// property's place in the ontology, a setting of the one world row (the same name in both). Only what differs is
// written. Which field of the tables says which is the platform's to know (reasoning.py said); the rows are ours.
function saidByTables({ rules, properties, settings }) {
  for (const [id, on] of Object.entries(rules)) {
    const rule = ws.get('Rules', id);
    if (!rule) throw new Error(`The tables switch the rule ${id}, which the rulebook's Rules table does not have`);
    if ((rule.IsEnabled === true) !== on) explainer.switchRule(id, on);
  }
  for (const [id, isIn] of Object.entries(properties)) {
    const property = ws.get('Properties', id);
    if (!property) throw new Error(`The tables switch the property ${id}, which the rulebook's Properties table does not have`);
    if ((property.IsOutOfOntology !== true) !== isIn) ws.patch('Properties', id, { IsOutOfOntology: !isIn });
  }
  const worlds = ws.rows('Graphs');
  if (worlds.length !== 1) throw new Error(`The rulebook's Graphs table holds ${worlds.length} rows; it describes exactly one world`);
  for (const [field, value] of Object.entries(settings)) {
    if (!ws.tables.Graphs.byName[field]) throw new Error(`The tables have the setting ${field}, which is no field of the rulebook's one world row (Graphs)`);
    if ((worlds[0][field] ?? null) !== (value ?? null)) ws.patch('Graphs', worlds[0][ws.tables.Graphs.key], { [field]: value });
  }
}

const FORMS = {
  ontology: {
    jobs: '', working: 'working-rulebook.json', name: () => SLUG, engine: () => null,
    rulebook: async () => liveRulebookText(),
    take(engine, file, version, words, more) {
      const imported = readHub(file);
      const schemaDiffers = schemaDifferences(ws.tables, imported);
      return write(async () => {
        if (ws.version !== version) throw new Error(explainer.text(words.stale));
        const before = ws.snapshot();
        ws.replaceAll(storedRows(imported));
        const changes = ws.changes();
        return { message: fill(explainer.text(words.imported), { rows: madeSince(before) }), changes, schemaDiffers, ...more };
      });
    },
  },
  // The concept rulebook: an edit made in the file comes back as the matching change of the ontology's rows.
  concept: {
    jobs: 'concept-', working: 'working-concepts.json', name: () => `${SLUG}-concepts`, engine: (req) => engineOf(req),
    rulebook: async (engine) => JSON.stringify((await concepts.view(engine)).concepts, null, 1),
    take(engine, file, version, words) {
      const synced = JSON.parse(fs.readFileSync(file, 'utf8'));
      return write(async () => {
        if (ws.version !== version) throw new Error(explainer.text(words.stale));
        const before = ws.snapshot();
        const result = await concepts.lay(engine, synced);
        const changes = ws.changes();
        return { ...result, message: fill(explainer.text(words.imported), { rows: madeSince(before) }), changes };
      });
    },
  },
  // The town as tables, written from the live rows by the platform with the formulas that conclude what the axioms
  // state (lib/tables.mjs). What a file of them says comes back as the ontology it states, laid over the rows the way
  // an OWL file is, and as what its one Reasoning row says: the platform reads both, and saidByTables applies the row.
  tables: {
    jobs: 'tables-', working: 'working-tables.json', name: () => `${SLUG}-tables`, engine: (req) => engineOf(req),
    rulebook: (engine) => tables.rulebook(engine),
    take(engine, file, version, words, more) {
      return write(async () => {
        if (ws.version !== version) throw new Error(explainer.text(words.stale));
        const before = ws.snapshot();
        const result = await tables.take(engine, file);
        saidByTables(result.said);
        return { message: fill(explainer.text(words.imported), { rows: madeSince(before) }), changes: ws.changes(), imported: result.imported, schemaDiffers: [], ...more };
      });
    },
  },
};
// The rulebook as the rows here make it now, unsaved changes included, laid out the way its file is saved (the file page shows this first, and the file as it is
// saved on request: owner, 2026-12-13, "the rulebook does NOT match the current town"). Each form's own `rulebook` is the one writer of it, as for Excel and LinkML.
// The town's tables computed by the request's engine, the way the stored rulebook is (lib/tables-engine.mjs): the facts
// that hold in them, which are conclusions, the checks that fail and the totals; and every table with every computed value.
const tablesEngine = createTablesEngine({ tables, ws, projectDir: PROJECT, repoRoot: REPO, workDir: path.join(RUN_DIR, 'tables-engine'), effortless, databaseUrl: DATABASE_URL, engineRows: () => ws.rows('Engines') });
const engineIdOf = (req) => req.get('X-ERB-Backend') || req.query.backend || runningEngine();
// (the words of the pages that show the town: the app's own, and any the rulebook file has that the running app lacks, as textsOf does for PageTexts)
const townTexts = () => ({ ...wordsOfFile(HUB, 'TownTexts', 'TownTextId'), ...Object.fromEntries(ws.rows('TownTexts').map((r) => [r.TownTextId, r.Text])) });
app.get('/api/tables/facts', route((req) => tablesEngine.facts(engineOf(req), engineIdOf(req))));
// The town's closed-world checks as SHACL, written by the platform from the tables as they are now (the OWL stop shows them beside the ontology's Turtle).
app.get('/api/tables/shapes.ttl', async (req, res) => {
  try { res.type('text/turtle').attachment('town.shapes.ttl').send(await tables.shapes(await tablesEngine.written(engineOf(req)))); } catch (e) { console.error(e.message); res.status(500).type('text/plain').send(e.message); }
});
app.get('/api/tables/rows', route((req) => tablesEngine.rows(engineOf(req), engineIdOf(req))));
// The tables as a page lists them (the Postgres stop): each with its fields and every value, and the property a class is said with.
app.get('/api/tables/view', route(async (req) => {
  await takeFiles(engineOf(req));
  const view = await tablesEngine.view(engineOf(req), engineIdOf(req));
  const label = ws.rows('Engines').find((e) => e.EngineId === view.by)?.Label ?? view.by;
  return { ...view, computedBy: label, engine: view.by, classProperty: ws.rows('Properties').find((r) => r.PropertyKind === 'type')?.PropertyId ?? null, texts: townTexts() };
}));
app.post('/api/tables/conformance', route((req) => tablesEngine.compare(engineOf(req))));

// ------------------------------------------------------------------ the town, as a page asks about it
// What a page that shows the town reads (the street; the graph beside a stop). Everything that follows from the facts is
// the answer of the town's tables, which the platform writes from the stored rulebook's rows, read through the tables' own
// contract (lib/tables-engine.mjs): which links hold, who is of which class, which values are said, which are stated and
// which a rule concluded, which checks fail. A page asks by property and by class and names no table. Beside it, what is
// stored and is no conclusion: who is in town with their picture, the one world row (the settings, and what the pages
// show), the classes, properties and rules there are, the catalogs of the pages, and the pages' words.
const metaList = (key) => { const row = ws.get('__meta__', key); if (!row?.JsonValue) throw new Error(`The rulebook's __meta__ has no list ${key}`); return JSON.parse(row.JsonValue); };
const worldRow = () => { const rows = ws.rows('Graphs'); if (rows.length !== 1) throw new Error(`The rulebook's Graphs table holds ${rows.length} rows; it describes exactly one town`); return rows[0]; };
async function townNow(req) {
  const engine = engineOf(req);
  // The answer is laid over the rows it was computed from: a change that lands while it is computed is asked for again.
  let facts, things;
  for (let asked = 1; ; asked++) {
    const at = ws.version;
    facts = await tablesEngine.facts(engine, engineIdOf(req));
    things = await engine.read('Things', ['ThingId', 'Label', 'Kind', 'SortOrder', 'Portrait', 'PortraitImage', 'PortraitName', 'PortraitPage', 'Badge', 'IsCarried', 'SubClassOf']);
    if (ws.version === at && facts.rowsAt === at) break;
    if (asked >= 6) throw new Error('The town changed six times while it was being computed: ask again in a moment');
  }
  const inOrder = (rows) => [...rows].sort((a, b) => (Number(a.SortOrder) || 0) - (Number(b.SortOrder) || 0));
  return {
    individuals: inOrder(things.filter((t) => t.Kind === 'individual')).map((t) => ({ id: t.ThingId, label: t.Label, sortOrder: t.SortOrder, portrait: t.Portrait ?? null, image: t.PortraitImage || null, portraitName: t.PortraitName ?? null, portraitPage: t.PortraitPage ?? null })),
    classes: inOrder(things.filter((t) => t.Kind === 'class')).map((t) => ({ id: t.ThingId, label: t.Label, badge: t.Badge ?? null, carried: t.IsCarried === true, subClassOf: t.SubClassOf ?? null })),
    links: facts.links, isA: facts.classes, values: facts.values, checks: facts.checks, totals: facts.totals, totalsAt: facts.totalsAt, kinds: facts.kinds, checkKinds: facts.checkKinds, gaps: facts.gaps, schema: facts.schema,
    portraits: inOrder(ws.rows('Portraits')),
    world: { ...worldRow() },
    definitions: inOrder(ws.rows('ClassDefinitions')), properties: inOrder(ws.rows('Properties')), rules: inOrder(ws.rows('Rules')),
    street: { features: inOrder(ws.rows('StreetFeatures')), groups: inOrder(ws.rows('StreetFeatureGroups')), settings: metaList('street-settings') },
    picks: { groups: inOrder(ws.rows('PickGroups')), links: ws.rows('PickLinks') },
    texts: townTexts(),
    engine: facts.by, ms: facts.ms,
    unsaved: ws.changes().total, conflict: conflict(), version: ws.rulebookVersion(), hash: contentHash(ws.hub, ws.saved),
  };
}
app.get('/api/town', route(async (req) => { await takeFiles(engineOf(req)); return townNow(req); }));
// A change to the town, said as what it is: a fact stated or taken back, a rule or a kind of fact switched, a value of the one
// world row set. Each is the stored rulebook's own operation (the ones her page's Add fact form and rule switches use), all of
// a request in one write, so it is undone and saved like any other change.
//   { op: 'state' | 'unstate', subject, property, object }      a link between two individuals
//   { op: 'state' | 'unstate', subject, property, value }       a value
//   { op: 'rule', rule, on }    { op: 'property', property, on }    { op: 'set', values: { <a field of the world row>: value } }
//   { op: 'join', label, portrait? }    { op: 'leave', id }    { op: 'rename', id, label }    { op: 'portrait', id, portrait }
// What a page may set on the world row is what rows say it may: a street feature's switch, a defined class's switch and the
// setting it reads, and the street's own settings (__meta__ street-settings).
const settable = () => new Set([...ws.rows('StreetFeatures').map((r) => r.SwitchField), ...ws.rows('ClassDefinitions').flatMap((r) => [r.SwitchField, r.MinCountFrom ? String(r.MinCountFrom).split('.').pop() : null]),
  ...metaList('street-settings')].filter(Boolean));
// The ontology's own tables, which the rails may write (the rulebook says which: __meta__ ontology-tables), and the ones whose rows are the
// town's own once a town wrote them.
const railOf = (name) => { const tables = metaList('ontology-tables'); if (!tables.includes(String(name))) throw new Error(`${JSON.stringify(name)} is not one of the ontology's tables: they are ${tables.join(', ')}`); return ws.table(String(name)).name; };
const OWN_WHEN_WRITTEN = new Set(['ClassDefinitions', 'PropertyAxioms']);
async function changeTown(req, ops) {
  const engine = engineOf(req);
  if (!Array.isArray(ops) || !ops.length) throw new Error('Send the changes as a list of { op, ... }');
  const next = await explainer.nextNumbers(engine);
  const spaced = (id) => String(id).replace(/([a-z0-9])([A-Z])/g, '$1 $2');       // a portrait's id as a name (BremenHigh: Bremen High)
  const unwornPortrait = (typed) => {
    const k = typed.toLowerCase(), worn = new Set(ws.rows('Things').map((t) => t.Portrait).filter(Boolean));
    return ws.rows('Portraits').find((r) => !worn.has(r.PortraitId) && (spaced(r.PortraitId).toLowerCase() === k || String(r.DisplayName || '').toLowerCase() === k));
  };
  const individual = (id) => { const t = ws.need('Things', String(id)); if (t.Kind !== 'individual') throw new Error(`${id} is a ${t.Kind}, not somebody or something in town`); return t.ThingId; };
  const factOf = (op) => {
    const prop = ws.need('Properties', String(op.property)), literal = prop.PropertyKind === 'datatype';
    if (literal && op.value == null) throw new Error(`${prop.Label} is said of a value: send value`);
    const value = literal ? String(op.value).trim() : null;
    if (literal && value === '') throw new Error(`${prop.Label} needs a value`);
    if (literal && prop.Datatype === 'xsd:integer' && !/^-?\d+$/.test(value)) throw new Error(`${prop.Label} is a whole number, and "${value}" is not one`);
    // The other end may be said by a name a reader typed (objectNamed): somebody in town by that name, or else a newcomer, made as her Add fact
    // form makes one (with the portrait that answers to the name), whose candidate rows follow at once.
    // A name that is a portrait nobody wears, whatever its case, is that individual wearing it (owner, 2026-12-13: "the dropdown when setting an
    // object should assume that it is an individual if it matches one of the named portraits in the rulebook").
    const named = (label) => {
      const text = String(label ?? '').trim();
      if (!text) throw new Error(`${prop.Label} needs somebody or something to be said of`);
      const portrait = ws.rows('Things').some((t) => t.Label === text) ? null : unwornPortrait(text);
      const { thing, created } = explainer.thingNamed(portrait ? spaced(portrait.PortraitId) : text);
      if (created) { next.candidate = syncCandidates(ws, next.candidate).nextSortOrder; if (portrait) ws.patch('Things', thing.ThingId, { Portrait: portrait.PortraitId }); }
      return thing.ThingId;
    };
    if (!literal && op.object == null && op.objectNamed == null) throw new Error(`${prop.Label} is said of somebody or something in town: send object`);
    // (the object of is a is a class: one there is, by its id, or by its name when a reader typed it; never a newcomer. stateFact holds both ends.)
    const isClass = prop.PropertyKind === 'type';
    const typed = () => { const c = explainer.classSaid(op.objectNamed); if (!c) throw new Error(`"${String(op.objectNamed ?? '').trim()}" is not a class of this town: add the class first ({ op: 'class', label })`); return c.ThingId; };
    const subject = individual(op.subject), object = literal ? null : (op.object != null ? ws.need('Things', String(op.object)).ThingId : (isClass ? typed() : named(op.objectNamed)));
    if (!literal && object === subject) throw new Error(`${prop.Label} is said of two different individuals`);
    return { prop, subject, object, value };
  };
  for (const op of ops) {
    if (op.op === 'state') { const f = factOf(op); explainer.stateFact(next, f.subject, f.prop, f.object, f.value); }
    else if (op.op === 'unstate') {
      const f = factOf(op), id = `${f.subject}|${f.prop.PropertyId}|${f.object ?? f.value}`;
      if (ws.get('Statements', id)?.IsStated) ws.patch('Statements', id, { IsStated: false });
    } else if (op.op === 'rule') explainer.switchRule(ws.need('Rules', String(op.rule)).RuleId, op.on === true);
    else if (op.op === 'property') ws.patch('Properties', ws.need('Properties', String(op.property)).PropertyId, { IsOutOfOntology: op.on !== true });
    else if (op.op === 'set') {
      const may = settable(), world = worldRow(), fields = ws.table('Graphs');
      for (const [name, value] of Object.entries(op.values || {})) {
        if (!may.has(name) || !fields.byName[name]) throw new Error(`${name} is not a setting of the town a page may change`);
      }
      ws.patch('Graphs', world[fields.key], op.values);
    } else if (op.op === 'join') {
      // Somebody or something new in town, by the name a reader gives (the stored rulebook's own way: thingNamed, as her Add fact form
      // makes one), with a portrait when one is named; a name that is in town already is that individual.
      const label = String(op.label ?? '').trim();
      if (!label) throw new Error('Somebody new in town needs a name');
      const { thing, created } = explainer.thingNamed(label);
      if (thing.Kind !== 'individual') throw new Error(`${label} is a ${thing.Kind} of the rulebook; an individual cannot take its name`);
      if (created) next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
      if (op.portrait != null) ws.patch('Things', thing.ThingId, { Portrait: ws.need('Portraits', String(op.portrait)).PortraitId });
    } else if (op.op === 'class') {
      // A class the town did not have (explainer.classNamed: a row like the ones a town file brings, optionally a kind of another class);
      // somebody is then stated to be one like any other class.
      // A class there is already is changed (what it is a kind of, its name in words: explainer.changeClass), when the change says which.
      const there = explainer.classSaid(op.class ?? op.label);
      if (there && (op.subClassOf !== undefined || op.newLabel !== undefined)) explainer.changeClass(there.ThingId, { subClassOf: op.subClassOf, label: op.newLabel });
      else if (op.class != null && !there) throw new Error(`"${op.class}" is not a class of this town`);
      else explainer.classNamed(op.label, { subClassOf: op.subClassOf });
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else if (op.op === 'add' || op.op === 'change' || op.op === 'remove') {
      // The rails (owner, 2026-12-19: "Why can't we open up the rails, and basically train that bot to update anything about the ontology. Nothing
      // should break, right?"): a row of one of the ontology's own tables (__meta__ ontology-tables: the classes, the kinds of fact, how they relate,
      // the classes the town works out, the rules) added, changed or removed the way the ontology form does it. What keeps it from breaking is
      // whoever calls this computing the town in the same write (the route below, and each tool of the conversation): a change the town cannot be
      // computed with is refused in words and undone. A definition or an axiom written here is the town's own (IsCarried): it goes with the town.
      const table = railOf(op.table), t = ws.table(table), key = op.key == null ? null : String(op.key);
      const platforms = (row) => table === 'Things' && row && row.Kind === 'class' && row.IsCarried !== true;
      const mine = OWN_WHEN_WRITTEN.has(table) ? { IsCarried: true } : {};
      if (op.op !== 'add' && key === null) throw new Error(`Say which row of ${table}: its ${t.key}`);
      if (op.op !== 'add' && platforms(ws.need(table, key))) throw new Error(`${ws.get(table, key).Label} is one of the platform's own classes: it is the same in every town, and a town does not change or remove it`);
      if (op.op === 'add') {
        const values = { ...(op.values ?? {}), ...mine };
        if (t.stored.includes('SortOrder') && values.SortOrder == null) values.SortOrder = Math.max(0, ...ws.rows(table).map((r) => Number(r.SortOrder) || 0)) + 1;
        await rowAdd(engine, table, values, next);
      } else if (op.op === 'change') await rowChange(engine, table, key, { ...(op.values ?? {}), ...mine }, next);
      else if (table === 'Things') explainer.removeThings([key]);
      else if (table === 'Statements') ws.patch(table, key, { IsStated: false });            // (a fact is taken back, its candidate row stays)
      else if (table === 'Properties') {
        // A kind of fact goes with the facts stated with it (owner, 2026-12-19: "removing a property and its statements"), and the rows that name it.
        for (const row of ws.rows('Statements').filter((r) => r.Property === key && r.IsStated)) ws.patch('Statements', row.StatementId, { IsStated: false });
        ws.remove(table, key);
        dropOrphans(ws, ['PropertyAxioms', 'VocabularyLinks', 'ScenarioPicks'].filter((n) => ws.tables[n]));
      }
      else ws.remove(table, key);
      const synced = syncCandidates(ws, next.candidate);
      next.candidate = synced.nextSortOrder;
      if (synced.lostStated?.length) throw new Error(`That would leave ${synced.lostStated.length} stated fact(s) with nothing to stand on (${synced.lostStated.slice(0, 4).join(', ')}): take them back first`);
    } else if (op.op === 'rename') {
      const label = String(op.label ?? '').trim();
      if (!label) throw new Error('A name cannot be blank');
      ws.patch('Things', individual(op.id), { Label: label });
    } else if (op.op === 'portrait') {
      // The picture somebody wears: one of the rulebook's portraits, or none.
      ws.patch('Things', individual(op.id), { Portrait: op.portrait == null || op.portrait === '' ? null : ws.need('Portraits', String(op.portrait)).PortraitId });
    } else if (op.op === 'picture') {
      // A picture by its address: the portrait of this individual's own (<id>-picture), made or changed, and worn.
      const id = individual(op.id), image = String(op.image ?? '').trim(), key = `${id}-picture`;
      if (!/^https?:\/\/\S+$/i.test(image)) throw new Error('A picture is the address of an image (https://...)');
      if (ws.get('Portraits', key)) ws.patch('Portraits', key, { Image: image });
      else ws.insert('Portraits', { PortraitId: key, DisplayName: ws.need('Things', id).Label, Page: null, Image: image, SortOrder: Math.max(0, ...ws.rows('Portraits').map((r) => Number(r.SortOrder) || 0)) + 1 });
      ws.patch('Things', id, { Portrait: key });
    } else if (op.op === 'leave') {
      // Whoever leaves takes the rows that name them (explainer.removeThings), and the candidate rows follow the cast.
      explainer.removeThings([individual(op.id)]);
      next.candidate = syncCandidates(ws, next.candidate).nextSortOrder;
    } else throw new Error(`Unknown change ${JSON.stringify(op.op)}: it is state, unstate, rule, property, set, join, class, rename, portrait, picture, leave, or add, change, remove (a row of one of the ontology's tables)`);
  }
}
app.post('/api/town/edit', route((req) => write(async () => { await changeTown(req, req.body?.ops); return { view: await townNow(req) }; })));
for (const [route, form] of [['/api/rulebook.json', FORMS.ontology], ['/api/tables/rulebook.json', FORMS.tables]]) {
  app.get(route, async (req, res) => {
    try { res.type('application/json').send(layOut(JSON.parse(await form.rulebook(engineOf(req))))); } catch (e) { console.error(e.message); res.status(400).json({ error: e.message }); }
  });
}
// What an import says when it is done, or refused because the rows moved on.
const WORDS = {
  xlsx: { imported: 'admin-imported', stale: 'admin-import-stale' },
  linkml: { imported: 'linkml-imported', stale: 'linkml-import-stale' },
};
for (const form of Object.values(FORMS)) {
  const kind = (name) => `${form.jobs}${name}`;

  // Excel out: the live rows through rulebook-to-xlsx; when the job is done the page downloads the workbook.
  app.post(`/api/town-admin/jobs/${kind('export')}`, route(async (req) => {
    const rulebook = await form.rulebook(form.engine(req));
    return startJob(kind('export'), async (job) => {
      const dir = freshDir(kind('xlsx-export'));
      fs.writeFileSync(path.join(dir, form.working), rulebook);
      await effortless(['rulebook-to-xlsx', '-i', form.working], dir);
      const made = fs.readdirSync(dir).filter((f) => f.endsWith('.xlsx'));
      if (made.length !== 1) throw new Error(`rulebook-to-xlsx left ${made.length} workbooks in ${dir}, expected one`);
      const file = `${form.name()}.xlsx`;
      job.downloads = { workbook: { path: path.join(dir, made[0]), name: file } };
      return { file, bytes: fs.statSync(job.downloads.workbook.path).size };
    });
  }));
  // Excel in: the catalog's xlsx-to-rulebook syncs a workbook INTO a rulebook, so it is handed the workbook and a
  // copy of the live rulebook. The body is the workbook whatever its content-type, or none: a browser sends an
  // ArrayBuffer with NO content-type, and express.raw's '*/*' matches only a request that has one.
  app.post(`/api/town-admin/jobs/${kind('import')}`, express.raw({ type: () => true, limit: '30mb' }), route(async (req) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) throw new Error('Send the workbook as the request body');
    const engine = form.engine(req);
    const version = ws.version;     // before the rows are read: a change that lands meanwhile makes the import stale
    const workbook = req.body, rulebook = await form.rulebook(engine);
    return startJob(kind('import'), async () => {
      const dir = freshDir(kind('xlsx-import'));
      const target = path.join(dir, form.working);
      fs.writeFileSync(path.join(dir, 'upload.xlsx'), workbook);
      fs.writeFileSync(target, rulebook);
      await effortless(['xlsx-to-rulebook', '-i', `upload.xlsx,${form.working}`], dir, IMPORT_TIMEOUT_MS);
      // The tool replaces the rulebook it was handed with the synced one and says what it did
      // in xlsx-sync-summary.json (the same contract the generated rulebook editor's import uses).
      const summaryFile = path.join(dir, 'xlsx-sync-summary.json');
      if (!fs.existsSync(summaryFile)) throw new Error('xlsx-to-rulebook returned no xlsx-sync-summary.json: the installed tool predates workbook-into-rulebook sync');
      const summary = JSON.parse(fs.readFileSync(summaryFile, 'utf8'));
      return form.take(engine, target, version, WORDS.xlsx, { summary });
    });
  }));

  // LinkML out: the form's rulebook as a LinkML schema (a class per table, each formula carried as it is written),
  // and its rows as LinkML data of that schema. The page downloads whichever of the two it asked for.
  app.post(`/api/town-admin/jobs/${kind('linkml-export')}`, route(async (req) => {
    const rulebook = await form.rulebook(form.engine(req));
    return startJob(kind('linkml-export'), async (job) => {
      const dir = freshDir(kind('linkml-export'));
      fs.writeFileSync(path.join(dir, form.working), rulebook);
      await effortless(['rulebook-to-linkml', '-i', form.working], dir);
      const stem = form.working.replace(/\.json$/, '');
      job.downloads = {
        schema: { path: path.join(dir, `${stem}.linkml.yaml`), name: `${form.name()}.linkml.yaml` },
        data: { path: path.join(dir, `${stem}.data.json`), name: `${form.name()}.data.json` },
      };
      for (const made of Object.values(job.downloads)) if (!fs.existsSync(made.path)) throw new Error(`rulebook-to-linkml did not write ${path.basename(made.path)} in ${dir}`);
      return { files: { schema: job.downloads.schema.name, data: job.downloads.data.name } };
    });
  }));
  // LinkML data in: linkml-to-rulebook lays LinkML data INTO a rulebook in place of its rows, so it is handed the
  // data (JSON, or YAML when ?name= says so) and a copy of the live rulebook. The data file is the whole data.
  app.post(`/api/town-admin/jobs/${kind('linkml-import')}`, express.raw({ type: () => true, limit: '30mb' }), route(async (req) => {
    if (!Buffer.isBuffer(req.body) || req.body.length === 0) throw new Error('Send the LinkML data as the request body');
    const upload = /\.ya?ml$/i.test(String(req.query.name ?? '')) ? 'upload.data.yaml' : 'upload.data.json';
    const engine = form.engine(req);
    const version = ws.version;
    const data = req.body, rulebook = await form.rulebook(engine);
    return startJob(kind('linkml-import'), async () => {
      const dir = freshDir(kind('linkml-import'));
      const target = path.join(dir, form.working);
      fs.writeFileSync(path.join(dir, upload), data);
      fs.writeFileSync(target, rulebook);
      await effortless(['linkml-to-rulebook', '-i', `${upload},${form.working}`], dir, IMPORT_TIMEOUT_MS);
      return form.take(engine, target, version, WORDS.linkml, {});
    });
  }));
}
// A finished export's file: the workbook, or (?file=schema | data) one of the two LinkML files.
app.get('/api/town-admin/jobs/:kind/download', (req, res) => {
  const kind = req.params.kind, job = jobs[kind];
  const file = job && !job.running && job.ok ? job.downloads?.[String(req.query.file ?? 'workbook')] : null;
  if (!file) return res.status(400).json({ error: job?.running ? 'The export is still running' : `There is no finished export of that file: start one with POST /api/town-admin/jobs/${kind}` });
  res.download(file.path, file.name);
});

// ------------------------------------------------------------------ versions: switch to any, or back to only version 1
// Switching to a version loads what it says into the rows: version 1 from the rulebook file, a later
// one from the database. No file is written. Its facts are laid over the rulebook's current schema,
// as an Excel import's are (a table the version lacks keeps its rows).
async function becomeVersion(n, engine) {
  const theirs = n === 1 ? first.rows : await versions.read(n);
  ws.replaceAll(Object.fromEntries(Object.keys(ws.tables).map((name) => [name, theirs[name] ?? ws.rows(name)])));
  syncCandidates(ws, (await explainer.nextNumbers(engine)).candidate);
  ws.settle(n);
  engines.forgetSchema();
}
// Take a version's facts, or its rules, and keep the other half as it is now: "Take data" and "Take rules" on the versions page
// (owner, 2026-12-10: take the data from the current situation and apply different rules from a version, or the other way round).
// Which tables are the facts and which the rules are rows of version 1's __meta__ (version-fact-tables, version-rule-tables):
// a version's other tables (the words, the layout) are untouched. The result is unsaved changes, like an Excel import: its hash is
// the new combination's, and Save names it as the next version (or goes to the version that already says the same).
const PARTS = { data: 'version-fact-tables', rules: 'version-rule-tables' };
// part: data, rules, or both (a reset of the town: both at once, so neither is laid over the other's leftovers).
const takeFromVersion = (n, part, engine) => takeParts(part === 'both' ? { data: n, rules: n } : { [part]: n }, engine);
// The facts of one version and the rules of another, laid at once (owner, 2026-12-14: "take the rules from 42 minutes ago, and then the facts from 2 days
// ago, and see what happens"): from says which version each part comes from; a part it does not name stays as it is now. Laid together, so a fact of one
// is never refused for a property only the other's rules bring.
async function takeParts(from, engine) {
  const sources = new Map();          // table -> the rows it takes
  for (const [one, n] of Object.entries(from)) {
    const key = PARTS[one];
    if (!key) throw new Error(`There is no ${JSON.stringify(one)} to take from a version: it is ${Object.keys(PARTS).join(' or ')}`);
    const declared = first.rows.__meta__.find((r) => r.MetaKey === key);
    if (!declared) throw new Error(`The rulebook's __meta__ has no row ${key}: it says which tables are the ${one} a version holds`);
    const theirs = n === 1 ? first.rows : await versions.read(n);
    for (const t of JSON.parse(declared.JsonValue)) {
      if (!ws.tables[t]) throw new Error(`__meta__ ${key} names a table the rulebook does not have: ${t}`);
      if (theirs[t]) sources.set(t, theirs[t]);
    }
  }
  return layRows(sources, engine, { part: Object.keys(from).map((one) => explainer.text(`versions-part-${one}`)).join(' and '), number: [...new Set(Object.values(from))].join(' and v') });
}
// Rows laid over the town as it is, table by table, with the candidate rows the rules read brought in line. Refused, by name, when a stated fact would be
// left with no person or property to stand on. Unsaved, like any change. said: the words for that refusal ({part} of version {number}).
async function layRows(sources, engine, said) {
  ws.replaceAll(Object.fromEntries(Object.keys(ws.tables).map((name) => [name, sources.get(name) ?? ws.rows(name)])));
  dropOrphans(ws, townTables(ws));                // what names somebody or something the mix does not have goes (laytown.mjs)
  const { lostStated } = syncCandidates(ws, (await explainer.nextNumbers(engine)).candidate);
  if (lostStated.length) throw new Error(fill(explainer.text('versions-take-lost'), { ...said, count: lostStated.length, facts: lostStated.slice(0, 4).join(', ') + (lostStated.length > 4 ? ', ...' : '') }));
  engines.forgetSchema();
  return ws.changes().total;
}
// What the versions page says is unsaved: the rows the reader changed, not the candidate rows the rules read, which a take adds or takes away
// with a person or a school (a take of version 1 over a town with Maya said "467 changes"). `unsaved` stays every row: it is what a switch refuses over.
const shownChanges = () => { const c = ws.changes(); return c.mine || c.total; };
// What a version changed since another: who came and went, which rules were switched, how many more facts. Both sides are what the engine said of each.
function changedSince(v, was) {
  const ids = (side) => new Set(side.data.people.map((x) => x.id)), before = ids(was), after = ids(v), wasOn = new Set(was.rules.on);
  return { number: was.number,
    came: v.data.people.filter((x) => !before.has(x.id)).map((x) => x.label), left: was.data.people.filter((x) => !after.has(x.id)).map((x) => x.label),
    rulesOn: v.rules.all.filter((r) => r.on && !wasOn.has(r.id)).map((r) => r.label), rulesOff: v.rules.all.filter((r) => !r.on && wasOn.has(r.id)).map((r) => r.label),
    facts: v.data.facts - was.data.facts, bigSchoolMinSize: v.rules.bigSchoolMinSize !== was.rules.bigSchoolMinSize ? v.rules.bigSchoolMinSize : null };
}
const versionsView = async () => {
  const list = await versionList(), pending = await pendingVersion();
  for (const v of list) Object.assign(v, await saysOfSchools(() => (v.number === 1 ? first.rows : versions.read(v.number)), v.hash));
  if (pending) Object.assign(pending, await saysOfSchools(ws.data, contentHash(ws.hub, ws.data)), { baseNumber: ws.rulebookVersion(), mix: mixed && mixed.baseline === ws.baseline ? { rules: mixed.rules, facts: mixed.facts } : null });
  // What each version changed since the one it was saved from (its BaseNumber): who came and went, which rules were switched, how many more facts.
  // The houses page says it under each house. Both sides are what the engine said of each version; nothing is worked out about the town here.
  for (const v of [...list, ...(pending ? [pending] : [])]) {
    const was = list.find((o) => o.number === v.baseNumber && o !== v);
    if (!was) continue;
    v.since = changedSince(v, was);
  }
  return { current: ws.rulebookVersion(), hash: contentHash(ws.hub, ws.saved), name: ws.get('__meta__', NAME_KEY)?.StringValue ?? null,
    unsaved: ws.changes().total, shown: shownChanges(), versions: list, conflict: conflict(), pending, town: ws.rows('Graphs')[0]?.Label ?? null,
    engine: runningEngine(), engines: (await engines.list()).map((e) => ({ id: e.id, label: e.label, ok: e.ok, reason: e.reason ?? null, description: e.description ?? '' })) };
};
// What a version says about its schools (owner, 2026-12-12: "make the setting part of the rules, and the count as part of the data side
// of things ... the data are the facts"). Its rules: how many students make a school big (Graphs.BigSchoolMinSize; Graphs is one of the
// version-rule-tables). Its data: each place somebody attends, with how many attend it (Things.CountAsPlace counts the attends facts of
// Statements, one of the version-fact-tables; NodeKind "place" is a thing somebody attends). The versions page shows both beside each
// version, so what Just Rules and Just Data would take can be read before either is pressed, and the unsaved row shows the combination.
// A version is not the live rows, so the default engine computes it over its own rows (laid over today's tables, as a switch lays them).
// Since 2026-12-13 it also says the whole of what a version picks (the town's one pop-up shows it beside each version, and Pull facts
// offers its kinds): the rules on, the relationships in the ontology, the defined classes on (the switches the town's defined patterns
// name), who is in the town, how many facts are stated, and the kinds of stated facts (a property each, with its count).
// What a version says is a function of its rows alone, and a version's rows are named by their hash: asked again for the same hash (every look at the list
// of versions, every few seconds) it is not computed again. The key is the hash of the rows and of the rulebook's own text, so nothing here can go stale.
const said = new Map();
async function saysOfSchools(rows, hash) {
  const key = hash ? `${ws.hub.hash}:${hash}` : null;
  if (key && said.has(key)) return said.get(key);
  const says = await computeSays(typeof rows === 'function' ? await rows() : rows);
  if (key) { said.set(key, says); if (said.size > 300) said.delete(said.keys().next().value); }
  return says;
}
async function computeSays(rows) {
  const engine = engines.get(engines.defaultId());
  if (typeof engine.evaluateRows !== 'function') throw new Error(`The default engine (${engines.defaultId()}) computes only the live rows, so it cannot say what a version that is not current says: make an engine that computes any rows (TypeScript) the default in the Engines table`);
  const tables = await engine.evaluateRows(Object.fromEntries(Object.keys(ws.tables).map((name) => [name, rows[name] ?? ws.rows(name)])));
  if (tables.Graphs.length !== 1) throw new Error(`A version's Graphs table holds ${tables.Graphs.length} rows; it describes exactly one world`);
  const world = tables.Graphs[0], rules = [...tables.Rules].sort((a, b) => a.SortOrder - b.SortOrder), properties = [...tables.Properties].sort((a, b) => a.SortOrder - b.SortOrder);
  const switches = (rows.ClassDefinitions ?? ws.rows('ClassDefinitions')).filter((d) => d.SwitchField).map((d) => ({ id: d.ClassDefinitionId, field: d.SwitchField, on: world[d.SwitchField] === true }));
  const stated = tables.Statements.filter((r) => r.IsStated);
  const people = tables.Things.filter((t) => t.Kind === 'individual').sort((a, b) => a.SortOrder - b.SortOrder);
  const counts = new Map();
  for (const r of stated) counts.set(r.Property, (counts.get(r.Property) || 0) + 1);
  return {
    rules: { bigSchoolMinSize: world.BigSchoolMinSize ?? null, on: rules.filter((r) => r.IsEnabled).map((r) => r.RuleId), off: rules.filter((r) => !r.IsEnabled).map((r) => r.RuleId), count: rules.length,
      all: rules.map((r) => ({ id: r.RuleId, label: r.Label, on: !!r.IsEnabled })),
      properties: properties.filter((r) => r.IsOutOfOntology !== true).map((r) => r.PropertyId), propertyCount: properties.length, defined: switches },
    data: { schools: tables.Things.filter((t) => t.NodeKind === 'place').sort((a, b) => a.SortOrder - b.SortOrder).map((t) => ({ id: t.ThingId, name: t.Label, students: t.CountAsPlace })),
      people: people.map((t) => ({ id: t.ThingId, label: t.Label, kind: t.NodeKind, image: t.PortraitImage ?? null })), facts: stated.length, concluded: world.CountOfConclusions ?? null,
      kinds: properties.filter((r) => counts.has(r.PropertyId)).map((r) => ({ id: r.PropertyId, label: r.Label, count: counts.get(r.PropertyId) })) },
  };
}
// Pull facts from a version (owner, 2026-12-13: "Pull facts - which would pop up the kinds of facts we can pick ... maybe we just import
// school attendance"): of the kinds asked for (a property each), the version's stated facts replace today's facts of that kind, with the
// people they name (a person the version has and today's town lacks joins, with their portrait); with `people`, everybody the version has
// in the town joins. Nothing else moves: the rules, the other kinds, the settings stay. The result is unsaved changes, like any change.
async function pullFromVersion(n, { kinds = [], people = false }, engine) {
  if (!kinds.length && !people) throw new Error(explainer.text('versions-pull-none'));
  const theirs = n === 1 ? first.rows : await versions.read(n);
  const next = await explainer.nextNumbers(engine);
  const copy = (table, row) => Object.fromEntries(ws.tables[table].stored.filter((f) => f in row).map((f) => [f, row[f]]));
  const theirThings = new Map((theirs.Things || []).map((t) => [t.ThingId, t]));
  const theirPortraits = new Map((theirs.Portraits || []).map((p) => [p.PortraitId, p]));
  const joined = [];
  const ensureThing = (id) => {
    if (id == null || ws.get('Things', id)) return;
    const t = theirThings.get(id);
    if (!t) throw new Error(`Version ${n} states a fact about ${id}, which it has no thing for`);
    if (t.Portrait && !ws.get('Portraits', t.Portrait) && theirPortraits.has(t.Portrait)) ws.insert('Portraits', copy('Portraits', theirPortraits.get(t.Portrait)));
    ws.insert('Things', copy('Things', t)); joined.push(id);
  };
  if (people) for (const t of theirThings.values()) if (t.Kind === 'individual') ensureThing(t.ThingId);
  for (const kind of kinds) {
    if (!ws.get('Properties', kind)) throw new Error(`The ontology has no property ${kind}`);
    // Pulling a kind of fact puts its property in the town's ontology: facts of a property that is out are kept and hold nothing.
    if (ws.get('Properties', kind).IsOutOfOntology === true) ws.patch('Properties', kind, { IsOutOfOntology: false });
    const theirRows = (theirs.Statements || []).filter((r) => r.Property === kind).sort((a, b) => (a.ActivationSeq - b.ActivationSeq) || (a.SortOrder - b.SortOrder));
    const theirStated = new Set(theirRows.filter((r) => r.IsStated).map((r) => r.StatementId));
    for (const row of ws.rows('Statements').filter((r) => r.Property === kind && r.IsStated && !theirStated.has(r.StatementId))) ws.patch('Statements', row.StatementId, { IsStated: false });
    for (const r of theirRows) {
      if (!r.IsStated && !r.IsListed) continue;
      ensureThing(r.Subject); ensureThing(r.ObjectThing);
      if (!ws.get('Statements', r.StatementId)) ws.insert('Statements', { ...copy('Statements', r), IsStated: false, ActivationSeq: 0, SortOrder: next.candidate++ });
      if (r.IsStated) ws.patch('Statements', r.StatementId, { IsListed: true, IsStated: true, ActivationSeq: next.seq++ });
      else if (r.IsListed && !ws.get('Statements', r.StatementId).IsListed) ws.patch('Statements', r.StatementId, { IsListed: true, SortOrder: next.listed++ });
    }
  }
  const { lostStated } = syncCandidates(ws, next.candidate);
  if (lostStated.length) throw new Error(fill(explainer.text('versions-take-lost'), { part: explainer.text('versions-part-data'), number: n, count: lostStated.length, facts: lostStated.slice(0, 4).join(', ') + (lostStated.length > 4 ? ', ...' : '') }));
  engines.forgetSchema();
  return { kinds: kinds.length, joined };
}
// What a Save would make of the unsaved rows: the next version (its number), or, when they say what a version says, that version.
const pendingVersion = async () => {
  if (!ws.changes().total) return null;
  const twin = await versionOfHash(contentHash(ws.hub, ws.data));
  return { number: twin ? twin.number : await versions.next(ws.rulebookVersion()), twin: twin ? twin.number : null };
};
const needVersion = async (n, given) => { if (!(await versionList()).some((v) => v.number === n)) throw new Error(`There is no version ${given}`); };
app.get('/api/versions', route(async (req) => { await takeFiles(engineOf(req)); return versionsView(); }));
app.post('/api/versions/:number/switch', route((req) => write(async () => {
  const n = Number(req.params.number);
  await needVersion(n, req.params.number);
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  // A version is opened on the engine picked on its house, or else on the one it was saved with.
  const picked = req.body?.engine ?? (await versionList()).find((v) => v.number === n).engine;
  if (!(await engines.list()).some((e) => e.id === picked && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine: picked, reason: (await engines.list()).find((e) => e.id === picked)?.reason ?? 'the rulebook has no such engine' }));
  await becomeVersion(n, engines.get(runOn(picked)));
  return { ...(await versionsView()), message: fill(explainer.text('versions-switched'), { number: n }) };
})));
// (an unsaved town that began as a mix says so on its house, until it is saved or discarded: a Save, a Discard and a Switch each begin a new baseline)
let mixed = null;
// ------------------------------------------------------------------ the front: people, their towns, and a house opened in a copy of its own (SAAS-PLAN.md)
// A person's towns are streets of houses at home (/v2/towns.html): each house a version of that town, a whole rulebook's rows. A house is opened in a copy
// of the site started for it (lib/copies.mjs) and shown in a frame (/v2/town.html); what is saved in the copy is pulled and kept as the town's next
// version; what is not saved goes with the copy. A new town starts from a template: the rulebook file's own version 1, or a version an admin marked.
const whoIs = (req) => {
  const c = req.signIn?.claims;
  if (!c) throw new Error('Sign in first');
  return { id: c.sub, email: c.email, name: c.name, admin: (c.roles || []).includes(signIn.config.adminRole) };
};
// A version's rows as a whole rulebook of this build (a table this build has and the version does not is as version 1 has it).
const fullRows = (rows) => Object.fromEntries(Object.keys(ws.tables).map((name) => [name, rows[name] ?? first.rows[name]]));
const FILE_TEMPLATE = 'file';            // the rulebook file's version 1 (the default town, by construction: tools/lay-town.mjs)
// The towns this build ships with (the rulebook's TownTemplates rows, each a town file of towns/: towns/README.md), and any town file a person drops at
// home (owner, 2026-12-17: towns are data, never part of the platform; a show's town and its like are files somebody brings). A town file is laid over this
// build's rulebook file as a whole version's rows (lib/townfile.mjs): a new town's first house.
const TOWNS_DIR = path.join(PROJECT, 'towns'), TOWN_KEY = 'town:';
const builtIns = () => builtInTowns(ws, TOWNS_DIR);
// A built-in town's first rows are the same for every asking while its file and this build's rulebook file are the same, so they are made once for that
// pair (the key says both files' times: a changed file is another key). A town that begins by chance is drawn anew each time and never kept.
const laidTowns = new Map();
function builtInRows(t) {
  if (t.isRandom) return rowsOfTownFile(fs.readFileSync(t.path, 'utf8'), HUB);
  const key = `${t.path}@${fs.statSync(t.path).mtimeMs}@${fs.statSync(HUB).mtimeMs}`;
  if (!laidTowns.has(key)) { for (const k of laidTowns.keys()) if (k.startsWith(`${t.path}@`)) laidTowns.delete(k); laidTowns.set(key, rowsOfTownFile(fs.readFileSync(t.path, 'utf8'), HUB)); }
  return laidTowns.get(key);
}
// The rows of a house as the town file they are: a scratch copy of this build's rulebook holding them, read by the one mapping.
function townFileOf(rows, as) {
  const scratch = new Workspace(HUB);
  scratch.replaceAll(fullRows(rows));
  return townFile(scratch, as);
}
// A town of a person's own, begun from a template's rows as its version 1.
async function newTown(who, { rows, label, from, name, engine }) {
  const town = await people.createTown({ person: who.id, label, startedFrom: from });
  await people.record({ town, name, hash: contentHash(ws.hub, fullRows(rows)), baseNumber: null, engine: engine ?? engines.defaultId(), rows: fullRows(rows) });
  return town;
}
// Somebody who has no town yet is given one (owner, 2026-12-14: "they start with one starter town, and a 1st version of it"). One at a time for a person.
const starting = new Map();
function ensureStarter(who) {
  const run = (starting.get(who.id) ?? Promise.resolve()).catch(() => {}).then(async () => {
    if ((await people.townsOf(who.id)).length) return;
    await newTown(who, { rows: first.rows, label: explainer.text('home-starter-name'), from: explainer.text('home-template-file'), name: explainer.text('home-starter-version') });
  });
  starting.set(who.id, run);
  return run;
}
// A version a person may read: one of their own towns', or a template.
async function houseFor(who, key, { own = false } = {}) {
  const h = await people.house(String(key));
  if (!h || (h.owner !== who.id && (own || !(await people.templates()).some((t) => t.key === h.key)))) throw new Error('That is not one of your houses');
  return h;
}
app.get('/api/home', route(async (req) => {
  const who = whoIs(req);
  await ensureStarter(who);
  const towns = await people.townsOf(who.id), templates = await people.templates();
  const say = async (h) => ({ ...h, ...(await saysOfSchools(() => people.rowsOf(h.key).then(fullRows), h.hash)) });
  const houses = [];
  for (const h of await people.housesOf(who.id)) houses.push(await say(h));
  for (const h of houses) { const was = houses.find((o) => o.town === h.town && o.number === h.baseNumber && o !== h); if (was) h.since = changedSince(h, was); }
  // What a new town can start from: the towns this build ships with. A town that begins by chance says only what it is (who is in it is not known yet).
  const offered = [];
  for (const t of builtIns()) {
    const rows = t.isRandom ? null : builtInRows(t);
    offered.push({ key: TOWN_KEY + t.id, name: t.label, description: t.description, builtIn: true, isDefault: t.isDefault, isRandom: t.isRandom, engine: engines.defaultId(),
      ...(rows ? await saysOfSchools(rows, contentHash(ws.hub, rows)) : {}) });
  }
  // ... and every town of an admin at its newest version (owner, 2026-12-15), after the built-in ones.
  for (const t of templates) offered.push({ ...(await say(t)), name: t.townLabel });
  const engine = statusOf(engineFor(who, req));        // the person's town engine starts as soon as they are home (an admin's is the site itself)
  return { who, mode: signIn.mode, engine, towns: towns.map((t) => ({ ...t, houses: houses.filter((h) => h.town === t.id) })), templates: offered, defaultEngine: engines.defaultId(),
    engines: (await engines.list()).map((e) => ({ id: e.id, label: e.label, ok: e.ok, reason: e.reason ?? null, description: e.description ?? '' })) };
}));
// A new town, from a template: its first house is the template's rows.
app.post('/api/towns', route(async (req) => {
  const who = whoIs(req), from = String(req.body?.from ?? '');
  const label = String(req.body?.label ?? '').trim();
  if (!label) throw new Error('A town needs a name');
  if (from === FILE_TEMPLATE) return { town: await newTown(who, { rows: first.rows, label, from: explainer.text('home-template-file'), name: explainer.text('home-template-file') }) };
  if (from.startsWith(TOWN_KEY)) {
    const t = builtIns().find((x) => TOWN_KEY + x.id === from);
    if (!t) throw new Error(`There is no built-in town ${from.slice(TOWN_KEY.length)}`);
    return { town: await newTown(who, { rows: builtInRows(t), label, from: t.label, name: t.label }) };
  }
  const t = await houseFor(who, from);
  return { town: await newTown(who, { rows: await people.rowsOf(t.key), label, from: t.name, name: t.name, engine: t.engine }) };
}));
// A new town from a town file a person brought (dropped on home, or picked): the file is read and laid like a built-in one, and what it says that the
// platform does not model is carried with it. `file` is the file's text or the object it holds; the town is named as asked, or as the file names it.
app.post('/api/towns/import', route(async (req) => {
  const who = whoIs(req);
  const file = readTownFile(req.body?.file);
  const label = String(req.body?.label ?? '').trim() || file.name;
  const rows = rowsOfTownFile(file, HUB);
  const town = await newTown(who, { rows, label, from: explainer.text('home-from-file'), name: file.name });
  const carried = { classes: rows.Things.filter((t) => t.IsCarried === true).map((t) => t.Label), kinds: rows.Properties.filter((p) => p.IsCarried === true).map((p) => p.Label) };
  return { town, label, carried };
}));
// A house of one's own as a town file, to keep or to hand to somebody: what it says, and nothing of this build.
app.get('/api/houses/:key/town-file', async (req, res) => {
  try {
    const who = whoIs(req), h = await houseFor(who, req.params.key, { own: true });
    const file = townFileOf(await people.rowsOf(h.key));
    res.setHeader('content-disposition', `attachment; filename="${file.id}.town.json"`);
    res.type('application/json').send(`${JSON.stringify(file, null, 2)}\n`);
  } catch (e) { console.error(e.message); res.status(400).json({ error: e.message }); }
});
// A town of one's own is deleted, with all its houses. If it is the town in the person's engine, the engine forgets it (nothing more is kept from it).
app.delete('/api/towns/:id', route(async (req) => {
  const who = whoIs(req);
  await people.deleteTown({ person: who.id, town: req.params.id });
  const copy = engineFor(who, req, { start: false });
  if (copy) {
    if (copy.of?.town === req.params.id) copy.of = null;
    for (const key of [...copy.parked.keys()]) if (key.startsWith(`${req.params.id}#`)) copy.parked.delete(key);
  }
  return { ok: true };
}));
// The engine a house is opened on, picked on the house at home and kept with it.
app.post('/api/houses/:key/engine', route(async (req) => {
  const engine = String(req.body?.engine ?? '');
  if (!(await engines.list()).some((e) => e.id === engine && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine, reason: (await engines.list()).find((e) => e.id === engine)?.reason ?? 'the rulebook has no such engine' }));
  await people.setEngine({ person: whoIs(req).id, key: req.params.key, engine });
  return { ok: true, engine };
}));
// A house of one's own deleted; its town goes with its last house. The engine forgets it (what was parked for it, and that it holds it).
app.delete('/api/houses/:key', route(async (req) => {
  const who = whoIs(req);
  const gone = await people.deleteHouse({ person: who.id, key: req.params.key });
  const copy = engineFor(who, req, { start: false });
  if (copy) {
    if (copy.of?.town === gone.town && (gone.townDeleted || copy.of.at === gone.number)) copy.of = null;
    for (const key of [...copy.parked.keys()]) if (gone.townDeleted ? key.startsWith(`${gone.town}#`) : key === parkKey(gone.town, gone.number)) copy.parked.delete(key);
  }
  return { ok: true, townDeleted: gone.townDeleted };
}));
app.post('/api/towns/:id/rename', route(async (req) => {
  const label = String(req.body?.label ?? '').trim();
  if (!label) throw new Error('A town needs a name');
  await people.renameTown({ person: whoIs(req).id, town: req.params.id, label });
  return { ok: true };
}));
// Keeps what was saved in a copy as the next versions of the town it was opened from, and notes which house the copy's rows now are (copy.of.at).
// pulled: what copies.pull answered. Returns the numbers kept.
async function keepSaved(copy, { saved, current }) {
  const kept = [];
  for (const v of [...saved].sort((a, b) => a.number - b.number)) {
    const rows = storedRows(parseHub(JSON.stringify(v.rulebook), `copy ${copy.id}`));
    for (const name of Object.keys(ws.tables)) if (!rows[name]) throw new Error(`The version saved in the copy has no table ${name}: it is not a version of this rulebook`);
    const made = await people.record({ town: copy.of.town, name: v.name, hash: contentHash(ws.hub, rows), baseNumber: copy.of.numbers[v.baseNumber] ?? null, engine: v.engine, rows });
    copy.of.numbers[v.number] = made.number;
    kept.push(made.number);
  }
  if (copy.of.numbers[current] != null) copy.of.at = copy.of.numbers[current];
  return kept;
}
// The town in a person's engine is left for another (owner, 2026-12-15: the next town replaces it, and its unsaved changes are "kept for later"): what was
// saved in it is kept as houses, and what was not is parked in the engine's record, under the house it was made over, until that house is opened again.
// Parked changes live as long as the engine: a closed engine takes them with it, as it always took what was not saved.
const parkKey = (town, number) => `${town}#${number}`;
async function leave(copy) {
  if (!copy.of) return;
  const ops = siteOrCopy(copy);
  await keepSaved(copy, await ops.pull());
  const now = await ops.now();
  const key = parkKey(copy.of.town, copy.of.at);
  if (now.unsaved) copy.parked.set(key, Object.fromEntries(Object.entries(now.rulebook).filter(([, t]) => Array.isArray(t?.data)).map(([name, t]) => [name, { data: t.data }])));
  else copy.parked.delete(key);
}
// The person's town engine (lib/copies.mjs): ONE copy of the site for each person, started as soon as they are home and signed in, found again from
// any browser they sign in from, and closed after TOWN_COPY_IDLE_MS (thirty minutes) with no page of the site in view as them. Every house they open
// is laid into it, in place of the town that was there.
const copies = FRONT && LAUNCH.start ? createCopies({ ...LAUNCH, steps: BOOT_STEPS, idleMs: Number(process.env.TOWN_COPY_IDLE_MS || 30 * 60 * 1000), onClose: async (copy) => { if (copy.of) await keepSaved(copy, await copies.pull(copy.id)); } }) : null;
const frontOf = (req) => `${req.get('X-Forwarded-Proto') || req.protocol}://${req.get('host')}`;
// An admin's towns run in the site itself, on every stage (owner, 2026-12-15: "it is REALLY slow to have it startup a whole other engine ... the admin user
// would actually be the one logged into the rulebook directly ... I need dev changes immediately for debugging"). SITE is that engine: always ready, one
// for every admin, and a house laid into it is laid into this site's own rows, in memory (layHere), its files staying the build's. It has the same five
// operations as a copy (siteOrCopy), so a house is opened, kept, parked and laid back the same way wherever it runs.
const SITE = { id: 'site', state: 'ready', steps: [], error: null, of: null, parked: new Map(), pulled: 1, queue: Promise.resolve() };
const inSite = (who) => who.admin || !copies;
const engineFor = (who, req, { start = true } = {}) => (inSite(who) ? SITE : start ? copies.warm(who.id, frontOf(req)) : copies.ofPerson(who.id));
const siteOrCopy = (copy) => (copy === SITE ? {
  ready: Promise.resolve(SITE),
  async pull() { const a = await savedAfter(SITE.pulled); if (a.saved.length) SITE.pulled = Math.max(...a.saved.map((v) => v.number)); return a; },
  now: async () => rowsNow(),
  async lay({ town: handed, changes, engine, of, number, after }) { await layHere({ town: handed, changes, engine, number, after }, { files: false, engine: engines.get(engine ?? runningEngine()) }); SITE.of = of; SITE.pulled = 1; },
} : { ready: copy.ready, pull: () => copies.pull(copy.id), now: () => copies.now(copy), lay: (o) => copies.lay(copy, o) });
const statusOf = (copy) => (copy === SITE ? { id: SITE.id, state: 'ready', site: true, steps: [], error: null, of: SITE.of ? { town: SITE.of.town, number: SITE.of.at ?? null } : null, parked: [...SITE.parked.keys()] } : copies.status(copy));
const myCopy = (req) => { const who = whoIs(req); if (req.params.id === SITE.id) return inSite(who) ? SITE : null; const copy = copies?.get(req.params.id); return copy && copy.person === who.id ? copy : null; };
// The engine of whoever asks, as it is (null when it is off), with how long it has left (offInMs). Asking does not hold it (owner, 2026-12-16: "It should
// reset when activity is taken in the site - not just having the tab open"): touch does, which a page sends when its person does something. It does not
// start an engine: home does (GET /api/home), and Start.
app.get('/api/copies/mine', route(async (req) => ({ engine: statusOf(engineFor(whoIs(req), req, { start: false })) })));
app.post('/api/copies/mine/touch', route(async (req) => {
  const copy = engineFor(whoIs(req), req, { start: false });
  if (copy && copy !== SITE) copies.touch(copy.id);
  return { engine: statusOf(copy) };
}));
// The person's engine, by hand (owner, 2026-12-15: "I need to be able to also do (stop/restart) in case it goes haywire"): Stop keeps what was saved in it
// and switches it off (what was not saved goes with it); Restart does that and starts a fresh one, of the image the site names now; Start starts one.
const notInSite = (who) => { if (inSite(who)) throw new Error(explainer.text('boot-site-no-restart')); };
async function stopEngine(copy) {
  if (copy.state === 'ready' && copy.of) await inTurn(copy, async () => keepSaved(copy, await copies.pull(copy.id)));
  await copies.close(copy.id);
}
app.post('/api/copies/mine/start', route(async (req) => { const who = whoIs(req); notInSite(who); return { engine: statusOf(engineFor(who, req)) }; }));
app.post('/api/copies/mine/stop', route(async (req) => {
  const who = whoIs(req); notInSite(who);
  const copy = copies.ofPerson(who.id);
  if (copy) await stopEngine(copy);
  return { engine: null };
}));
app.post('/api/copies/mine/restart', route(async (req) => {
  const who = whoIs(req); notInSite(who);
  const copy = copies.ofPerson(who.id);
  if (copy) await stopEngine(copy);
  return { engine: statusOf(engineFor(who, req)) };
}));
// A house is opened: { facts: <a house of one's own>, rules?: <another house or a template, for a mix>, engine? }. It is laid into the person's engine (once the
// engine is ready), unless it is the house already there on the same engine; the town there before is kept and parked (leave).
// A house dropped on another (owner, 2026-12-15: "when we drop a card onto another card it should offer to drop those facts into the rules from the card
// that was dropped onto ... By default - the settings should NOT be included"): { into: <the house dropped on>, from: <the house dropped>, take: { people,
// kinds, settings }, engine? }. The town is the house dropped on, with the facts of the one dropped laid over it unsaved: of those, only the individuals
// named in `people` and the stated facts of the properties named in `kinds` (a list left out takes them all); its settings (the rule tables) too only when
// `settings` is true. Saved, it is the next house of the town dropped on.
const listOf = (x) => (Array.isArray(x) ? new Set(x.map(String)) : null);
function factsTaken(rows, take) {
  const people = listOf(take?.people), kinds = listOf(take?.kinds);
  const gone = new Set(people ? rows.Things.filter((t) => t.Kind === 'individual' && !people.has(t.ThingId)).map((t) => t.ThingId) : []);
  const out = {};
  for (const name of JSON.parse(first.rows.__meta__.find((r) => r.MetaKey === PARTS.data).JsonValue)) out[name] = { data: rows[name] };
  out.Things = { data: rows.Things.filter((t) => !gone.has(t.ThingId)) };
  out.Statements = { data: rows.Statements.filter((r) => !gone.has(r.Subject) && !gone.has(r.ObjectThing)).map((r) => (kinds && r.IsStated && !kinds.has(r.Property) ? { ...r, IsStated: false } : r)) };
  return out;
}
const ruleTablesOf = (rows) => Object.fromEntries(JSON.parse(first.rows.__meta__.find((r) => r.MetaKey === PARTS.rules).JsonValue).map((name) => [name, { data: rows[name] }]));
app.post('/api/houses/open', route(async (req) => {
  if (!FRONT) throw new Error('A town opens houses at the front, never in a copy');
  const who = whoIs(req), dropped = req.body?.into != null;
  const facts = await houseFor(who, dropped ? req.body.into : req.body?.facts, { own: true });
  const from = dropped ? await houseFor(who, req.body.from) : null;
  if (dropped && from.key === facts.key) throw new Error(explainer.text('home-drop-self'));
  const rules = dropped || req.body?.rules == null || req.body.rules === facts.key ? null : await houseFor(who, req.body.rules);
  const engine = req.body?.engine ?? (rules ?? facts).engine ?? engines.defaultId();
  if (!(await engines.list()).some((e) => e.id === engine && e.ok)) throw new Error(fill(explainer.text('engine-unavailable'), { engine, reason: (await engines.list()).find((e) => e.id === engine)?.reason ?? 'the rulebook has no such engine' }));
  const copy = engineFor(who, req), ops = siteOrCopy(copy);
  try {
    await ops.ready;
    await inTurn(copy, async () => {
      if (!rules && !from && copy.of && copy.of.town === facts.town && copy.of.at === facts.number && copy.of.engine === engine) return;      // it is there already
      await leave(copy);
      const town = rulebookWithRows(ws.hub, fullRows(await people.rowsOf(facts.key)));
      let changes = null;
      if (from) {
        const theirs = fullRows(await people.rowsOf(from.key));
        changes = { ...factsTaken(theirs, req.body.take), ...(req.body.take?.settings === true ? ruleTablesOf(theirs) : {}) };
      } else if (rules) {
        const theirs = rulebookWithRows(ws.hub, fullRows(await people.rowsOf(rules.key)));
        changes = Object.fromEntries(Object.keys(ruleTablesOf(theirs)).map((name) => [name, { data: theirs[name].data }]));
      } else changes = copy.parked.get(parkKey(facts.town, facts.number)) ?? null;
      // the town's numbers are the engine's own while this house is open: the header says this house's, the next Save the town's next
      const after = Math.max(facts.number, ...(await people.housesOf(who.id)).filter((h) => h.town === facts.town).map((h) => h.number));
      await ops.lay({ town, changes, engine, number: facts.number, after, of: { town: facts.town, at: facts.number, numbers: { [facts.number]: facts.number }, engine } });
      if (!rules && !from) copy.parked.delete(parkKey(facts.town, facts.number));
    });
  } catch (e) { throw new Error(fill(explainer.text('home-open-failed'), { reason: e.message })); }
  return copy === SITE ? { copy: SITE.id, url: '/v2/', site: true } : { copy: copy.id, url: `${copy.url}/v2/?ticket=${copy.ticket}` };
}));
// The page that shows the engine says it is still looked at, and asks for what was saved in it to be kept. Closing it is for going away for good (what is
// not saved goes with it); going home leaves it running.
// The page around an open town: { active: true } when its person did something in it since it last said (the count starts again), false when it only
// asks whether the engine is still there.
app.post('/api/copies/:id/touch', route(async (req) => {
  const copy = myCopy(req);
  if (copy && copy !== SITE && req.body?.active === true) copies.touch(copy.id);
  return { open: !!copy, offInMs: copy && copy !== SITE ? statusOf(copy).offInMs : null };
}));
app.get('/api/copies/:id', route(async (req) => ({ open: !!myCopy(req) })));        // asked without it counting as a look
app.post('/api/copies/:id/pull', route(async (req) => {
  const copy = myCopy(req);
  if (!copy || !copy.of) throw new Error('That town is not open any more');
  if (copy !== SITE) copies.touch(copy.id);
  return { kept: await inTurn(copy, async () => keepSaved(copy, await siteOrCopy(copy).pull())) };
}));
app.post('/api/copies/:id/close', route(async (req) => {
  const copy = myCopy(req);
  if (!copy || copy === SITE) return { kept: [], closed: false };
  const kept = copy.state === 'ready' && copy.of ? await inTurn(copy, async () => keepSaved(copy, await copies.pull(copy.id))) : [];
  await copies.close(copy.id);
  return { kept, closed: true };
}));
for (const signal of ['SIGINT', 'SIGTERM']) if (copies) process.on(signal, () => { copies.closeAll().finally(() => process.exit(0)); });

// Just Rules and Just Data are gone (owner, 2026-12-13: "There is ONLY switch to ... And then we can import facts"): Pull facts is what is left.
app.post('/api/versions/:number/pull', route((req) => write(async () => {
  const n = Number(req.params.number);
  await needVersion(n, req.params.number);
  const { kinds } = await pullFromVersion(n, { kinds: Array.isArray(req.body?.kinds) ? req.body.kinds.map(String) : [], people: !!req.body?.people }, engineOf(req));
  return { ...(await versionsView()), message: fill(explainer.text('versions-pull-done'), { number: n, count: kinds }) };
})));
// The town's resets (Scenarios rows of ButtonGroup reset): version 1's facts and rules, then the scenario's own changes (her
// fact baseline, its rules, the properties it takes out of the ontology, who leaves). Unsaved, like any change: Undo takes it back.
app.post('/api/town/reset/:id', route((req) => write(async () => {
  const engine = engineOf(req), sc = ws.need('Scenarios', req.params.id);
  if (sc.ButtonGroup !== 'reset') throw new Error(`${sc.ScenarioId} is not one of the town's resets`);
  await takeFromVersion(1, 'both', engine);
  await explainer.runScenario(engine, sc.ScenarioId);
  return { message: fill(explainer.text('town-reset-done'), { town: sc.Label }) };
})));
// (each template with what it has on: its PicksDefault and its ScenarioPicks rows, so the pop-up can say which templates a pick is in)
app.get('/api/town/resets', route(async () => ({ resets: ws.rows('Scenarios').filter((r) => r.ButtonGroup === 'reset').sort((a, b) => a.SortOrder - b.SortOrder).map((r) => ({ id: r.ScenarioId, label: r.Label, note: r.Note, picksDefault: r.PicksDefault ?? null,
  picks: ws.rows('ScenarioPicks').filter((x) => x.Scenario === r.ScenarioId).map((x) => ({ kind: x.PickKind, pick: x.Pick, on: !!x.IsOn })) })) })));
app.post('/api/versions/reset', route((req) => write(async () => {
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  await versions.forgetAll();
  await becomeVersion(1, engineOf(req));
  return { ...(await versionsView()), message: explainer.text('versions-reset-done') };
})));

// Make v1: a version becomes version 1. It is written into the rulebook file and the
// concept file (the one thing in this app that writes them: the platform then builds it), and the
// versions kept in the database until now are set aside, not deleted.
app.post('/api/versions/:number/make-first', route((req) => write(async () => {
  const n = Number(req.params.number);
  if (n === 1) throw new Error(explainer.text('versions-make-first-already'));
  await needVersion(n, req.params.number);
  if (ws.changes().total) throw new Error(fill(explainer.text('versions-unsaved'), { count: ws.changes().total }));
  if (ws.hubChangedOnDisk()) throw new Error(`${hubName} changed on disk since this app loaded it: settle that first (the rulebook file's conflict, in the header), then make version ${n} the new version 1.`);
  const engine = engineOf(req);
  await becomeVersion(n, engine);
  ws.writeFile();
  remember();
  const concept = await saveConceptFile(engine);
  await versions.setAside();
  return { ...(await versionsView()), message: [fill(explainer.text('versions-make-first-done'), { number: n }), concept.message].filter(Boolean).join(' ') };
})));

// ------------------------------------------------------------------ the rulebook editors (each its own container)
// Each form of the rulebook has the generated rulebook editor, in a container of its own, on
// ports start.sh pins. A page links to it: straight there when it answers, otherwise to
// /editor.html, which asks for it to be started here and goes there when it does. Starting one
// is this project's own `./start.sh --editor` (or --concept-editor): the platform's launcher,
// which brings the editor up to date, starts the container and then follows its log for ever.
// The launcher is let go as soon as the editor answers; the container stays.
//
// Where an editor runs. With Docker (a developer's machine) in a container of its own, at its own
// port. Without it (a published site, which has one address) here, as this app's user
// (edit-rulebook.sh --host, which start.sh runs when there is no docker), under /editor/<form>/ of
// this app, which passes every request there on to it (EDITOR_BASE_PATH tells the editor so).
// `url` is where a link sends a person; `probe` is where this app asks whether it answers.
// The editors are started by this project's start.sh, which counts docker as `command -v docker`
// does: a file on the PATH that can run. This app counts it the same way.
const runnable = (file) => { try { fs.accessSync(file, fs.constants.X_OK); return fs.statSync(file).isFile(); } catch { return false; } };
const hasDocker = () => (process.env.PATH || '').split(path.delimiter).some((dir) => dir && runnable(path.join(dir, 'docker')));
const WITHOUT_DOCKER = !hasDocker();
const editorAt = (form, flag, port) => {
  const base = `/editor/${form}/`;
  return WITHOUT_DOCKER
    ? { form, flag, port, base, url: base, probe: `http://127.0.0.1:${port}${base}__boot/status` }
    : { form, flag, port, base: null, url: `http://localhost:${port}`, probe: `http://localhost:${port}` };
};
const EDITORS = {
  ontology: editorAt('ontology', '--editor', EDITOR_UI_PORT),
  concept: editorAt('concept', '--concept-editor', CONCEPT_EDITOR_UI_PORT),
  tables: { ...editorAt('tables', '--tables-editor', TABLES_EDITOR_UI_PORT), follows: true },
};
const editorOf = (req) => {
  const editor = EDITORS[String(req.query.form ?? '')];
  if (!editor) throw new Error(`There is no rulebook editor for the form ${JSON.stringify(req.query.form ?? '')}: the forms are ${Object.keys(EDITORS).join(' and ')}`);
  return editor;
};
async function answers(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    return (await fetch(url, { signal: controller.signal })).ok;
  } catch (e) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
// An editor without Docker answers its boot page before its build is done; it is running when the
// page it serves is the editor itself (its state is ready, or degraded: up with a failed step).
async function editorAnswers(editor) {
  if (!editor.base) return answers(editor.probe);
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const r = await fetch(editor.probe, { signal: controller.signal });
    return r.ok && ['ready', 'degraded'].includes((await r.json()).state);
  } catch (e) {
    return false;
  } finally {
    clearTimeout(timer);
  }
}
// running | starting (its launcher is at work: how long, and its last lines) | failed (the launcher gave up: why) | stopped
async function editorState(editor) {
  const { form, url } = editor;
  // follows: the editor is made level with the town when it is opened, so a link to it goes through its page (editor.html)
  const more = editor.follows ? { follows: true } : {};
  if (await editorAnswers(editor)) return { form, url, state: 'running', ...more };
  if (editor.launcher) return { form, url, state: 'starting', seconds: Math.round((Date.now() - editor.startedAt) / 1000), tail: editor.tail.slice(-4), ...more };
  if (editor.failed) return { form, url, state: 'failed', reason: editor.failed, ...more };
  return { form, url, state: 'stopped', ...more };
}
// One launcher at a time: each runs the effortless CLI in this project before it starts its container.
// A launcher has done its work when its editor answers. It is left following the container's log
// (into .run/editor-<form>.log) and goes when this app does. One that neither answers nor ends
// is stopped after EDITOR_START_LIMIT_MS, so the other form's editor is not kept waiting behind it.
let launching = Promise.resolve();
function startEditor(editor) {
  if (editor.launcher) return;
  editor.failed = null;
  editor.tail = [];
  editor.startedAt = Date.now();
  editor.launcher = launching.then(() => new Promise((resolve) => {
    fs.mkdirSync(RUN_DIR, { recursive: true });
    const log = fs.createWriteStream(path.join(RUN_DIR, `editor-${editor.form}.log`));
    // (the editor without Docker runs the `effortless` command: the app's own, as the jobs' are; the tables' editor is told its folder, which is this app's)
    const env = { ...cliEnv(), ...(editor.base ? { EDITOR_BASE_PATH: editor.base } : {}), TABLES_EDITOR_DIR };
    const child = spawn('bash', [START_SCRIPT, editor.flag], { cwd: PROJECT, env, stdio: ['ignore', 'pipe', 'pipe'] });
    editor.child = child;
    const keep = (data) => { log.write(data); editor.tail = [...editor.tail, ...String(data).split('\n').map((l) => l.trim()).filter(Boolean)].slice(-12); };
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    let settled = false;
    const settle = (failed) => {
      if (settled) return;
      settled = true;
      clearInterval(watch);
      editor.launcher = null;
      editor.failed = failed;
      resolve();
    };
    const began = Date.now();
    const watch = setInterval(async () => {
      if (await editorAnswers(editor)) return settle(null);
      if (Date.now() - began < EDITOR_START_LIMIT_MS) return;
      settle([`The editor did not answer at ${editor.url} within ${Math.round(EDITOR_START_LIMIT_MS / 1000)} s, so its launcher was stopped.`, ...editor.tail.slice(-6)].join('\n'));
      child.kill();
    }, 1000);
    const ended = async (why) => {
      log.end();
      editor.child = null;
      settle((await editorAnswers(editor)) ? null : [why, ...editor.tail.slice(-6)].join('\n'));
    };
    child.on('error', (e) => ended(e.message));
    child.on('close', (code) => ended(`${path.relative(PROJECT, START_SCRIPT)} ${editor.flag} ended (${code ?? 'stopped'}) before the editor answered at ${editor.url}.`));
  }));
  launching = editor.launcher;
}
// The launchers go with the app, however it is stopped.
process.on('exit', () => { for (const editor of Object.values(EDITORS)) editor.child?.kill(); });
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, () => process.exit(0));
// An editor that follows the town is made level with it when it is opened, before the page goes there (editor.js asks here).
async function openedEditor(editor, engine) {
  const state = await editorState(editor);
  if (state.state === 'running' && editor.follows) {
    editorOpened = true;
    await takeFiles(engine);                              // a Save of it that waits is taken first, or the reader is told why it is not
    // (a Save that still waits for the reader to save or discard here is not written over; one that was refused is, as the reader was told)
    const file = hashOfTablesFile();
    if (file === tablesFileSeen || file === tablesFileHeld) await followTablesEditor(engine);
  }
  return state;
}
app.get('/api/editor', route((req) => openedEditor(editorOf(req), engineOf(req))));
app.post('/api/editor/start', route(async (req) => {
  const editor = editorOf(req);
  if (!(await editorAnswers(editor))) {
    if (editor.follows && !editor.launcher) await prepareTablesEditor(engineOf(req));      // its folder: the editor's own files and the tables as they are now
    startEditor(editor);
  }
  return openedEditor(editor, engineOf(req));
}));

app.use('/rulebook-explainer-dag', express.static(path.join(PROJECT, 'explainer/rulebook-explainer-dag'), { maxAge: 0 }));
// /rulespeak (the documentation) is app/public/rulespeak: its build step writes inside the app's folder, so a published
// stage, which has no generated file from outside it, makes the page at publish (effortless.json, rulebooktorulespeak).
app.use('/effortless-xlsx', express.static(path.join(PROJECT, 'effortless-xlsx')));
// (the rulebook file the app runs on, wherever it is: a test's copy, a town's; the folder beside it is the project's)
app.get(`/rulebook/${path.basename(HUB)}`, (req, res) => res.sendFile(HUB));
app.use('/rulebook', express.static(path.join(PROJECT, 'effortless-rulebook')));
// The concept rulebook's folder: its file, its documentation and its explainer, as the build wrote them.
app.use('/concept-rulebook', express.static(path.join(PROJECT, 'concept-rulebook'), { maxAge: 0 }));
// The explainer of the town's tables (the build steps towntablesexplainerdag and towntablesexplainertypescript): what the graph
// beside a stop and a card open behind a concluded fact. It is made for the fields the build's tables have.
// The explainer of the town's tables is the one for the fields the town has NOW (tablesEngine.explainer): the build's while they are the
// build's, else one the catalog writes for them. A page's files are never held up by the making: until it is made they are the build's,
// and stamp.json, which the explainer asks whenever a card opens and the page asks before it lets a mark open, waits for the making and
// then names it, so the page takes the town's own explainer in place (the explainer's own way of following a build). A making that
// failed is said by stamp.json, in words.
const explainerFolders = new Map();
const servedFrom = (dir) => { if (!explainerFolders.has(dir)) explainerFolders.set(dir, express.static(dir, { maxAge: 0 })); return explainerFolders.get(dir); };
app.use('/town-tables/explainer', async (req, res, next) => {
  const stamp = /\/stamp\.json$/.test(req.path);
  try {
    const dir = stamp ? await tablesEngine.explainer(engineOf(req)) : tablesEngine.explainerAtHand(engineOf(req));
    servedFrom(dir ?? path.join(PROJECT, 'town-tables', 'explainer'))(req, res, next);
  } catch (e) {
    // (the files are only what the page starts from; what cannot be made is said by stamp.json, which the page asks before a mark opens)
    if (!stamp) return servedFrom(path.join(PROJECT, 'town-tables', 'explainer'))(req, res, next);
    res.status(500).json({ error: `The explainer of this town's tables could not be made: ${e.message}` });
  }
});
// (the tables as the build wrote them from version 1: what the rulebook file page shows as "the file as saved")
app.get('/town-tables/effortless-rulebook.rulebook.json', (req, res) => res.sendFile(path.join(PROJECT, 'town-tables', 'effortless-rulebook.rulebook.json')));
// (the street was a page of the hand-written model's folder until 2026-12-18: an address of before goes to where it is now, a page of the app)
app.use('/sdlaf-model/street', (req, res) => res.redirect(`/v2/street${req.url}`));
// Two sets of pages (owner, 2026-12-08: "the new app should be at a different route. Like /v1/ old pages, /v2/ new
// pages"). /v2/ is the line of stops (public/v2/), and the app opens there. /v1/ is the previous app, the four tabs:
// the pages of public/ itself, which also keep the addresses they always had (/index.html, /admin.html, and / with
// anything after it: /?step=1, /?embed=1), so a link of before and a film's address still answer.
// The bare address is home (owner, 2026-12-14: "The landing page should show a single town version ... when they click it THEN and only then would it show
// this full page"): the town's saved versions as houses, and a new town from a template. A house opens the line of stops.
// (A copy has no home of its own: its houses are the front's. Its bare address, and the pages of versions, are the town.)
if (AS_TOWN || ENGINE_ONLY) app.get(['/', '/v2/towns.html', ...(AS_TOWN ? ['/versions.html', '/v1/versions.html'] : [])], (req, res, next) => (req.path === '/' && Object.keys(req.query).length ? next() : res.redirect('/v2/')));
app.get('/', (req, res, next) => (Object.keys(req.query).length ? next() : res.redirect('/v2/towns.html')));
// There is one app: the line of stops (owner, 2026-12-17: "remove the legacy view - just show the new view ... ALWAYS go to v2"). The pages of the four-tab app
// answer only INSIDE a stop (a request that says ?frame= or ?embed=: the stops are built from them); asked for on their own, at /index.html, /admin.html, /v1/..., or
// the bare address with a query, they go to the stop that shows the same thing, or home. (An address in a film or a link of before lands in the right place.)
const LEGACY_STOP = { 'index.html': 'graph', 'admin.html': 'ontology', 'concepts.html': 'concepts', 'sdlaf.html': 'postgres', 'owl.html': 'owl' };   // the tabs (file, versions and editor are not tabs: the header's More and Save still go to them)
app.use((req, res, next) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const page = /^(?:\/v1)?\/([a-z]+\.html)$/.exec(req.path)?.[1], bare = req.path === '/' || req.path === '/v1/' || req.path === '/v1';
  if (!bare && !LEGACY_STOP[page]) return next();
  // (the town's graph, panel and card were modes of the fourth tab's page until 2026-12-18: they are the page /v2/graph.html)
  if (page === 'sdlaf.html' && req.query.frame !== undefined) return res.redirect(`/v2/graph.html${req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : ''}`);
  if (req.query.frame !== undefined || req.query.embed !== undefined) return next();
  if (bare) return res.redirect(Object.keys(req.query).length ? '/v2/' : '/v2/towns.html');
  return res.redirect(`/v2/?stop=${LEGACY_STOP[page]}`);
});
app.use('/v1', (req, res, next) => (req.path.startsWith('/v2') || req.path.startsWith('/v1') ? res.status(404).end() : next()), express.static(path.join(HERE, 'public')));
app.use('/', express.static(path.join(HERE, 'public')));

// The app answers on this machine only, unless it is told otherwise: a copy of the site in a container of its own (SAAS-PLAN.md) is reached from
// outside the container, so it is started with HOST=0.0.0.0.
app.listen(PORT, process.env.HOST || '127.0.0.1', () => {
  console.log(`Effortless Towns on http://localhost:${PORT} (rulebook ${path.relative(REPO, HUB)}, database ${DATABASE_URL})`);
  if (AS_TOWN) bootChecks().catch((e) => console.error(`getting ready: ${e.message}`));
});
