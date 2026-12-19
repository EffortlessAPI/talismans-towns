// A house opened in the engine keeps its own number (owner, 2026-12-18: "This pretty much ALWAYS shows v1, even when I open up v4. And then the
// 'save as' pretty much always just shows version 2").
//
// A person's town is a street of houses numbered 1, 2, 3 ...; opening one lays its rows into the engine (the site itself, or a copy) as the engine's own
// "version 1", and what is saved there is the engine's 2, 3 ... until it is kept as the town's next houses (`of.numbers` in server.js maps the one to the
// other). The header said the engine's numbers, so it read "Rulebook v1" over house 4 and offered "Save v2" over a town that already had houses up to 4.
// The header (GET /api/town-admin/changes: `version`, `pending.number`) and the Save (`version`) must say the town's numbers.
//
//   node --test testing/app/house-numbers.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43892;

function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ask, ok };
}

test('a house opened keeps the town\'s number in the header, and the next Save is the town\'s next number', async () => {
  const app = await startApp({ engine: 'typescript', port: PORT, env: { RUN_AS: '' } });
  try {
    const me = visitor(`http://localhost:${PORT}`);
    await me.ok('POST', '/api/join', { email: 'donny@towns.test' });
    await me.ok('POST', '/api/auth/simulated/sign-in', { email: 'donny@towns.test' });
    const houses = async () => (await me.ok('GET', '/api/home')).towns[0].houses;
    const first = (await houses())[0];
    await me.ok('POST', '/api/houses/open', { facts: first.key });
    // three Saves in the engine: the town's houses 2, 3 and 4 once they are kept
    for (const rule of ['chain', 'symmetric', 'disjoint']) {          // each Save says something new (rows that say the same are the same house)
      await me.ok('POST', `/api/rules/${rule}/switch`, { on: false });
      await me.ok('POST', '/api/town-admin/save', { name: `no ${rule}` });
    }
    // another house is opened and then this one again, so what was saved is kept as houses
    await me.ok('POST', '/api/houses/open', { facts: first.key, engine: 'postgres' });
    await me.ok('POST', '/api/houses/open', { facts: first.key, engine: 'typescript' });
    const numbers = (await houses()).map((h) => h.number).sort((a, b) => a - b);
    assert.deepEqual(numbers, [1, 2, 3, 4], 'the town has four houses');
    const fourth = (await houses()).find((h) => h.number === 4);
    await me.ok('POST', '/api/houses/open', { facts: fourth.key });
    const look = () => me.ok('GET', '/api/town-admin/changes');
    assert.equal((await look()).version, 4, 'the header says the house that is open: v4, not the engine\'s v1');
    assert.equal((await look()).pending, null, 'nothing is unsaved');
    await me.ok('POST', '/api/rules/domain/switch', { on: false });
    assert.equal((await look()).pending.number, 5, 'the Save offered is the town\'s next number: v5, not the engine\'s v2');
    assert.equal((await me.ok('POST', '/api/town-admin/save', { name: 'five' })).version, 5, 'and it is saved as v5');
    assert.equal((await look()).version, 5, 'after it the header says v5');
  } finally { app.stop(); }
});
