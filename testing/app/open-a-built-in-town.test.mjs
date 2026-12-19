// A house opened is the town that house is (owner, 2026-12-18: "After a restart - the ascii town characters come back with bremen town musician town. I click on this
// town, and this is what opens: the default town or something"). A person starts a town from a built-in template (ASCII Town), clicks its house, and what the app
// shows is that town: its name, its people, its facts, whatever town the site was running before.
//
//   node --test testing/app/open-a-built-in-town.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from '../her-app/lib.mjs';

const PORT = 43899;

function visitor(origin) {
  let cookie = null;
  const ask = async (method, url, body) => {
    const r = await fetch(origin + url, { method, redirect: 'manual', headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) }, body: body ? JSON.stringify(body) : undefined });
    const set = r.headers.get('set-cookie'); if (set) cookie = set.split(';')[0];
    return { status: r.status, body: await r.json().catch(() => null) };
  };
  const ok = async (method, url, body) => { const r = await ask(method, url, body); if (r.status !== 200) throw new Error(`${method} ${url}: ${r.status} ${r.body?.error ?? r.body?.message ?? ''}`); return r.body; };
  return { ok };
}

for (const [who, email] of [['an admin', 'admin@towns.test'], ['a member', 'donny@towns.test']]) {
  test(`${who} who clicks the house of a town started from ASCII Town is shown ASCII Town`, async () => {
    const app = await startApp({ engine: 'typescript', port: PORT + (email.startsWith('admin') ? 0 : 1), env: { RUN_AS: '' } });
    try {
      const me = visitor(`http://localhost:${PORT + (email.startsWith('admin') ? 0 : 1)}`);
      await me.ok('POST', '/api/join', { email });
      await me.ok('POST', '/api/auth/simulated/sign-in', { email });
      const bremen = (await me.ok('GET', '/api/home')).towns[0].houses[0];
      await me.ok('POST', '/api/houses/open', { facts: bremen.key });        // the site is running the starter town first
      const made = await me.ok('POST', '/api/towns', { from: 'town:ascii-town', label: 'ASCII Town' });
      const home = await me.ok('GET', '/api/home');
      const ascii = home.towns.find((t) => t.label === 'ASCII Town').houses[0];
      await me.ok('POST', '/api/houses/open', { facts: ascii.key });
      let town;
      for (let i = 0; i < 10; i++) { town = await me.ok('GET', '/api/town'); if (!town.error) break; await new Promise((r) => setTimeout(r, 300)); }
      assert.equal(town.world.Label, 'ASCII Town', `the town's name is the house's (${town.world.Label})`);
      assert.ok(town.individuals.some((i) => i.id === 'Tilde'), `its people are ASCII Town's: ${town.individuals.map((i) => i.id)}`);
      assert.ok(!town.individuals.some((i) => i.id === 'Otto'), 'and none of the default town\'s');
    } finally { app.stop(); }
  });
}
