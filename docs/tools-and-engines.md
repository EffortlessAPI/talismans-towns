# The tools and the engines

[Back to the front page](../README.md)

## What the rulebook tools add

| Tool | What it adds | Where |
|---|---|---|
| Interchangeable engines | The page computed by the **Postgres views**, the **generated TypeScript**, or the **generated OWL and SHACL rules**. Same rows, same page; a switch picks the engine. | More, in the header |
| Conformance | Every engine's answers for the current facts, compared value by value with the conformance harness's own rule for when two values are equal. | Compare, in More |
| Explainer | Hover a dotted value for its rule in plain words and its witness: the values it came from, down to the stated facts. | Every computed value on a stop |
| Documentation | Every rule in plain language, in 16 languages. | `/rulespeak/documentation.html` |
| The ontology form | Every table of the rulebook as an editable grid: rules, properties and their wiring, wording, layouts, buttons, the cast, the engines themselves. Edits apply at once on every engine. Save keeps the rows as the next version, in the app's database. | The Ontology stop |
| The concept form | The same ontology as ordinary tables: a table of individuals, a table per class, a table or a column per property, with each property's attributes beside it. Add a person, a class, a relationship or a column there and every stop shows it. | The Concepts stop |
| OWL, both ways | The ontology as the OWL an ontologist opens (Turtle): classes, properties with their axioms, individuals, the facts in effect, and the links to schema.org, FOAF and RELATIONSHIP. **Download the ontology as OWL** writes it from the rows as they are; **Import OWL** takes a Turtle file in as unsaved changes, and refuses by name what the model cannot hold. | More, in the header; [`ontology/`](../ontology/effortless-rulebook.ttl); the [namespace](https://effortlessapi.github.io/effortless-rulebooks/ns/towns) |
| LinkML, both ways | The rulebook as a [LinkML](https://linkml.io) schema: a class per table, an attribute per field, a link as a range, and each lookup, aggregation and formula carried exactly as the rulebook writes it (`erb:formula`), since LinkML has no word for them. **LinkML schema** and **LinkML data** download the two files from the rows as they are (the data is an instance of the schema that LinkML's own validator accepts); **Import LinkML data** reads a data file back as unsaved changes. Each form has its own: the ontology form, the concept form (a class per class of the ontology), and the model. | More, in the header; [`linkml/`](../linkml/effortless-rulebook.linkml.yaml); the catalog's `rulebook-to-linkml` and `linkml-to-rulebook` |
| Ask HermiT | The exported OWL, with the axioms of the rules that are switched on, read by the HermiT reasoner; what it entails is held against what the page concludes, fact for fact. | Ask HermiT, in More |
| Excel | Export the current rows as a workbook with every rule as a live formula (about 30 s). Edit it in Excel and import it again (about 2 s): the edits arrive as unsaved changes. The concept form and the model export and import their own workbooks the same way. | More, in the header |
| Rulebook editor | The platform's generated editor for tables, fields and formulas, in its own container. A second one opens the concept rulebook and a third the town's tables (the Rulebook stop: it is handed the town as it is when it is opened). More links to the editor of the form the stop acts on and starts it when it is not running, and a Save made there comes back into the app: the rulebook file's as version 1, the concept rulebook's as the next version. | More, in the header |

The tools list itself is the rulebook's `RulebookTools` table, and the engines are its
`Engines` table.

**Both forms of the rulebook have the same tools.** The ontology form (things, properties,
statements) and the concept form (the same facts as tables) each have their own explainer,
documentation in 16 languages, Excel and LinkML export and import, rulebook editor and rulebook file,
and both compare the engines. A tool row says which form it is about (`RulebookTools.Form`):
the header's More lists the tools of the form the stop acts on: its Excel, the ontology as OWL, its LinkML, its
rulebook editor, the explainer, the documentation, the file and the versions. The build makes the concept
rulebook's documentation and explainer from the concept rulebook file, with the same two
generators, into `concept-rulebook/rulespeak/` and `concept-rulebook/explainer/`.

### The header, and what each control does

- **One header on every page.** On its band: the app's name, one control for the version and Save (with what is
  unsaved, a name for the version and Discard), Undo and Redo, and More. More holds the rest: which engine computes,
  Compare, Ask HermiT, Start blank, and for the form the stop acts on its Excel, LinkML, rulebook editor,
  documentation, explainer, file and the versions. The second row is the line of stops, ending in Discuss.
- **One Save keeps every form's rows** as the next version, so a change made at any stop is saved from any stop.
- **Controls come in three shapes, by what they do.** A *switch* picks one of a few and stays here. A *button* does
  something to the rows: filled is the main one, red undoes work, a down or up arrow means a file leaves or comes
  in. An *underlined link* goes somewhere: `→` is another page of this app, `↗` opens in a new tab.
- **A version is named, and is kept in the app's database.** Version 1 is the rulebook file, what the platform
  builds. Each Save makes the next version, a row of the rulebook's `RulebookVersions` table; rows that say what a
  version says are that version (each is named by a hash of what it says). Undo and Redo go change by change, back
  to the last saved version. **Make v1** is the one thing that writes the rulebook files, so the platform builds
  them. [Towns and versions](towns-and-versions.md) says how versions are houses on a street and how one version's
  facts are laid over another's rules.

## One set of rows, three engines

The app keeps one copy of the rulebook's stored rows as they are right now (the
*workspace*). Every change made at any stop is written there. An engine computes
everything else from those rows:

| Engine | How it computes | A click takes about |
|---|---|---|
| Postgres views | The rows are mirrored into the generated base tables; values are columns of the generated `vw_*` views. | 0.4 s |
| TypeScript | The generated `effortless-typescript/` SDK, imported into the app's own process: a click is one `evaluate(rows)` call over the live rows. No database, no other process, no files, nothing regenerated. | 0.1 s |
| OWL and SHACL rules | The generated `effortless-owl/` ontology and rules are run over individuals written from the rows, by the harness's own OWL runner (a SPARQL engine executing the rules in `sh:order`). | 2.2 s |

The app holds no rule of its own on any engine. A fact such as "Donny attends Bremen
Elementary" is a row, so ticking it is a data change: the TypeScript engine calls the same
compiled SDK again with the new rows. OWL goes through
[`orchestration/live_substrates.py`](../../../orchestration/live_substrates.py), a platform
tool that runs a substrate on live rows and compares substrates' answers with
`test-orchestrator.compare_values`. It works for any project that builds those substrates.

A request names its engine with the `X-ERB-Backend` header (`postgres`, `typescript`,
`owl`); one that names none gets the engine the running app is on, and a saved version remembers the engine it was
saved with.
