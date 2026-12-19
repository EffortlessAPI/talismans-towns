// Compiles a generated TypeScript engine (the sources rulebook-to-typescript writes) into its dist/.
//
// The compiler is the one the project's own generated TypeScript already has (effortless-typescript/node_modules: the
// app installs it the first time it starts); where it is not there yet it is installed there, the way the app's own
// engine does. One implementation: the build step (tools/compile-tables-engine.mjs) and the running app (the tables'
// engine for an ontology the build has not seen) both call it.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

export function compileEngine(engineDir, compilerHome) {
  const tsc = path.join(compilerHome, 'node_modules', '.bin', 'tsc');
  if (!fs.existsSync(tsc)) execFileSync('npm', ['install', '--include=dev', '--no-audit', '--no-fund', '--silent'], { cwd: compilerHome, stdio: 'inherit' });
  if (!fs.existsSync(tsc)) throw new Error(`${tsc} is not there after npm install in ${compilerHome}: the engine in ${engineDir} cannot be compiled`);
  // The sources import node's types, which are found beside the compiler: the engine's folder borrows that folder for the run.
  const borrowed = path.join(engineDir, 'node_modules');
  fs.rmSync(borrowed, { recursive: true, force: true });
  fs.symlinkSync(path.join(compilerHome, 'node_modules'), borrowed);
  try {
    fs.rmSync(path.join(engineDir, 'dist'), { recursive: true, force: true });
    execFileSync(tsc, ['-p', '.'], { cwd: engineDir, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8' });
  } catch (e) {
    throw new Error(`the engine in ${engineDir} did not compile: ${String(e.stdout || e.message).split('\n').slice(0, 6).join(' ')}`);
  } finally {
    fs.rmSync(borrowed, { force: true });
  }
  const built = path.join(engineDir, 'dist', 'erb_sdk.js');
  if (!fs.existsSync(built)) throw new Error(`the compiler wrote no ${built}`);
  return built;
}
