#!/usr/bin/env node
// Makes a town the rulebook files' version 1: the town the build is made from, and the one a site with no towns of its
// own opens on. With no argument it is the built-in town the rulebook marks as the default (TownTemplates.IsDefault).
//
//   node tools/lay-town.mjs                         the default town
//   node tools/lay-town.mjs emoji-town              a built-in town, by its id
//   node tools/lay-town.mjs path/to/a.town.json     any town file
//
// It writes the rulebook file (lib/laytown.mjs), stored rows only. Build afterwards (tools/build.sh): the generated
// files hold the old town.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Workspace } from '../app/lib/workspace.mjs';
import { layTown } from '../app/lib/laytown.mjs';
import { builtInTowns, townRows } from '../app/lib/townfile.mjs';

const PROJECT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HUB = path.join(PROJECT, 'effortless-rulebook/effortless-rulebook.json');
const asked = process.argv[2];
const towns = builtInTowns(new Workspace(HUB), path.join(PROJECT, 'towns'));
const builtIn = asked ? towns.find((t) => t.id === asked) : towns.find((t) => t.isDefault);
const file = builtIn ? builtIn.path : asked;
if (!file || !fs.existsSync(file)) { console.error(`lay-town.mjs: there is no town ${asked ?? '(the rulebook marks no default town)'}; the built-in towns are ${towns.map((t) => t.id).join(', ')}`); process.exit(1); }
const rows = townRows(fs.readFileSync(file, 'utf8'), HUB);
const laid = layTown({ hubPath: HUB, town: Object.fromEntries(Object.entries(rows).map(([name, data]) => [name, { data }])) });
console.log(`${path.relative(PROJECT, file)} is version 1 of the rulebook files now: ${laid.individuals} individuals, ${laid.statements} statements. Build to make the generated files follow.`);
