// The town as ordinary tables: written from the live rows by the platform, and taken back as what they say.
//
// What is saved is one rulebook, the ontology form (things, properties, axioms, statements). The catalog tool
// rulebook-to-ontology (its runtime is in the platform, and in app/platform/ on a published site) writes that rulebook
// as Individuals, a table for each property and the formulas that conclude what the axioms state: the same call as
// the build step `towntables`, here on the rows as they are now. The way back is the platform's too: the tables are
// written as the ontology they state (OWL), which is laid over the live rows the way an OWL file is (lib/owl.mjs),
// and what their one Reasoning row says (which rules are on, which properties are part of the ontology, each
// setting) is read by the tool's `reasoning.py said`.
//
// Nothing is decided here: no table of the tables is named, and no rule is known. This module hands rows to the
// platform and hands back what it answers.
import fs from 'node:fs';
import path from 'node:path';
import { ensurePythonPackages } from './engines.mjs';

const RUNTIME = 'rulebook-to-ontology/runtime';
// As the build step towntables asks for them: no rule concludes a self link, and a switch for each property.
const AS_BUILT = ['--reasoning', '--no-self-links', '--property-switches'];

export function createTables({ concepts, owl }) {
  return {
    available: concepts.available,

    // The live rows as tables with their reasoning, as rulebook text.
    rulebook: (engine) => concepts.inTemp(async (dir) => {
      await ensurePythonPackages();      // the tool writes the ontology as OWL on the way, with rdflib
      const { doc } = await concepts.ontology(engine);
      const out = path.join(dir, 'tables.json');
      await concepts.platform(`${RUNTIME}/ontology_to_rulebook.py`, [concepts.put(dir, 'ontology.json', doc), out, ...AS_BUILT], { packages: true });
      return fs.readFileSync(out, 'utf8');
    }),

    // The closed-world checks of the tables (SHACL), as the platform writes them from what the tables' own Schema rows say: which table is a
    // relationship, which cell holds one value, which class a link's two ends are of. Handed the tables as rulebook text.
    shapes: (text) => concepts.inTemp(async (dir) => {
      await ensurePythonPackages();
      await concepts.platform(`${RUNTIME}/rulebook_to_ontology.py`, [concepts.put(dir, 'town.json', JSON.parse(text)), dir], { packages: true });
      const shapes = path.join(dir, 'town.shapes.ttl');
      if (!fs.existsSync(shapes)) throw new Error('rulebook-to-ontology wrote no SHACL shapes for the town\'s tables');
      return fs.readFileSync(shapes, 'utf8');
    }),

    // A tables rulebook that came back from a file format (a workbook somebody edited, LinkML data): the ontology
    // it states is laid over the live rows, and what its one Reasoning row says is returned for the caller to apply
    // (said: { rules: { rule: on? }, properties: { property: part of the ontology? }, settings: { setting: value } }).
    take: (engine, file) => concepts.inTemp(async (dir) => {
      await ensurePythonPackages();
      await concepts.platform(`${RUNTIME}/rulebook_to_ontology.py`, [file, dir], { packages: true });
      const turtle = path.join(dir, `${path.basename(file).replace(/\.json$/, '')}.ttl`);
      if (!fs.existsSync(turtle)) throw new Error(`rulebook-to-ontology wrote no ${path.basename(turtle)} for the tables it was handed`);
      const said = JSON.parse(await concepts.platform(`${RUNTIME}/reasoning.py`, ['said', file]));
      return { ...(await owl.take(engine, fs.readFileSync(turtle, 'utf8'))), said };
    }),
  };
}
