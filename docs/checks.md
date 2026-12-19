# How it is checked

[Back to the front page](../README.md)

## What holds the rules

Three engines made from the same formulas agree with each other by construction of the tools, so the check that
matters is against something that was not made from this rulebook: the HermiT reasoner, which reads the ontology as
OWL and knows nothing of this project. Until 2026-12-17 a second outside check ran her live page's own script beside
this app; it went when the town became this project's own ([Where it came from](origin.md)).

| Test | What it holds | Result when last counted (2026-12-01) |
|---|---|---|
| [`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) | **HermiT against the rulebook.** The live ontology written as OWL and read by HermiT, held against what each engine concluded, over random towns with every rule and axioms the seed does not have; and three cases made on purpose: a contradiction, a symmetric and transitive property (self links), and a file outside OWL 2 DL. | 6 of 6; the numbers are under [Checked against HermiT](ontologists.md#checked-against-hermit) |
| [`testing/app/rounds.test.mjs`](../testing/app/rounds.test.mjs) | The reasoning beyond what her page wires, on each engine: a rule reading another rule's conclusion (an inverse of what the symmetric rule concluded), an ancestor five parents away, and a wiring that needs seven rounds, which is counted and said. | 9 of 9 |
| [`testing/app/owl.test.mjs`](../testing/app/owl.test.mjs) | The ontology as OWL, out of the app and back in: the download is the platform tool's writing of the live rows, a downloaded file imports as no change, an edited one as the matching change to review, and a file the model cannot hold is refused whole. | 5 of 5 |
| [`scripts/tests/test_ontology_owl.py`](../../../scripts/tests/test_ontology_owl.py), [`test_owl_reasoner.py`](../../../scripts/tests/test_owl_reasoner.py) | The platform's side: each line of the OWL mapping, each refusal, the round trip, and how a rulebook is held to HermiT. | 23 of 23, 10 of 10 |
| [`testing/tables/town-tables.test.mjs`](../testing/tables/town-tables.test.mjs) | The town as tables, which the platform writes from the stored rulebook: on the committed town and on every built-in town, with every rule on, the rules as stored and each rule off, the tables conclude what the stored rulebook's own engine concludes and count the same; an OWL 2 RL reasoner concludes the same and the tables written back as OWL are the same ontology; and who is of each class the rulebook defines is what HermiT concludes from the definitions, at every setting. | 5 of 5 |
| [`testing/app/app.test.mjs`](../testing/app/app.test.mjs) | Editing, on each engine: a new property wired to the Symmetric rule by adding a row, a new name that finds its portrait, new wording, Save, Discard, and the engines still agreeing afterwards. Also the candidate generator against the rulebook's stored rows, the Excel round trip, and Make v1's refusal to overwrite a file someone else changed. | 15 of 15 |
| [`testing/app/open-world.test.mjs`](../testing/app/open-world.test.mjs) | Open world on each engine: a stated fact is TRUE, a fact nothing states or concludes is blank (not known, never FALSE), a rule's conclusion is TRUE, and switching a fact off leaves it not known. | 4 of 4 |
| [`testing/app/concepts.test.mjs`](../testing/app/concepts.test.mjs) | The concept form on each engine: a view of the same rows, and every kind of edit made there (a person, a class, a relationship, a column, symmetric, transitive, a subproperty) showing on the Graph stop; through Excel and through its file. | 8 of 8 |
| [`testing/app/editors.test.mjs`](../testing/app/editors.test.mjs) | The rulebook editors from the app's side: an editor is started from its link (and one that does not start says why), and a file an editor saved is taken in (the rulebook file as version 1, the concept rulebook as the next version) without the app writing a file, and never over something it would lose. | 8 of 8 |
| [`testing/app/versions.test.mjs`](../testing/app/versions.test.mjs) | The versions: Save writes none of the three files and keeps the version in the app's database; Switch and Reset work from there; a database loaded again has only version 1; Make v1 writes the three files as the new version 1. | 8 of 8 |
| [`testing/app/readme.test.mjs`](../testing/app/readme.test.mjs) | The README and these pages against the rulebook: every count they state that the rulebook can answer, and every file they link to. | 8 of 8 |
| [`scripts/tests/test_live_substrates.py`](../../../scripts/tests/test_live_substrates.py) | The platform tool: TypeScript and OWL follow a change to the live rows, agree on every computed value, and a wrong value is named. | 8 of 8 |

```bash
node --test --test-concurrency=1 testing/app/          # every app test, one file at a time (about 25 minutes)
node --test testing/app/owl-reasoner.test.mjs          # HermiT against the rulebook (needs Docker and obolibrary/robot)
python3 ../../scripts/tests/test_ontology_owl.py && python3 ../../scripts/tests/test_owl_reasoner.py
python3 ../../scripts/tests/test_live_substrates.py
```

The app tests run their own server on their own database
(`erb_talismans_towns_test`, created on first use), so they never disturb a
running app, and they save only into temporary copies of the rulebook.

## Conformance

**What these scores say, and what they do not.** Every engine here is generated from the same formulas, so their
agreeing shows that the generators are faithful to the formulas. It does not show that the formulas are right.
The check that does is against something that was not made from this rulebook: the HermiT reasoner
([Checked against HermiT](ontologists.md#checked-against-hermit)).

Two levels, one rule for when two values are equal (`test-orchestrator.compare_values`):

- **Live, in the app.** "Compare the engines" computes every table on every available
  engine from the rows as they are at that moment and lists any value that differs. It
  found two real disagreements while this project was built, both recorded as findings
  against the OWL generator in the root rulebook (`cr-27-04`: a sum with a blank operand and
  a lookup through an empty link come out blank in the generated OWL rules; the formulas
  here were rewritten to avoid both).
- **The repo's harness.** `python3 ../../scripts/run-conformance.py talismans-towns --reset-db --skip-build`
  grades each built substrate against the answer keys baked into the rulebook. For the OWL substrate it also asks
  HermiT (through ROBOT, in Docker) whether the generated file is OWL 2 DL and consistent. That file is the
  substrate's encoding of the rulebook's tables, with no axiom of the town in it, so the verdict says the encoding is
  sound OWL and nothing about the town; the town's own OWL is [`ontology/`](../ontology/effortless-rulebook.ttl).

| The run of 2026-12-01 | Graded values | Score |
|---|---|---|
| effortless-postgres | 56,426 | 100% |
| effortless-typescript | 56,426 | 100% |
| effortless-python | 56,426 | 100% |
| effortless-xlsx | 56,426 | 100% |
| effortless-owl | 56,426 | 100%; HermiT on the substrate's file: OWL 2 DL, consistent, no unsatisfiable class |

A run in which an engine does not pass now fails, and is recorded as what it was. The attempt before this one is
why: its TypeScript step failed to regenerate, it was graded at 38,340 of 56,426, and the record said success at 100%
with the counts of a run five days earlier. That was a defect of the repo's harness, not of this project (root
findings `cr-23-04` and `cr-23-05`; `scripts/tests/test_conformance_records_this_run.py`).

The run of 2026-11-26 before the first green one scored every value but HermiT found the generated
file inconsistent: the OWL generator had declared the property-to-property links on
`Properties` to be inverses of one another. Those links now live in `PropertyAxioms`, which
the generator reads correctly; the generator's defect is finding `cr-28-01`.
