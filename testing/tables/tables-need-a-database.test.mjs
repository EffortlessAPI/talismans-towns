// The town's tables on Postgres are in a schema of the app's own database (town_tables: lib/tables-engine.mjs), which the app makes.
// Until 2026-12-18 they were in a database of their own beside the app's, and a published stage's database server does not let the app make
// one: its role has its one database and no other. Asked for the tables there, Postgres answered a bare "permission denied to create database".
//
// The stage's role is stood in for as held-to-rls.test.mjs does: a role of this machine's Postgres that owns nothing, is no superuser and may
// not create a database, which the app's connection takes.
//
// Run: node --test testing/tables/tables-need-a-database.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { startApp, freshDatabase } from '../her-app/lib.mjs';

const PORT = 43887, DB = `erb_talismans_towns_test_${PORT}`, ROLE = 'towns_test_no_createdb';
const psql = (db, q) => execFileSync('psql', ['-d', db, '-v', 'ON_ERROR_STOP=1', '-qAt', '-c', q], { encoding: 'utf8' }).trim();
const ask = async (url, engine) => { const r = await fetch(`http://127.0.0.1:${PORT}${url}`, { headers: { 'X-ERB-Backend': engine } }); return { status: r.status, body: await r.json() }; };
const linksOf = (town) => town.links.map((l) => `${l.subject}|${l.property}|${l.object}|${l.stated}|${l.concluded}`).sort();

async function asTheStage(mayMakeASchema, run) {
  freshDatabase(DB);
  if (psql('postgres', `SELECT 1 FROM pg_roles WHERE rolname = '${ROLE}'`) !== '1') psql('postgres', `CREATE ROLE ${ROLE} NOLOGIN NOCREATEDB`);
  psql(DB, `GRANT USAGE ON SCHEMA public, auth, app TO ${ROLE}; GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO ${ROLE};
    GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO ${ROLE}; GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public, auth, app TO ${ROLE};`);
  if (mayMakeASchema) psql(DB, `GRANT CREATE ON DATABASE ${DB} TO ${ROLE}`);
  let app = null;
  try {
    app = await startApp({ engine: 'typescript', port: PORT, env: { DATABASE_URL: `postgresql://postgres@localhost:5432/${DB}?options=-c%20role%3D${ROLE}` } });
    await run();
  } finally {
    if (app) app.stop();
    await new Promise((r) => setTimeout(r, 300));
    psql('postgres', `DROP DATABASE IF EXISTS ${DB} WITH (FORCE)`);
    psql('postgres', `DROP ROLE IF EXISTS ${ROLE}`);
  }
}

test('where the app may make no database, Postgres computes the town\'s tables in a schema of the app\'s own database, as TypeScript does', () => asTheStage(true, async () => {
  const typescript = await ask('/api/town', 'typescript');
  assert.equal(typescript.status, 200, typescript.body.error);
  assert.ok(typescript.body.links.length > 5, 'TypeScript computes the town\'s tables');
  const postgres = await ask('/api/town', 'postgres');
  assert.equal(postgres.status, 200, postgres.body.error);
  assert.equal(postgres.body.engine, 'postgres');
  assert.deepEqual(linksOf(postgres.body), linksOf(typescript.body), 'the same links, stated and concluded');
  assert.deepEqual(postgres.body.totals, typescript.body.totals, 'and the same totals');
  assert.equal(psql('postgres', `SELECT count(*) FROM pg_database WHERE datname = '${DB}_tables'`), '0', 'no database was made for them');
  assert.equal(psql(DB, `SELECT count(*) FROM information_schema.views WHERE table_schema = 'town_tables' AND table_name = 'vw_individuals'`), '1', 'they are in the schema');
  const hers = await ask('/api/page', 'postgres');
  assert.equal(hers.status, 200, hers.body.error);
  assert.ok(hers.body.facts.length > 0, 'the stored rulebook is still computed by Postgres, beside them');
  // A build's database step makes the app's database again under a running app: the schema is gone, and is made again when it is asked for.
  psql(DB, 'DROP SCHEMA town_tables CASCADE');
  const again = await ask('/api/town', 'postgres');
  assert.equal(again.status, 200, again.body.error);
  assert.deepEqual(linksOf(again.body), linksOf(typescript.body), 'the tables are back, and say the same');
}));

test('where the app may not even make a schema, Postgres says why in words, and the other engines go on computing the tables', () => asTheStage(false, async () => {
  const postgres = await ask('/api/town', 'postgres');
  assert.notEqual(postgres.status, 200, 'the tables cannot be on Postgres here');
  assert.match(postgres.body.error, /does not let this app make the schema/, 'and the answer says why, in words');
  assert.match(postgres.body.error, new RegExp(`town_tables in ${DB}`), 'naming what it needed');
  assert.match(postgres.body.error, /TypeScript and the rules/, 'and what computes the tables here');
  // asked again, it says the same (nothing half-made is kept and taken for the tables)
  assert.match((await ask('/api/town', 'postgres')).body.error, /does not let this app make the schema/);
  const typescript = await ask('/api/town', 'typescript');
  assert.equal(typescript.status, 200, typescript.body.error);
  assert.ok(typescript.body.links.length > 5, 'TypeScript computes the town\'s tables');
  const hers = await ask('/api/page', 'postgres');
  assert.equal(hers.status, 200, hers.body.error);
}));
