# For ontologists

This is a small ontology (ten individuals, six classes, 17 properties) held as data in one rulebook. Every
conclusion is computed by formulas over those rows, and the ontology itself is also written as OWL 2 by a tool, so
that a reasoner you already trust can be asked the same questions. It is offered for review: this section says how it
maps to OWL and RDF, how it reasons, how that was checked against HermiT, and where it stops.

## The ontology as OWL: a file you can open

[`ontology/effortless-rulebook.ttl`](../ontology/effortless-rulebook.ttl) is the ontology in Turtle: a TBox and an ABox, written
from the rulebook's rows by [`orchestration/ontology_owl.py`](../../../orchestration/ontology_owl.py) (the build step
`ontologytoowl`, the local tool `oss-ontology-rulebook-to-owl`). The same file answers at the ontology's namespace,
<https://effortlessapi.github.io/effortless-rulebooks/ns/towns>, and the running app writes it from the rows as
they are at that moment (More, **Download the ontology as OWL**). It is OWL 2 DL and opens in Protégé.

| In the file | Is, in [`effortless-rulebook.json`](../effortless-rulebook/effortless-rulebook.json) |
|---|---|
| `owl:NamedIndividual` | A row of `Things` with `Kind` `individual` (Martin, Donny, Bremen Elementary) |
| `owl:Class` | A row of `Things` with `Kind` `class` (Person, School, Student). Membership is a statement whose property is `isA`, written `rdf:type` |
| `owl:ObjectProperty`, `owl:DatatypeProperty` | A row of `Properties` (`PropertyKind`; a datatype property's `rdfs:range` is its `Datatype`, `xsd:integer` or `xsd:string`) |
| A triple | A row of `Statements` that is in effect: `Subject`, `Property`, and `ObjectThing` or `ObjectValue` |
| `owl:inverseOf` | A `PropertyAxioms` row of kind `inverse`, one each way (`isParentOf` and `isChildOf`) |
| `owl:SymmetricProperty` | `Properties.IsSymmetric` (`isSpouseOf`, `isFriendOf`) |
| `owl:TransitiveProperty` | `Properties.IsTransitive` (`isAncestorOf`) |
| `rdfs:subPropertyOf` | A `PropertyAxioms` row of kind `subproperty` (`isParentOf` is a subproperty of `isAncestorOf`) |
| `owl:propertyChainAxiom` | A `PropertyAxioms` row of kind `chain`: `isGrandparentOf` is `isParentOf` then `isParentOf` |
| `rdfs:domain`, `rdfs:range` | `Properties.DomainClass` and `RangeClass` (`attends` goes from Student to School) |
| `owl:propertyDisjointWith` | A `PropertyAxioms` row of kind `disjoint` (`isParentOf` and `isSpouseOf`) |
| A term's IRI | This ontology's namespace plus the row's id |
| A link to another vocabulary | A row of `VocabularyLinks` (`isSpouseOf rdfs:subPropertyOf schema:spouse`) |

**Every term is in this ontology's own namespace.** Her page offers a small Turtle model of its own (Person, School,
`hasRole`, `hasGradeLevel`, `attends`). Until 2026-12-17 those five terms were written here under her addresses; they
are in this namespace now, like every other term, and nothing here is coined in hers.

**Links to wider vocabularies are rows**, each read against the outside term's own definition: Person is a subclass
of `schema:Person` and `foaf:Person`, School of `schema:School`; `isParentOf` is a subproperty of `schema:children`,
`isChildOf` of `schema:parent`, `isSpouseOf` of `schema:spouse` and `rel:spouseOf`, `isFriendOf` of `foaf:knows` and
`rel:friendOf`. RELATIONSHIP's family terms (`parentOf`, `childOf`, `grandparentOf`,
`ancestorOf`) are left out on purpose: the vocabulary words them from opposite sides (`ancestorOf`: "A person who is a
descendant of this person"; `parentOf`: "A person who has given birth to or nurtured and raised this person"), so
whichever way one is read, another of them points the other way, and a link to a term whose own source cannot settle
its direction is not safe. Its `spouseOf` and `friendOf` are symmetric, so direction does not matter for them. No rule here
concludes a fact in an outside vocabulary; a reasoner reading the file does (`Martin schema:spouse Clara`).

**And it reads OWL.** More, **Import OWL** (the tool `oss-owl-to-ontology-rulebook`) takes a Turtle file in: its
classes, properties, axioms, individuals and facts become the ontology's rows, as unsaved changes to review. Whatever
the model cannot hold refuses the whole file, one line per axiom (a restriction, a class expression, `owl:sameAs`, a
chain of three), so an import never says more than it did. A file this project wrote comes back as no change.

## How it reasons

**In your terms this is materialisation.** It is forward chaining of the property rules OWL 2 RL writes as
Datalog, over a finite set of candidate facts written out in advance, for a fixed number of rounds, with a check
that the rounds reached the fixpoint. None of that reasoning is new, and a triple store with an RL rule set does
the same and scales far better. What this project shows is narrower: the rules, the candidates, the conclusions and
the explanation of each conclusion are rows and formulas of one rulebook, compiled to several engines that agree,
held to an independent reasoner, and editable from a page, a spreadsheet or an OWL file.

No reasoner decides what follows. Every fact a rule could conclude about the individuals in `Things` is already a row
of `Statements` (a *candidate*), and every way a rule could conclude it is a row of `Firings`: one row per rule
application, with its one or two premises. [`app/lib/candidates.mjs`](../app/lib/candidates.mjs) is the one place those
rows come from. Whether a candidate holds is a formula over them.

**Every rule is applied to everything known, in rounds**, the way her page's own reasoner loops until nothing is new.
A rulebook's fields form a DAG, so the loop is unrolled: `HoldsAfterRound1` is the stated facts plus whatever one rule
application concludes from them, `HoldsAfterRound2` reads round 1, and so on to round 3. There is no order among the
kinds of rule: an inverse of a symmetric property, a chain over a chained property and a subproperty of a subproperty
all work, because each round applies all of them.

**Then the rulebook proves it missed nothing.** `Firings.PendingUnit` is 1 for a rule application whose premises hold
and whose conclusion does not, and `Graphs.IsComplete` is true when there is none. At that point the facts that hold
are closed under every rule that is switched on: they are the least fixpoint, which for these axioms is the set of
class and property assertions about named individuals that OWL entails, with the one exception set out below (no
conclusion links a thing to itself). When three rounds are not enough the page says how many
facts are still to come; it never shows a list as finished that is not. (`python3 tools/set-rounds.py 8` writes more
rounds. A two-premise rule doubles its reach each round, so a transitive property reaches 4 links by round 3. Three
since 2026-12-08: her five rules never conclude anything after the second.)

The formulas are compiled three ways, and the app can switch between them: Postgres views, a generated TypeScript
library, and generated OWL with SHACL rules. **That third engine is not the file above.** It encodes the rulebook's
own tables as classes (`Things`, `Statements`, `Firings`...) and its formulas as SHACL-AF SPARQL rules: an execution
substrate for the rulebook, where `isParentOf` is a row. The file above is the ontology itself, where `isParentOf` is
an `owl:ObjectProperty`. Compare checks every computed value on all three engines for the current facts,
for the stored rulebook; the town's tables are compared the same way (`POST /api/tables/conformance`).

Every conclusion explains itself: hover a dotted value and the explainer shows the rule, then the values it came
from, down to the facts somebody stated.

## Checked against HermiT

Three engines agreeing shows that three compilers are faithful to one set of formulas. It does not show the formulas
are right. For that, the exported OWL (with the axioms of the rules that are switched on) goes to HermiT, which knows
nothing of this project, and what it entails is held against what the rulebook concluded, fact for fact.

- **In the app**: **Ask HermiT**, beside Compare, does it for the town as it stands and says how many facts both hold.
- **In the tests**: [`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) walks random towns: facts
  stated and switched, every rule on and off, and axioms the seed does not have (a property made symmetric or
  transitive, an inverse, a subproperty, a chain), added the way the ontology form adds a row. On 2026-12-01 it compared 128 towns (86 on TypeScript, 30 on
  Postgres, 12 on the OWL engine). In 124 of them HermiT and the rulebook held exactly the same facts. In the other 4
  HermiT had concluded links from a thing to itself; with those links stated in the rulebook the two agreed fact for
  fact in all 4 (in one of them the rulebook had also said its six rounds were not enough, and what HermiT held beyond
  it was exactly what the rulebook had named as still to come). 2,060 facts were held by both, and none by one alone.
  Three cases a random walk may never reach are made on purpose: a contradiction (both find it, and only when the
  rule that makes it is on), a symmetric and transitive property, and a wiring outside OWL 2 DL.

HermiT runs through ROBOT in Docker ([`orchestration/owl_reasoner.py`](../../../orchestration/owl_reasoner.py)); it is
the answer key and never an engine: nothing it says goes into the rulebook.

**Competency questions.** HermiT agreeing with the rulebook shows the rules are compiled faithfully, not that they
mean what the town means. So the rulebook also carries the questions an ontologist would ask (its `CompetencyQuestions`
table), written from what Talisman's explainer teaches, not from the axioms: is Donny a child of Martin, is Dax Donny's
friend, is Bremen Elementary a school, is Martin Donny's spouse (no: he is his parent, and her disjoint rule
says no one is both), is Clara Donny's parent (not known: nothing says so either way). Each says the answer it expects
(holds, does not hold, not known) and the rules it is asked with. `POST /api/owl/ask` (and `python3
orchestration/owl_reasoner.py ask <ontology.json>`) answers each three ways:

- **HermiT**: entailed is holds; the fact added makes the ontology inconsistent is does not hold; neither is not known.
- **The engine**: the rulebook is open world, so it answers holds or not known, never "does not hold". A question that
  does not hold is graded as "the engine does not hold it".
- **SHACL's closed world**, over the facts as stated and after OWL 2 RL's rules: present or absent. This is reported,
  not graded: the closed world has no "not known", and Bremen Elementary is absent as a school until the range
  rule has run, which is the point of asking it.

[`testing/app/owl-reasoner.test.mjs`](../testing/app/owl-reasoner.test.mjs) asks them of the tests' own town, which has eight. With her five rules on, all eight agree on each engine.

## Where it differs from OWL, exactly

- **No rule concludes that a thing is linked to itself.** Her page's reasoner refuses such a conclusion, and this
  rebuild keeps her rule. OWL does not: make `isFriendOf` transitive as well as symmetric and HermiT concludes that
  Donny is a friend of Donny, and may conclude further facts from that. This is the only difference the tests found,
  and they show it is the only one: when HermiT concludes self links, the test states those same links in the
  rulebook (a stated self link is read by the rules here too), asks again, and the two then agree exactly. Ask HermiT
  lists them when there are any.
- **HermiT refuses what OWL 2 DL forbids, and the rulebook does not.** A disjoint pair on a property that is
  transitive or chained, or chains that feed each other in a circle, are outside OWL 2 DL and HermiT will not reason
  over them. The rulebook has no such restriction and concludes anyway; there is then no answer to hold it against,
  and Ask HermiT says so in HermiT's words.
- **One current value is the page's policy, not an axiom.** `Properties.HasOneCurrentValue` (grade level, role) keeps
  the value switched on most recently in effect and the earlier ones as a record. It is not `owl:FunctionalProperty`:
  the file states the one value in effect and no constraint, as her own Turtle file says of itself.
- **Only named individuals.** No rule creates an individual: there are no existentials here, so every conclusion is
  about something already in `Things`. (The same repository reasons over existentials and case analysis at the schema
  level, against HermiT, in [`session-tests/`](../session-tests/README.md); those are other rulebooks, not this page's.)

## Open world

As her page says, removing a statement does not make its opposite true. A fact about the town is TRUE (stated, or
concluded by a rule that is switched on) or not known (blank), never FALSE. Rules fire only on facts known to hold, and
no rule concludes anything from a fact being absent. Domain and range infer, RDFS style; they do not validate. Stating
that Dax attends something never checks that it is a school: with the Domain and range rule on, it concludes that it
is one (and the concept form lists it in School with `IsAsserted` false). Every individual is a row with its own
`ThingId` and nothing merges two of them (there is no `owl:sameAs`).
[`testing/app/open-world.test.mjs`](../testing/app/open-world.test.mjs) holds this on every engine.

## What this rebuild added to her ontology

Her page has five rules and ten properties, and says of itself that it does not perform full OWL reasoning. Three
things were added, each marked as an addition wherever it shows, and each switched off until a reader turns it on:

- **Subproperty** (`rdfs:subPropertyOf`), **Transitive** (`owl:TransitiveProperty`) and **Subclass**
  (`rdfs:subClassOf`: a class's broader class is `Things.SubClassOf`, and a member of the class is concluded to be a
  member of the broader one), as three more rule switches. The Graph stop lists them under her five, tagged as ours; with
  them off the page reasons as hers does, but for the one swap below. Student is a kind of Person, so with Subclass
  on, whoever the Domain and range rule makes a Student is a Person too.
- **Student, where her Domain and range rule says Person.** Her rule concludes that whoever attends a school, or has a
  grade level or a role, is a Person; here it concludes Student, a class of this rebuild's own beside Person and School,
  and Person is only ever stated (owner, 2026-12-04: it tells the story better). The Graph stop's footer says so.
- **`isAncestorOf`**, transitive, with `isParentOf` a subproperty of it: a parent is an ancestor, and an ancestor of an
  ancestor is an ancestor, however many parents away. Her grandparent chain is untouched.
- **The links to outside vocabularies** above.

## The same facts in two more shapes

- **The concept form (the Concepts stop)** holds the same individuals and vocabulary as ordinary tables: one table per class, a
  table per property with many values (`Subject` with `Object` or `Value`), and a column per property with one current
  value. What the shape cannot say (labels, symmetric, transitive, the inverse, subproperty, chain and disjoint
  axioms) is rows of `ERBTables` and `ERBFields`. The mapping is
  [`orchestration/ontology_form.py`](../../../orchestration/ontology_form.py). It works for any rulebook, both ways, and
  `python3 ../../scripts/tests/test_ontology_form.py` round-trips the whole corpus.
- **The town as tables (the Postgres, Rulebook and Excel stops, [`town-tables/`](../town-tables/effortless-rulebook.rulebook.json))**
  is written by the platform from the stored rulebook, never by hand: a table for each property, where a fact is one
  row read from either end ("is parent of" and "is child of" are one row of the parent links, not two statements and
  an inverse rule), a formula for each axiom, the transitive rule as a closure at any depth, and a table of the
  individuals with a field for each class. Which table and field hold each kind of fact is rows of the tables
  themselves (`ERBFactSources`).
  [`testing/tables/town-tables.test.mjs`](../testing/tables/town-tables.test.mjs) holds the tables to the stored
  rulebook's own engine, to an OWL 2 RL reasoner, and, for the classes the rulebook defines, to HermiT.

## What it does not do

- **Property axioms only.** There are no class expressions (intersection, union, complement), no restrictions (some or
  all values, cardinality), no `rdfs:subClassOf` reasoning between this ontology's own classes, and no functional,
  reflexive, irreflexive or asymmetric properties. A new kind of axiom is new fields and formulas in the rulebook,
  then a rebuild; the import refuses each of these by name until then.
- **A chain has exactly two links.**
- **The reach of the rounds is finite**, and said: see "Then the rulebook proves it missed nothing".
- **Every candidate is a row, and code writes the rows.** A formula can say whether a row holds, never that a row
  exists. So [`app/lib/candidates.mjs`](../app/lib/candidates.mjs) writes a candidate fact for each property and pair of
  individuals, and a rule application for each way an axiom could conclude one: the grounding is a hundred lines of
  code, the inference is formulas. It reads only the things, properties and axioms and decides nothing about which
  facts hold, and a test holds the committed rows to it.
- **It does not scale, and is not meant to.** Ten individuals are 808 candidate facts and 2288 rule applications; an
  eleventh adds 166 and 722. The count grows with the cube of the cast for each chain and each transitive property.
  The rulebook file is 2 MB because the build bakes every computed value of every candidate into it (the answer key
  the conformance harness grades against); its stored rows are a quarter of that. This is a teaching ontology.
- **One town in memory per running designer.** On the published site each person who signs in has a designer of
  their own; on one machine every town opened runs in the site itself ([Towns and versions](towns-and-versions.md)).

## What we would like your view on

- Whether keeping her reasoner's rule (no conclusion links a thing to itself) is the right call for a rebuild of her
  page, or whether such links should be concluded, as OWL does, and only left out of her panels.
- Whether "TRUE or not known" captures the open world her page teaches, and where you would expect FALSE.
- What a property's table gives up compared with a property, for instance when a link and its inverse are one row
  read from either end.
- Which OWL 2 constructs to add next as rule kinds (functional and inverse-functional properties, `rdfs:subClassOf`,
  `owl:sameAs`), and whether a candidate row per conclusion still works for them.
- Whether the links to schema.org, FOAF and RELATIONSHIP are the ones you would have drawn.

Start with the OWL file and the rulebook's `Statements`, `Firings` and `PropertyAxioms` tables (or the plain language
version in [`app/public/rulespeak/`](../app/public/rulespeak/)), then the reasoner test.
