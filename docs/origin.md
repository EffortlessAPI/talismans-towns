# Where it came from

[Back to the front page](../README.md)

Jessica Talisman's article [What is an Ontology?](https://jessicatalisman.substack.com/p/what-is-an-ontology)
explains ontologies through the people of a small town, and an interactive explainer goes with it: switch facts
and rules on and watch conclusions appear. This project began in November 2026 as that explainer rebuilt on one
rulebook, to see whether a rulebook's formulas could reach the conclusions her reasoner reaches.

**What is hers:** the idea, the five rules (Inverse, Symmetric, Property chain, Domain and range, Disjoint), her ten
properties, the layout and wording of the Graph stop's cards. Her article and her page's long explanations and
illustrations are hers and are not copied here. The Graph stop says it is a rebuild of her explainer and links to
her article.

**What was added:** the links to outside vocabularies, the three engines, the other nine stops, versions, town files
and sign-in. Three rules this rebuild added (Subproperty, Transitive, Subclass) are listed under her five at the
Graph stop, marked as ours. [For ontologists](ontologists.md#what-this-rebuild-added-to-her-ontology) lists
the additions to the ontology itself.

**The town is this project's own.** Her article tells its story with the cast of a television show. Nothing in
this repository names or shows that cast: the built-in towns were made here
([Towns and versions](towns-and-versions.md)), the portraits are drawn by the app from each town's description of
a face, and a town of somebody else's is a file a person brings and keeps on their own machine.

## What differs from her explainer

The Graph stop is her page's layout, cards and wording on this project's rows. Where it parts from hers:

- **Her prose and illustrations.** The long explanatory sections of her page, her article, and her Person, School
  and Student illustrations are hers and are not copied. Those three nodes use simple icons, and the page links to
  her article instead.
- **Attribution.** The page says it is a rebuild of her explainer.
- **Towns of one's own.** Her page keeps its state in the visitor's browser. Here a town is rows on a server: each
  person who signs in has their own towns ([Towns and versions](towns-and-versions.md)).
- **A link to a class.** Her page lets a class name (Person) be typed as an ordinary name. Here that fact is stored
  and shown (and written to the OWL file, where a class used as an individual is a pun), but no rule concludes
  anything from it; her page and HermiT do.
- **Student, not Person, from the Domain and range rule.** Her rule concludes Person; this one concludes Student, a
  kind of Person, and Person is stated (see [What this rebuild added](ontologists.md#what-this-rebuild-added-to-her-ontology)).
- **Three more rules, more properties, and links to other vocabularies**, each marked as an addition (see
  [What this rebuild added](ontologists.md#what-this-rebuild-added-to-her-ontology)).
- **Every term is in this project's own namespace.** Her page offers a small Turtle model of its own; none of its
  addresses is used here. A term is linked to schema.org, FOAF or RELATIONSHIP where one fits.
- **No comparison with her live page any more.** Until 2026-12-17 the tests downloaded her page, ran her own
  script beside this app and gave both the same clicks. Her script names her town's people, so those tests went
  when the town became this project's own. What holds the rules now is in [Checks](checks.md): three engines on the
  same rows, and HermiT as an outside answer key.

## The session this started from

This project began in a chat session that tested whether a rulebook can answer what an
ontology stack answers: open-world conclusions, schema-level reasoning against HermiT with
no data, the Pizza tutorial ontology, and then a first rulebook of a town.
[`FINDINGS.md`](../FINDINGS.md) is the digest: each claim, its test, the result, the limits
recorded with it, and which results can be checked from this repo. The transcript itself is
not in the repository.

The session's scripts were not kept, so [`session-tests/`](../session-tests/README.md) tests the
same claims again (2026-12-01): 65 of 65 open-world answers, 169 of 169 and 25 of 25
schema-level questions, and 253 of 253 Pizza classifications agree with HermiT, computed by
`compile-rulebook` and by the generated TypeScript. `python3 session-tests/run_all.py` runs
them. Read them for what they are: the schemas are small (13 and 5 classes), a script writes the
candidate rows and the formulas decide which hold, and the test with disjunction lists every
combination of classes a thing could belong to, which doubles with each class. That folder's
README says so under Limits.

## How the Excel import came to work

Until 2026-11-26 the import never answered for this rulebook. Its workbook holds 31,456
formula cells, and the catalog's `xlsx-to-rulebook` recalculated all of them in Python
before reading the file: 107 seconds and 4.1 GB on a laptop, against the published tool's
half a CPU, 1 GB and 120-second limit. The recalculation also produced nothing; its results
were thrown away by two coding errors, on every workbook of any size. The values were in the
file all along, because Excel and `rulebook-to-xlsx` both save each formula's result next to
it. The tool now reads them (root finding `cr-29-01`), and
`testing/app/app.test.mjs` exports, edits one cell and imports on every run.
