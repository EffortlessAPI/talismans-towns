// A town laid over this build's rulebook files, as their version 1.
//
// A town is what a version says of the town: its facts and its rules (the tables version 1's __meta__ names as
// version-fact-tables and version-rule-tables: the cast, the stated facts, the rule switches, the properties, the
// settings). Everything else of a rulebook (the words of the pages, the stops, the layout, the schema) is the
// build's. So a town saved under one build opens under another: its rows are laid over this build's fields, and a
// field the town's rows do not have (it was added since) keeps what this build's own row says.
//
// It is done to the rulebook FILE, because the file is what everything reads: the app at its start, its three
// engines, its rulebook editors. The candidate rows the rules read are made by the app's one generator (candidates.mjs).
//
// Two callers: a copy of the site that is handed the town it is to run (SAAS-PLAN.md), and the tests, which start
// from a town of their own (testing/fixtures/) and never from whatever version 1 was last made.
import { Workspace } from './workspace.mjs';
import { syncCandidates } from './candidates.mjs';

const LISTS = ['version-fact-tables', 'version-rule-tables'];

// The tables that are the town, as this build's rulebook names them.
export function townTables(ws) {
  return LISTS.flatMap((key) => {
    const row = ws.get('__meta__', key);
    if (!row) throw new Error(`${ws.hubPath}: its __meta__ has no row ${key}, which says which tables are a town's`);
    return JSON.parse(row.JsonValue);
  });
}

// Rows of a town that name a thing or a property the town does not have are no part of it: a competency question about somebody who is not in town, a
// link of theirs to another vocabulary. They go, as they do when an individual leaves town (explainer.removeThings). A town can come to hold such rows by
// a mix (the rules of one version over the facts of another); on 2026-12-14 a version saved from such a mix could not be opened again
// ("CompetencyQuestions.Object: Things has no row Martin"). The stated facts are not dropped here: a fact with nothing to stand on is refused, by name
// (syncCandidates' lostStated). Returns what was dropped, as "<table> <key>".
const CAST = ['Things', 'Properties'], CANDIDATES = ['Statements', 'Firings', 'DisjointChecks'];
export function dropOrphans(ws, tables) {
  const dropped = [];
  for (const name of tables) {
    if (CAST.includes(name) || CANDIDATES.includes(name)) continue;
    const t = ws.table(name), links = t.fields.filter((f) => f.type === 'relationship' && CAST.includes(f.relatedTo));
    if (!links.length) continue;
    const orphans = ws.rows(name).filter((row) => links.some((f) => row[f.name] !== null && row[f.name] !== '' && !ws.get(f.relatedTo, row[f.name])));
    if (!orphans.length) continue;
    ws.removeMany(name, orphans.map((row) => row[t.key]));
    dropped.push(...orphans.map((row) => `${name} ${row[t.key]}`));
  }
  return dropped;
}

// A town laid over the rows of a workspace (ws), in memory: the same as layTown below without the files. The front lays an admin's house into its own
// running rows this way (server.js: an admin's towns run in the site itself, and its files stay the build's). Returns what was laid.
export function layTownInto(ws, town) {
  const tables = townTables(ws);
  const missing = tables.filter((name) => !Array.isArray(town[name]?.data));
  if (missing.length) throw new Error(`The town to lay has no rows for ${missing.join(', ')}: a town is the rows of ${tables.join(', ')}`);
  const rows = { ...ws.data };
  // The platform's own classes (Person, Building, School, Student: rows of Things no town brought) are this BUILD's, whatever the town's rows say of
  // them and whether or not the town has them: a town saved before the platform had Building, and School as a kind of it (2026-12-19), is laid with
  // both, as a town file is (townfile.mjs takes them from the build too). Without it such a town had a class definition that names a class it lacks.
  const platformClasses = ws.rows('Things').filter((thing) => thing.Kind === 'class' && thing.IsCarried !== true).map((thing) => ({ ...thing }));
  for (const name of tables) {
    const t = ws.table(name);
    rows[name] = town[name].data.map((theirs) => {
      const ours = ws.get(name, theirs[t.key]);
      return Object.fromEntries(t.stored.map((f) => [f, f in theirs ? theirs[f] : ours ? ours[f] : null]));
    });
  }
  {
    const t = ws.table('Things'), mine = new Map(platformClasses.map((c) => [c[t.key], c]));
    let last = Math.max(0, ...rows.Things.map((thing) => Number(thing.SortOrder) || 0));
    rows.Things = rows.Things.map((thing) => (mine.has(thing[t.key]) ? Object.fromEntries(t.stored.map((f) => [f, f === 'SortOrder' ? thing.SortOrder : mine.get(thing[t.key])[f] ?? null])) : thing));
    const has = new Set(rows.Things.map((thing) => thing[t.key]));
    for (const c of platformClasses) if (!has.has(c[t.key])) rows.Things.push(Object.fromEntries(t.stored.map((f) => [f, f === 'SortOrder' ? ++last : c[f] ?? null])));
  }
  // The classes a town works out (ClassDefinitions) are the platform's, as this build's file has them, with the town's OWN laid over them: a
  // definition the town wrote or changed is marked IsCarried and wins; one it did not touch is this build's, whatever the build the town was
  // saved under said (a town saved when Empty building was "a school nobody attends" is laid with today's). A copy's file may hold the last
  // town's own definition under a platform's name: then the town's unmarked row stands for the platform's.
  if (ws.tables.ClassDefinitions) {
    const t = ws.table('ClassDefinitions');
    const stored = (row) => Object.fromEntries(t.stored.map((f) => [f, row[f] ?? null]));
    const theirs = Array.isArray(town.ClassDefinitions?.data) ? town.ClassDefinitions.data : [], laid = new Map();
    for (const row of theirs) if (row.IsCarried !== true) laid.set(row[t.key], stored(row));
    for (const row of ws.hub.doc.ClassDefinitions?.data || []) if (row.IsCarried !== true) laid.set(row[t.key], stored(row));
    for (const row of theirs) if (row.IsCarried === true) laid.set(row[t.key], stored(row));
    rows.ClassDefinitions = [...laid.values()].sort((a, b) => (a.SortOrder ?? 0) - (b.SortOrder ?? 0));
  }
  ws.replaceAll(rows);
  const dropped = dropOrphans(ws, tables);
  for (const name of tables) for (const row of ws.rows(name)) ws.checkLinks(name, row);
  const candidates = syncCandidates(ws, Math.max(0, ...ws.rows('Statements').map((r) => r.SortOrder)) + 1);
  if (candidates.lostStated?.length) throw new Error(`The town states ${candidates.lostStated.length} fact(s) about a thing or a property it does not have: ${candidates.lostStated.slice(0, 4).join(', ')}`);
  return { tables, individuals: ws.rows('Things').length, statements: ws.rows('Statements').length, candidates, dropped };
}

// town: a rulebook (each table { data: [rows] }), whole or only its town tables. hubPath: this build's rulebook file,
// written in place. Returns what was laid.
export function layTown({ hubPath, town }) {
  const ws = new Workspace(hubPath);
  const laid = layTownInto(ws, town);
  ws.writeFile();
  return laid;
}
