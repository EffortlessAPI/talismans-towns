#!/usr/bin/env node
// Compiles the generated tables' TypeScript engine (town-tables/effortless-typescript/) into its dist/, which the tests and the app import.
//
// The build step towntablestypescript writes the engine's sources; this step, right after it, compiles them, so that
// the committed dist/ is always the committed sources'. How an engine is compiled is app/lib/compile-engine.mjs, which
// the running app uses too.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEngine } from '../app/lib/compile-engine.mjs';

const project = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const built = compileEngine(path.join(project, 'town-tables', 'effortless-typescript'), path.join(project, 'effortless-typescript'));
console.log(`compiled ${path.relative(project, path.dirname(built))}`);
