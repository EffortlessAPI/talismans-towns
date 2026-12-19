# From one town to Effortless Towns

Agreed with the owner on 2026-12-17. This file is the plan a session starts from: update it as steps land, and delete
it when the last one has. "The first town" below is the one the project began with: the cast of a television show,
which the explainer this was rebuilt from uses as its example. Nothing in this repository names it any more
(`CLAUDE.md`, "Nothing here names somebody else's town").

## What the owner asked for

The project is a repository of its own, `EffortlessAPI/talismans-towns`, held in `effortless-rulebooks` as a sub-repo.
The product is not about one town: a town is a file that is imported and exported, the default town is generic, and
anybody else's town is a file dropped in. The owner wants no trace of the first town in either repository, in its
files or in its history.

## Decisions (owner, 2026-12-17)

- **History: main's**, one commit a day (this repository's main was squashed that way on 2026-12-17; the commits as
  they were are on the branch `backup/main-before-daily-squash-2026-12-17`).
- **Drop the four-tab app.** The line of stops is the app. Her standalone page and the tests that ran her live page's
  own script are gone. The pages the stops show in their frames stay; they still sit beside `/v2/`, not under it.
- **The full scrub**: every mention in every file, and then in history.
- **Town files are local for now**: drag and drop. Publishing them (ontologies.effortlessapi.com,
  effortlessapi.com/talismans-towns/) is the very last step.
- **The live names** (below) keep their names until each is renamed where it lives, with the owner's yes.

## Where it stands (2026-12-17, night)

**Done in this repository**

- Towns are files (`towns/README.md`), five built-in towns, Bremen Musician Town the default; carried kinds; the street
  lists what it has no drawing for.
- The front page is short and the detail is in `docs/`; a clone runs with Node, Python and Postgres (`docs/building.md`).
- **The first town is out of every tracked file** but the exceptions the test names
  (`testing/app/no-borrowed-names.test.mjs`): rows, page words, ids, the tests' town and every test, the namespace
  (`.../ns/towns#`), the links to pictures, the first session's transcript and output, the screenshots.

**Still carrying the old name, each a live thing renamed where it lives** (the town model's folder was one: it is `town-model/` since 2026-12-18, and its database `erb_town_model`)

| Name | What it is | To rename it |
|---|---|---|
| `effortless-loops-talismans-southpark-ontology` | The branch Effortless Loops works on | In the platform (the project's slug) |
| `talismans-southpark-ontology` | The Control Plane GVC, the effortlessapi.com project, the project's folder inside the engine's image | Control Plane and the platform; then `effortless-app.json` and `town-copy/` |
| `southpark-town-copy`, `southpark-town-copies` | The engine's image and the service account that starts engines | Publish a renamed image (`town-copy/publish-image.sh`), a new service account and Secret |
| `talismans-southpark` | The sign-in tenant | magiclink.effortlessapi.com |
| `migrations/0001` to `0004` | What was run on the live stage's database (rows of the first town among them) | With that database: a new stage would run them again |

**Not done**

1. **The live site.** A publish from Loops puts this build on the stage; people's saved towns there are rows of that
   database and still hold the first town until each person changes them. The engine's image is the old build until
   `town-copy/publish-image.sh` is run and its tag named in `effortless-app.json`.
2. **The platform, `effortless-rulebooks`.** It names the first town in about 88 files: its own working notes, the
   root rulebook's rows, the old namespace's folder under `docs/ns/` (still served), `orchestration/rulebook-to-ontology/`
   and the tests that read THIS project as their example (`scripts/tests/test_ontology_form.py`, `test_ontology_owl.py`,
   `test_owl_reasoner.py`, `test_live_substrates.py`, `test_rulebook_layout.py`: they name the first town's people and
   fail on this checkout). Move them to the default town's people, then move the sub-repo's pointer. `app/platform/`
   here is a copy of those files and follows.
3. **History, both repositories.** Every old commit of this repository still holds the first town (and the files
   removed on 2026-12-17: the transcript, the post, the first session's output, the screenshots). Rewriting it changes
   every commit's id, needs the rulesets off for one push, and the backup branches deleted. In `effortless-rulebooks`
   the same, with its `backup/*` branches and `video/*` tags, and a request to GitHub Support for the pull requests'
   own records. Each is one explicit yes from the owner, on a quiet repository.
4. **The films.** The landing page links four films on YouTube that were made on the first town
   (`PageTexts` `landing-video-url`, `landing-short-*`). They are filmed again on the default town in
   `effortless-videos`; until then the rows link the old ones.
5. **The framed pages move under `/v2/`**, and the Graph stop's page loses what it kept from the four-tab app.
6. **Last**: publish town files; make this repository build with no big repository around it (what it borrows arrives
   through published tools, never a copy).

## One stored rulebook; the town as tables is generated (owner, 2026-12-17)

Owner, 2026-12-17: "The idea that rules are tracked twice is the opposite of what we are going for"; the mapping between
the forms is to be platform tooling, for any rulebook, with "NO CHEATING"; and asked which way to build the town as
tables, chose **generate real formulas** over a read-only view of the statement rulebook's answers.

**What is true today.** A version of a town is the stored rows of ONE rulebook, the ontology form
(`effortless-rulebook/effortless-rulebook.json`): that is what is saved, hashed and versioned. The town as tables
(`town-model/`, shown by the street, the Postgres tables, the rulebook editor, Excel and Docs) is a
second rulebook whose rows are re-made from the first on every change, and whose schema and formulas were written by
hand: the rules are in it a second time, `app/lib/sdlaf.mjs` and the fact rows of `FactPatterns` are a project-only copy
of a mapping the platform owns, Big school and Empty building are defined only there, and a property somebody adds gets
no rule there.

**Where it is going.** The town as tables is written by the platform from the stored rulebook, formulas included, and
the hand-written model, `sdlaf.mjs` and the fact rows of `FactPatterns` go. `CLAUDE.md` ("One stored rulebook; the
town as tables is written by the platform") is how to work on it.

**Done, 2026-12-18.**

- **The platform tool** (`Versioned-Stable-SSoTme-Tools`, `rulebook-to-ontology/workload/python/reasoning.py`; published
  as `rulebook-to-ontology` v2026.12.18.0139 and `ontology-to-rulebook` v2026.12.18.0143; its runtime is in
  `effortless-rulebooks` and in `app/platform/`). `ontology-to-rulebook -p reasoning=true` writes any ontology, or this
  project's stored rulebook, as ordinary tables that conclude what its axioms state: inverse, symmetric, subproperty,
  chain (also one that extends its own head: "located in, then part of"), transitive (the rulebook's own `closure`
  field, to any depth: no rounds), domain, range, subclass, defined classes; which facts are conclusions; the checks
  (disjoint, irreflexive, asymmetric); the totals; a switch for each rule and each property; a name on every row.
  Every fact is one row of its property's own table. `ERBFactSources` says where each kind of fact holds (what
  `FactPatterns` said by hand); `ERBReasoningGaps` lists what no formula reads; a recursion it cannot compute is
  refused by name. Held to owlrl on random ontologies, fact for fact, with each rule on and off, and to HermiT for
  the defined classes (`tests/test_reasoning.py`).
- **The stored rulebook holds the defined classes** as rows of a new table, `ClassDefinitions`: Big school (the number
  is the setting `Graphs.BigSchoolMinSize`), At a big school, Empty building (closed-world: a count over the facts in
  hand, which OWL cannot say and is never written as OWL).
- **`town-tables/` is a build output** (steps `towntables`, `towntablestypescript`, `towntablesengine`,
  `towntablesxlsx`): the town as tables, its TypeScript engine and its workbook. For the default town it is 370 rows
  against the stored rulebook's 4,272, and its engine answers in a few milliseconds.
- **`testing/tables/town-tables.test.mjs`**: `town-tables/` is what the platform writes from the committed rulebook;
  the tables conclude what the stored rulebook's own engine concludes (the rules as stored, every rule on, each of the
  eight off) and count the same; owlrl concludes the same and the tables give back the same ontology; the defined
  classes are the hand-written model's at every setting; and all of it on each of the five built-in towns.

**Done, 2026-12-18 (second day).**

- **The stored rulebook is the town.** The build no longer begins by writing the town model's file into it (the step
  `townfacts` is gone), and the running app no longer lays that file over its rows at its first look. What the pages
  are shown with moved out of the hand-written model into the stored rulebook: the street's catalog, the panel's
  groups and connections, the words of the pages that show the town, and what a rule, a defined class and a property
  are shown with (`StreetFeatures`, `StreetFeatureGroups`, `PickGroups`, `PickLinks`, `TownTexts`; columns of `Rules`,
  `ClassDefinitions`, `Things`, `Properties`).
- **`GET /api/town` and `POST /api/town/edit`**: a page asks what holds, by property and by class, and says a change
  as the fact it is. **The street** is on it (`app/public/v2/street/`), and names no table.
- **The town's tables run on all three engines** in the running app (TypeScript, Postgres, the OWL and SHACL rules),
  by the same code that runs the stored rulebook, and are compared cell for cell (1,404 cells of the tests' town,
  none differing). `town-tables/` is laid out like a project the engines run. Two defects of the tool came out of it
  and are fixed and published (`rulebook-to-ontology` v2026.12.18.1236).
- **The Postgres stop lists the town's tables** (`app/public/v2/stop-tables.html`), computed by the engine picked.

**Not done, in order.**

1. **The rest of the app on the generated tables.** Done on 2026-12-18: the graph beside every stop, the town's
   panel and the cards are the page `app/public/v2/graph.html`, which asks `/api/town` and writes `/api/town/edit`
   (the old page, `sdlaf.js`, is deleted), with an explainer made from the tables (`town-tables/explainer/`) behind
   every concluded fact; the Rulebook stop is the generated editor on the tables (handed the town when it is opened,
   its Save taken in); the SHACL on the OWL stop is written from the tables; the conversation describes and changes
   the town through `/api/town`. No page of the app asks the hand-written model any more. Still its own: about thirty
   tests that set a town up through `/api/sdlaf/edit`, and the OWL that says the defined classes: both done the same
   day (items 2 and 3), and the model is deleted.
   Known limits of what is done: a kind of fact added while the app runs costs one call to the catalog per engine,
   and has no page in the explainer until the next build; each change to the town costs one run of the platform's
   Python (about 0.2 s) to write the tables again; the panel no longer says how many conclusions each rule drew (the
   tables count by table: a count by rule is new fields of the tool's, and first a decision of what it counts when
   two rules draw one conclusion together).
   **The tables on Postgres on a published stage** (2026-12-18): they are a schema of the app's own database
   (`town_tables`), so no database has to be made; held by a test with a role that may not make one, and seen in a
   copy's container on all three engines. Not yet seen on a real stage (that needs a publish).
   **Checked the same night**: every test file of the project, each alone (71 files); the stored rulebook graded on
   five engines, 140,304 values each, all 100 (`run-talismans-towns-20261218-225900` in the platform's rulebook).
2. **The defined classes in the OWL.** Done 2026-12-18 (`rulebook-to-ontology` v2026.12.18.2217): the stored
   rulebook's OWL says them (the OWL stop, the download, the build's `ontology/` file, the published namespace), the
   file read back is the same rows, a number edited in it is the town's setting, and HermiT holds the tables to the
   definitions on the committed town at four settings and on every built-in town. The tables hold the definitions
   as rows too and, written back as OWL, are the stored rulebook's own file, definitions included (v2026.12.18.2326).
3. **The hand-written model is deleted** (2026-12-18): `town-model/`, `app/lib/sdlaf.mjs`, `app/lib/town-ontology.mjs`,
   the model's plumbing in `app/server.js` (its workspace, engines, file taking, editor, `FORMS.model`, every
   `/api/sdlaf` route), `laytown.mjs`'s second file, the fifth tab's page and the model's own tests. The copy's image
   carries `town-tables/` in its place. Still to do here: the README and `docs/` say what is true and link to nothing
   that is gone, and no more (the owner: align the README with the product once the product is done); the older
   sections of `CLAUDE.md` that describe the model are marked as history, not rewritten.
4. **The stored rulebook's own rule machinery** (candidate rows, rule applications in rounds: nine tenths of the
   file) is then a second computation of what the tables compute. Whether it stays as the explainer's own engine or
   goes is the owner's decision.
5. **Wider than towns**: `ontology-to-rulebook` cannot read back the OWL of an ordinary rulebook (its rows' IRIs
   have no name a rulebook can use), so "any rulebook as tables with reasoning" holds today for an ontology and for
   an ontology-form rulebook.

## Towns stay small

A town is at most 10 individuals. At 15 the build's own tools timed out (the rules' work grows about as the fifth
power of a town's size). A larger town needs the reasoning itself reshaped (fewer candidates per pair, or rounds that
do not count every rule application), which is its own piece of work.
