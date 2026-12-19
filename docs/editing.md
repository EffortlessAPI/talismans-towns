# Editing the model

[Back to the front page](../README.md)

[The tour](tour.md) says what each stop changes. This page is the detail behind it: the files, the rulebook editors,
the two forms of the rulebook and the candidate rows.

| Angle | What you can change | How it reaches the page |
|---|---|---|
| The street, the graph beside every stop, and the Graph stop | Facts (any name, any value), rule switches, the Graph stop's buttons | At once |
| The Ontology stop | Any stored value of any row of any table; add and delete rows | At once, on every engine |
| The Concepts stop | The individuals, each class's members, each property's facts, and the vocabulary itself: a new class, relationship, value property or column; what a link points at (domain and range); symmetric, inverse of, chain, disjoint | At once, on every engine: each edit is written as the matching change of the rulebook's things, properties and statements |
| Excel | The stored rows, in a workbook where every rule is a live formula | As unsaved changes, to review and save. A changed formula, field or table is reported, not applied |
| The rulebook editor (its link is in More) | Tables, fields, formulas, rows | Its Save writes the rulebook file, and the app takes the file in within a few seconds, as the new version 1. A changed formula, field or table also needs a rebuild |
| The concept rulebook editor (the concept form's link) | The concept rulebook: a column added to a class, a new class or property table, rows | Its Save rewrites `concept-rulebook/talismans-towns-concepts.json`, and the app lays that file over the ontology and saves it as the next version, in its database. No rebuild: a new column there is a new property row here |
| The rulebook file | Anything | Rebuild |

**Save** (in the header) keeps the stored rows as the next version, a row of the app's
database, and writes no file. **Make v1** (on `/versions.html`) writes a version's stored rows
into the rulebook file and nothing else: schema, descriptions and order stay as they are. It
refuses if the file changed on disk since the app loaded it, and the page says so. The computed
copies that the build's first step (`compile-rulebook`) bakes into the rows are dropped by Make v1
and baked again by the next build. **Discard** goes back to the version the rows are at.
**Rebuild** runs `effortless build` and reloads the database, so the rows are version 1 again and
the later versions go with the old database.

Rows that are data, and so editable without touching a formula: the rule explanations and
card wording, which properties are symmetric or typed (`Properties`), and which are inverse, chained or
disjoint (`PropertyAxioms`), the Graph stop's buttons and what each does (`Scenarios`, `ScenarioFactChanges`,
`ScenarioRuleSettings`), node positions (`NodeLayouts`), every string on the page
(`PageTexts`), the portraits and the names they answer to, the engines and the tools.
Adding a property row and ticking its `IsSymmetric` box is enough for the Symmetric rule to
apply to it, on all three engines.

### The rulebook editors: a link, and a Save that comes back

Each form of the rulebook has the platform's generated rulebook editor, in a container of
its own. On the form's page (the "Rulebook editor" group at the top and the card in the tools
panel) it is a link:

- **Running**: the link goes to the editor.
- **Not running**: the link goes to `/editor.html`, which asks the app to start it, shows what
  the launcher is saying, and goes to the editor as soon as it answers; the editor shows its
  own progress from there. A first start takes a few minutes. The app runs this project's own
  `./start.sh --editor` (or `--concept-editor`), the same thing as typing it. A launcher that
  gives up (Docker is not running, a port is taken) is shown with what it said and a
  **Try again** button.

A Save inside an editor writes that form's file. Every page asks the server every few
seconds how things stand, and that is when a file saved from outside the app is taken in:

| What changed on disk | What the app does |
|---|---|
| The rulebook file, with nothing unsaved here | It is version 1 now: the rows are loaded from it and the candidate facts are brought in line with its things and properties. No file is written; the versions in the database stay |
| The concept rulebook file, saved from the version the rows are at, with nothing unsaved here | Lays it over the ontology and saves: the next version, in the database. No file is written |
| The town's tables, saved from their rulebook editor (the Rulebook stop), which was handed the town as it is here | What they say is taken in, as a workbook of them is: the next version, in the database, when nothing is unsaved here; joining the unsaved changes when the editor held those very rows. When the town changed here since the editor was handed it, nothing is taken and the page says so |
| Either file, rewritten and saying the same | Nothing |
| The rulebook file, while there are unsaved changes here | A conflict: every page with a Save asks which version to keep. **Keep this app's version** keeps the rows here as the next version in the database, and the file is version 1 (so `/versions.html` can switch to either). **Keep the file's version** drops the changes made here and takes the file in as in the first row. Neither writes a file |
| The concept rulebook file, while there are unsaved changes here | Waits. The concept form loads or overwrites it |
| A concept rulebook saved from an earlier version of the rulebook, or from the rulebook file before it was saved from outside | Waits: laid over the later rulebook it would undo what was saved since. **Load the concept rulebook file** brings it in as unsaved changes to review |
| Both files at once, or a rulebook file that does not parse | Waits, and offers the same choice for the rulebook file |
| A concept rulebook the mapping refuses, a concept rulebook that already said something else when the app started | Waits |

Whatever was taken in, and whatever is waiting and why, is said on every page, in the
header's message line.
`testing/app/editors.test.mjs` holds each row of the table, and the starting of an editor
with a stand-in launcher.

Checked with the real editors on 2026-11-27, on copies of both files. The concept form's link
started the concept rulebook's container and the browser went to it. A person, a friendship
and a new column added in that editor, and saved there, were on the Graph stop at the
app's next look, as the next three versions. A rename saved in the rulebook's own editor
arrived the same way, and the rulebook file differed from before by that label and the
version number alone. With Docker stopped, the same link showed what the launcher said (it
could not reach Docker) and **Try again**.

What an editor cannot do for the app: the app reloads rows, not rules. A formula, field or
table changed in the rulebook's own editor is in the file, and a new version, as soon as it is
saved; the engines compute it after a rebuild.

### Two forms of one rulebook

The rulebook is in the **ontology form**: every individual and class is a row of `Things`,
every property a row of `Properties`, every fact a row of `Statements`. That is the form
her page teaches, and the form the rules are written over.

The same ontology has a **concept form**, the shape an ordinary rulebook has:

| In the concept form | Is, in the ontology form |
|---|---|
| A row of `Things` | An individual |
| A table with `Thing` and `IsAsserted` (`Person`, `School`, `Student`) | A class; each row is a member, asserted by a fact or implied by a property's domain or range |
| A table with `Subject` and `Object` (`isParentOf`, `attends`) | An object property with many values; each row is a fact in effect |
| A table with `Subject` and `Value` (`hasAge`) | A datatype property with many values |
| A column of a class's table (`Student.hasGradeLevel`) | A property with one current value, whose domain is that class |
| The table a `Subject` or an `Object` links to | The property's domain or range (`Things` for any thing) |
| Its row of `ERBTables` (a table) or `ERBFields` (a column) | What the structure cannot say: the label, the page's wording, symmetric, and the inverse, chain and disjoint axioms. The two tables are the platform's Schema module (one row per table, one per field), with these attributes as further columns |

The Concepts stop shows the live rows in that form and edits them there. It is a view, not a
copy: there is one set of rows, and an edit in the concept form is written at once as the
matching change of `Things`, `Properties`, `PropertyAxioms` and `Statements`, so the page,
the three engines, Save and the Ontology stop all follow. The mapping is the
platform's `orchestration/ontology_form.py` (the tools `oss-ontology-rulebook-to-rulebook`
and `oss-rulebook-to-ontology-rulebook`); `app/lib/concepts.mjs` only hands it the live rows
and loads what it gives back.

It stays open world. `attends` links to `School`, and stating that Dax attends something
does not check that it is a school: it puts that thing in `School` with `IsAsserted` false,
because the range implies it. Point the `Object` at `Things` instead and attending says
nothing about what the thing is.

What the page itself keeps (its rules, buttons, wording, layouts, and its record of each
fact: listed, built in, when it was stated) is not a concept and is not in the concept
form. A fact removed from a concept table is switched off and stays in the page's list.

The concept rulebook is also a document, with the tools any rulebook has:

- **A file**, `concept-rulebook/talismans-towns-concepts.json`. The build writes
  it (the `concept-rulebook` step, after `compile-rulebook`) and so does Save, from the saved
  rows. **Open the concept rulebook** gives the live one as JSON.
- **Its own rulebook editor**, the link on the concept form (ports 43621 to 43623): the same
  generated editor as the rulebook's, built from the concept rulebook, with its own database.
  Add a column to `Person` there, or a table shaped like a class or a property, and save: the
  app takes the saved file into the ontology as the next version (see "The rulebook editors").
- **Load the concept rulebook file** does the same by hand, for a file the app did not take in
  by itself (the page says which, and why): what was edited in it becomes the matching change
  of the ontology, as unsaved changes to review. Save never overwrites a file it has not seen,
  and **Overwrite the file from these rows** discards it on request.
- **Export / Import a concept workbook** take it through the same catalog tools as the
  ontology form's workbook. One cell changed in the concept workbook comes back as the
  matching change of the ontology's rows.

What it cannot hold, it refuses in words: a calculated column (the ontology states facts
and concludes by its rules), an attribute the model has no field for, a table that is
neither a class nor a property, a fact about a thing that is not in `Things`. A new KIND of
axiom (functional, say) is a new rule: fields and formulas in the rulebook, then a
rebuild.

### Candidate rows

A formula decides whether a fact holds, but only for a fact that is a row. So every fact a
rule could conclude over the cast is a row of `Statements`, every way a rule could conclude
it is a row of `Firings`, and every pair the disjoint rule watches is a row of
`DisjointChecks`. [`app/lib/candidates.mjs`](../app/lib/candidates.mjs) is the one place those
rows come from: the rulebook's own candidates are exactly what it produces for the seed
cast (a test checks this), and the app calls it when a thing, a literal value, a property
or an axiom is added or removed (after an edit to the file itself, `node tools/sync-candidates.mjs`
does). An eleventh name adds 166 candidate facts and 722 ways to conclude them; the count grows with
the cube of the cast, once for the property chain and once for each transitive property.

## Known gaps

- **An Excel import carries rows, not rules.** The catalog's `xlsx-to-rulebook` syncs the
  workbook into a copy of the live rulebook and the app loads the stored rows from the
  result. A formula, field or table changed in the workbook is listed after the import and
  not applied; make that change in the rulebook editor or the file.
- **A rulebook editor has its own database.** An edit made there reaches this app when the
  editor saves, not before (see "The rulebook editors"). A formula, field or table changed in
  the rulebook's editor is in the file at once and computed only after a rebuild.
- **Schema changes are not live.** The stops edit rows. Fields, formulas and tables
  change in the rulebook editor or the file, followed by a rebuild. (A new class, property
  or column of the ONTOLOGY is not a schema change: it is rows, made in the concept form.)
- **Dev's versions after 1 last as long as its database.** They are rows of the app's database,
  so a build or a Rebuild, which loads the database again from the rulebook file, leaves only
  version 1; starting the app again (`./start.sh`) does not load the database, and keeps them.
  To keep a version past that, make it version 1 (Make v1) and commit the rulebook file.
